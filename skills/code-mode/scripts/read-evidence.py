"""Native AGY run_workflow body. See references/patterns.md for the Args contract."""
import json
import re
from collections.abc import Iterator
from io import StringIO
from itertools import zip_longest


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


def project(keys, results, selection, needle, budget):
    rows = []
    candidates = []
    for key, result in zip(keys, results, strict=True):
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
        rows.append({"id": key, "bytes": size(result), "lines": len(lines),
                     "signals": signals, "omitted": len(lines), "sample": []})
    report = {"calls": len(keys) + int(selection is not None),
              "rawBytes": size(selection or "") + sum(row["bytes"] for row in rows),
              "results": rows}
    remaining = budget - size(encode(report))
    if remaining < 0:
        raise IndexTooLarge("Budget cannot hold the source index; request fewer reads")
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


reads = args["reads"]
selection = await read_one(args["select"]) if "select" in args else None
keys = select_reads(reads, selection)
results = await parallel([reads[key] for key in keys], read_one) if keys else []
log(project(keys, results, selection, args.get("needle"), args["budget"]))
