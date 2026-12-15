---
name: code-mode
description: Use AGY's native run_workflow and call_tool for tool execution, batches and agent orchestration. The plugin rule makes this the default without a slash command.
disable-model-invocation: true
---

# Native code mode

Before the first decision, apply [turn entry](../super/references/agy-contract.md#turn-entry) with any active Superstack selection.

Use the built-in `run-workflow` instructions and current `run_workflow` tool
description as the API reference. The plugin's [always-on rule](../../rules/AGENTS.md#code-mode-by-default)
selects this path; `/code-mode` is an optional explicit entry. No bundled runner
or review-specific script is needed.

## Call native tools

1. Read the current workflow description's `call_tool` list and the selected
   tool's schema. Discover MCP tools through the native discovery interface;
   follow [native MCP dispatch](../super/references/agy-contract.md#session-scoped-mcp-connections).
   The [operation examples](../super/references/agy-contract.md#code-execution)
   are conditional, not a registry. If the bridge or a tool is absent, use only
   the rule's permitted direct route and disclose material gaps.
2. Pass exactly one of `Script` or absolute `ScriptPath`, plus `Description`,
   to `run_workflow`. Pass data in `Args` (available as `args`). Set `Cwd` only
   when a different absolute working directory is needed. A short operation may
   use `WaitMsBeforeAsync` up to 10000; otherwise await native completion.
3. Await `call_tool` with native arguments. It returns a string. Interpret the
   observed format, including any failure or truncation markers. Keep intermediate
   results in Python. Only log evidence the parent needs. Inspect native terminal
   status, `Logs` and `Output` before claiming success.

## Choose the smallest workflow

Use a short inline script for a single call. For example, when the question is
how many lines contain a literal in a complete plain-text read, pass the observed
name, arguments and a nonempty literal as `Args.tool`, `Args.parameters` and
`Args.needle`. The numbers below refer to the returned text, not necessarily
source lines. Do not count formatted headers or truncated results as source.

```python
import json
from io import StringIO

text = await call_tool(args["tool"], **args["parameters"])
hits = [n for n, line in enumerate(StringIO(text, newline=None), 1)
        if args["needle"] in line.removesuffix("\n")]
log(json.dumps({"rawBytes": len(text.encode("utf-8")), "matches": len(hits),
                "lines": hits[:8], "omitted": max(0, len(hits) - 8)}))
```

For independent or data-dependent reads, use the [native evidence script](scripts/read-evidence.py)
with the [input and selection contract](references/patterns.md#select-and-read).
Use a short inline workflow instead when the tool returns a different format.
Filter before logging. Budget the combined output, including metadata, in UTF-8
bytes. Preserve source IDs, warnings, failed checks, omitted counts and a way to
retrieve the next range. Never repeat a mutation just to recover its output.

Read the relevant [workflow patterns](references/patterns.md) before a review,
edit batch, diagnostic run or long job. Keep dependent steps in one workflow
until a decision, approval or native wait is needed. Use `parallel` for independent
reads and separate awaits or `pipeline` for ordered steps. Preflight the whole
edit set before writing. A failure in `parallel` cancels its remaining work.
Preserve `ToolError` and cancellation, check partial effects, and never retry a
denial through a direct call. Only the rule's explicit exceptions allow direct calls.

For an authorized evaluation, use the [offline measurement procedure](references/measurement.md).
No session collection runs by default.

## Delegate only reasoning work

Use native `agent`, `parallel` and `pipeline` for actual independent assignments,
following the built-in schema and [dispatch procedure](../run-parallel-work-batch/references/native-dispatch.md).
Pass the [worker brief](../super/references/agy-contract.md#subagent-depth) in
the prompt, not just the schema. Inherit the current model.
For reviews, specify read-only scope and require findings plus evidence. Native
agent completion is not verification of the deliverable.

Keep [Moonshot](../moonshot/SKILL.md) on a managed OMP lane. Calling its advertised
gateway tools through `call_tool` preserves the caller's existing authority;
it does not grant HEAD access to an AGY child or create an AGY Moonshot runner.
