"""Native AGY run_workflow body. See references/patterns.md for the Args contract."""
import json
import re
from collections.abc import Iterator
from io import StringIO
from itertools import zip_longest


class InvalidRequest(ValueError):
    """The requested evidence scope or limit is invalid."""


class UnknownSelection(ValueError):
    """The selector returned an ID outside the authorized read set."""


class IndexTooLarge(ValueError):
    """The output budget cannot hold all selected source IDs."""


def size(text):
    return len(text.encode("utf-8"))


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def source_lines(text):
    # Universal newlines: LF, CRLF and CR. Other separators are file content.
    return [line.removesuffix("\n") for line in StringIO(text, newline=None)]


def select_reads(reads, selection):
    if selection is None:
        return list(reads)
    # Match exact, preauthorized IDs. A tool result never supplies arguments.
    keys = list(dict.fromkeys(source_lines(selection)))
    if any(key not in reads for key in keys):
        raise UnknownSelection("Unknown selection or unexpected output format; inspect the selector")
    return keys


def line_runs(items: list[tuple[int, str]]) -> Iterator[tuple[int, str, int]]:
    """Coalesce adjacent identical lines within one source and priority, before clipping."""
    i = 0
    while i < len(items):
        start, text = items[i]
        end = start
        i += 1
        while i < len(items) and items[i] == (end + 1, text):
            end += 1
            i += 1
        yield start, text, end


def sample_groups(candidates):
    # Spend each priority across all sources before moving to the next one.
    for tier in zip(*candidates):
        yield from zip_longest(*(line_runs(items) for items in tier))


def project(sources, report, needle, budget):
    rows = []
    candidates = []
    for identity, result in sources:
        lines = source_lines(result)
        failures, matches, warnings, context = [], [], [], []
        for n, line in enumerate(lines, 1):
            if re.search(r"\b(error|fail(?:ed|ure)?|timeout|traceback)\b", line, re.I):
                failures.append((n, line))
            elif needle and needle in line:
                matches.append((n, line))
            elif re.search(r"\bwarning\b", line, re.I):
                warnings.append((n, line))
            elif n == 1 or n == len(lines):
                context.append((n, line))
        candidates.append((failures, matches, warnings, context))
        signals = len(failures) + len(matches) + len(warnings)
        rows.append({**identity, "bytes": size(result), "lines": len(lines),
                     "signals": signals, "omitted": len(lines), "sample": []})
    if report["calls"]:
        report["rawBytes"] += sum(row["bytes"] for row in rows)
    report["results"] = rows
    remaining = budget - size(encode(report))
    if remaining < 0:
        raise IndexTooLarge("Budget cannot hold the source index; request fewer reads or steps")
    repeats = []
    for group in sample_groups(candidates):
        added = False
        for row, item in zip(rows, group):
            if item is None:
                continue
            n, line, end = item
            # Reserve a comma between samples. Decreasing omitted never adds bytes.
            width = min(len(line), 240)
            while True:
                sample = [n, line[:width], len(line) > width]
                cost = size(encode(sample)) + bool(row["sample"])
                if cost <= remaining:
                    row["sample"].append(sample)
                    row["omitted"] -= 1
                    remaining -= cost
                    if end > n:
                        repeats.append((row, sample, end))
                    added = True
                    break
                if width <= 1:
                    break
                width //= 2
        if not added:
            break
    # Repetition metadata must not displace a distinct signal in another source.
    for row, (start, text, clipped), end in repeats:
        span = [start, end]
        cost = size(encode(span)) + (1 if "runs" in row else len(',"runs":[]'))
        if end == start + 1:
            duplicate = [end, text, clipped]
            plain = size(encode(duplicate)) + 1
            if plain <= cost and plain <= remaining:
                row["sample"].append(duplicate)
                row["omitted"] -= 1
                remaining -= plain
                continue
        if cost <= remaining:
            row.setdefault("runs", []).append(span)
            remaining -= cost
    return encode(report)


async def read_one(spec):
    return await call_tool(spec["tool"], **spec["parameters"])


def positive(value: int, name: str) -> int:
    if type(value) is not int or value < 1:
        raise InvalidRequest(f"{name} must be a positive integer")
    return value


budget = positive(args.get("budget"), "budget")
needle = args.get("needle")
if needle is not None and not isinstance(needle, str):
    raise InvalidRequest("needle must be a string")

sources = []
if "history" in args:
    if set(args) - {"history", "budget", "needle"}:
        raise InvalidRequest("history accepts only budget and optional needle")
    history = args["history"]
    if not isinstance(history, dict) or set(history) != {"tools", "last"}:
        raise InvalidRequest("history requires tools and last")
    tools = history["tools"]
    if not isinstance(tools, list) or not tools or any(
        not isinstance(tool, str) or not tool.strip() for tool in tools
    ):
        raise InvalidRequest("history.tools must list authorized tool names")
    last = positive(history["last"], "history.last")
    for step in await trajectory(tools=tools, last=last):
        if step.tool not in tools:
            raise InvalidRequest("Unexpected step outside history.tools")
        output = step.output
        sources.append(({"index": step.index, "tool": step.tool, "status": step.status,
                         "missing": output is None, "possiblyCapped": len(output or "") >= 200_000},
                        output or ""))
    report = {"calls": 0, "rawBytes": 0}
else:
    if set(args) - {"reads", "budget", "needle", "select", "concurrency"} or not isinstance(
        args.get("reads"), dict
    ):
        raise InvalidRequest("expected a reads map and only documented read options")
    reads = args["reads"]
    width = positive(args.get("concurrency", len(reads) or 1), "concurrency")
    selection = await read_one(args["select"]) if "select" in args else None
    keys = select_reads(reads, selection)
    for start in range(0, len(keys), width):
        window = keys[start:start + width]
        results = await parallel([reads[key] for key in window], read_one)
        sources.extend(({"id": key}, text) for key, text in zip(window, results, strict=True))
    report = {"calls": len(keys) + int(selection is not None), "rawBytes": size(selection or "")}

log(project(sources, report, needle, budget))
