---
name: code-mode
description: Use AGY's native run_workflow and call_tool for tool execution, batches and agent orchestration. The plugin rule makes this the default without a slash command.
disable-model-invocation: true
---

# Native code mode

Apply [turn entry](../super/references/agy-contract.md#turn-entry) and the
[default rule](../../rules/AGENTS.md#code-mode-by-default). AGY's built-in
`run-workflow` instructions and live tool schemas own the API. Discover MCP tools
through [native dispatch](../super/references/agy-contract.md#session-scoped-mcp-connections).

## Choose the smallest workflow

Pass `Description` and either `Script` or an absolute `ScriptPath`. Put data in
`Args`, available as `args`. Use absolute `Cwd` only to change directories.
For a simple read, select the needed range or fields at the tool. Parse only a
known complete result format. Keep intermediate strings local. Log the answer
once, not both the raw text and its summary. Never sample a required full read.

Read only the linked section needed for the operation.

- [Select and read](references/patterns.md#select-and-read) for batches and reviews.
  Use [read-evidence.py](scripts/read-evidence.py) for compatible plain text,
  otherwise project inline. Budget all output including metadata in UTF-8 bytes.
- [Preflight](references/patterns.md#preflight-a-change-set) before multi-file edits.
- [Diagnose and verify](references/patterns.md#diagnose-and-verify) for check output.
- [Wait and recover](references/patterns.md#wait-and-recover) for long jobs and failures.
- [Measure offline](references/measurement.md) only for an authorized evaluation.

Use `parallel` for independent reads, separate awaits or `pipeline` for dependent
steps. A failure in `parallel` cancels remaining work. Preserve `ToolError` and
cancellation. Inspect terminal status, `Logs` and `Output` for inner failures or
truncation. Never repeat a mutation to recover output.

## Delegate only reasoning work

Follow [native dispatch](../run-parallel-work-batch/references/native-dispatch.md)
and include the [worker brief](../super/references/agy-contract.md#subagent-depth)
in each prompt. For reviews require read-only work and evidence. Verify results.
[Moonshot](../moonshot/SKILL.md) requires a managed OMP lane. Calling gateway
tools through the bridge grants no additional authority.
