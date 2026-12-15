"""Native AGY run_workflow body. See references/patterns.md for the Args contract."""
import json
import re
from itertools import zip_longest


def size(text):
    return len(text.encode("utf-8"))


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(",", ":"))


def select_reads(reads, selection):
    if selection is None:
        return list(reads)
    # Match exact, preauthorized IDs. A tool result never supplies arguments.
    keys = list(dict.fromkeys(selection.splitlines()))
    if any(key not in reads for key in keys):
        raise ValueError("Unknown selection or unexpected output format; inspect the selector")
    return keys


def project(keys, results, selection, needle, budget):
    rows = []
    candidates = []
    for key, result in zip(keys, results, strict=True):
        lines = result.splitlines()
        signals = [n for n, line in enumerate(lines, 1)
                   if (needle and needle in line) or re.search(
                       r"\b(error|fail(?:ed|ure)?|warning|timeout|traceback)\b", line, re.I)]
        # Put the first diagnostic or match ahead of the bookends.
        order = dict.fromkeys(signals[:1] + ([1, len(lines)] if lines else []) + signals[1:])
        candidates.append([(n, lines[n - 1]) for n in order])
        rows.append({"id": key, "bytes": size(result), "lines": len(lines),
                     "signals": len(signals), "omitted": len(lines), "sample": []})
    report = {"calls": len(keys) + int(selection is not None),
              "rawBytes": size(selection or "") + sum(row["bytes"] for row in rows),
              "results": rows}
    remaining = budget - size(encode(report))
    if remaining < 0:
        raise ValueError("Budget cannot hold the source index; request fewer reads")
    for group in zip_longest(*candidates):
        added = False
        for row, item in zip(rows, group):
            if item is None:
                continue
            n, line = item
            # Reserve a comma between samples. Decreasing omitted never adds bytes.
            width = min(len(line), 240)
            while True:
                sample = [n, line[:width], len(line) > width]
                cost = size(encode(sample)) + bool(row["sample"])
                if cost <= remaining:
                    row["sample"].append(sample)
                    row["omitted"] -= 1
                    remaining -= cost
                    added = True
                    break
                if width <= 1:
                    break
                width //= 2
        if not added:
            break
    return encode(report)


async def read_one(spec):
    return await call_tool(spec["tool"], **spec["parameters"])


reads = args["reads"]
selection = await read_one(args["select"]) if "select" in args else None
keys = select_reads(reads, selection)
results = await parallel([reads[key] for key in keys], read_one) if keys else []
log(project(keys, results, selection, args.get("needle"), args["budget"]))
