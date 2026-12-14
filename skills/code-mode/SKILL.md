---
name: code-mode
description: Use AGY's native run_workflow and call_tool for tool execution, batches and agent orchestration. The plugin rule makes this the default without a slash command.
disable-model-invocation: true
---

# Native code mode

Use the built-in `run-workflow` instructions and current `run_workflow` tool
description as the API reference. The plugin's [always-on rule](../../rules/AGENTS.md#code-mode-by-default)
selects this path; `/code-mode` is an optional explicit entry. No bundled runner
or review-specific script is needed.

## Call native tools

1. Read the current workflow description's `call_tool` list and the selected
   tool's schema. Discover MCP tools through the native discovery interface;
   do not copy a tool registry or assume every session exposes the bridge.
2. Pass exactly one of `Script` or absolute `ScriptPath`, plus `Description`,
   to `run_workflow`. Pass data in `Args` (available as `args`). Set `Cwd` only
   when a different absolute working directory is needed. A short operation may
   use `WaitMsBeforeAsync` up to 10000; otherwise await native completion.
3. Await `call_tool` with the same arguments the native tool takes. Its result
   is a string. Select useful output in Python and `log()` or print it; unlogged
   tool results are not returned to the parent. Inspect `Logs`, `Output` and
   native completion status before treating the operation as settled.

For one operation, supply the observed name and arguments in
`Args = {"tool": "<advertised name>", "parameters": {"<schema field>": "<value>"}}`:

```python
result = await call_tool(args["tool"], **args["parameters"])
log(result)
```

For independent operations, pass `Args.calls` with the same per-call shape:

```python
async def run(call):
    return await call_tool(call["tool"], **call["parameters"])

results = await parallel(args["calls"], run)
for call, result in zip(args["calls"], results):
    log(call["tool"], result)
```

Use separate awaits or `pipeline` for dependencies and shared writes. An error
in native `parallel` cancels remaining work; inspect partial effects before any
retry. Let `ToolError` and cancellation remain failures. Missing workflow
capability follows the rule's direct-call exceptions; a denied call does not.

## Delegate only reasoning work

Use native `agent`, `parallel` and `pipeline` for actual independent assignments,
following the built-in schema and [dispatch procedure](../run-parallel-work-batch/references/native-dispatch.md).
Give each worker its scope, inputs and result schema; inherit the current model.
For reviews, specify read-only scope and require findings plus evidence. Native
agent completion is not verification of the deliverable.

Keep [Moonshot](../moonshot/SKILL.md) on a managed OMP lane. Calling its advertised
gateway tools through `call_tool` preserves the caller's existing authority;
it does not grant HEAD access to an AGY child or create an AGY Moonshot runner.
