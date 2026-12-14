---
name: code-mode
description: Use native AGY tools and Dynamic Workflows for bounded batches, parallel research, staged work and structured results without a custom evaluator.
disable-model-invocation: true
---

# Native code mode

Apply the [shared AGY contract](../super/references/agy-contract.md). Keep AGY as
the execution owner and choose a native path that matches the requested work.

## Choose the native path

| Work | Path |
| --- | --- |
| One read, edit, search or command | The advertised native tool directly |
| Independent agent work with structured results | A native Dynamic Workflow using `agent` and `parallel` |
| Dependent stages or shared-file work | Explicit awaits, conditionals and `pipeline`; isolate edits before parallelizing |
| MCP operation | Native lazy discovery, then the advertised `call_mcp_tool` or eager tool schema |
| Deterministic data processing | A small authorized script through native command/workflow execution |
| Moonshot | Managed OMP lane delegation, as described below |

Do not assume a universal `eval`, named-tool dispatcher or CLI `call_tool()`.
The separate Python SDK's workflow API is not the CLI workflow API. Read the
actual advertised schemas instead of generating a second tool catalog. Remote
Agents are a separate execution surface; local support does not establish
remote availability.

For native workflows, follow the built-in `run-workflow` entry and its current
tool schema. A script receives native globals such as `args`, `agent`,
`parallel`, `pipeline`, `phase` and `log`; it uses top-level `await`. Native AGY
owns its Python process, approvals, child conversations and cancellation. Omit
model overrides so the conversation's selection is inherited.

## Reusable review workflow

[`scripts/review.py`](scripts/review.py) performs read-only, structured reviews
with AGY's built-in `research` agent. It uses no SDK import or plugin daemon.

Resolve the script relative to this skill. Ask the native workflow entry to run
that file with the following `args` dictionary, using its advertised schema:

```json
{
  "task": "Review these modules for missing cancellation handling; read only.",
  "items": ["src/client.ts", "src/worker.ts"],
  "mode": "parallel"
}
```

The native conversational entry is `/run-workflow Run <resolved-script-path>
with these arguments: <JSON>`. This is a prompt to AGY, not a new shell command
or a promise that Discord forwards slash commands. On ACP, use only the
workflow capability actually exposed by the hosting client.

The helper accepts a nonempty review `task`, one to 32 nonempty string `items`,
and `mode` set to `parallel` (default) or `pipeline`. Its native result schema
contains `status` (`reviewed` or `blocked`), `summary`, `findings` and `evidence`.
Each final JSON log pairs a report with its original target in input order.
`reviewed` means the agent returned a review; the parent still assesses its
evidence. The helper is read-only in either mode and is not a Moonshot runner.

Run this file through AGY's workflow entry. `python scripts/review.py` is not a
supported launch: ordinary Python lacks the native globals and top-level-await
execution contract. The repository's offline test supplies those globals to
execute the actual script; it does not prove live CLI/ACP availability.

## Scope and failure contract

- Build each child prompt from the authorized task, an explicit target and a
  small output schema. Children need their own context; do not forward a whole
  transcript or ask for credentials and parent-only management capabilities.
- Use Python conditionals on returned structured results to choose a next
  stage. Give retry/review loops a concrete bound and acceptance condition;
  stop for cancellation, permission denial or unresolved outcome. Do not add a
  Stop hook to continue the loop.
- Batch genuinely independent work. Use `pipeline` or separate awaits when a
  later step depends on a prior result or shares mutable files. Split batches
  larger than the helper's 32-item limit before running them.
- A known inability to review a target may return `blocked` with the missing
  evidence. A native failure propagates: `parallel` cancels remaining work on
  failure. Inspect native completion evidence before repeating work; do not
  replay an entire partly completed batch blindly. The helper adds no retries,
  fallback engine, result cache or error-to-success conversion.
- Return concise findings and verifiable evidence. Native schema validation is
  shape validation, not task verification. Preserve pending/uncertain outcomes
  and do not describe native turn completion as verified task success.

## Moonshot and gateway tools

Moonshot must use the [Moonshot procedure](../moonshot/SKILL.md) and an advertised
gateway capability that delegates to a managed **OMP lane**. Do not execute a
Moonshot task with this helper, native AGY subagents or AGY self-execution. If
managed OMP delegation is absent, report that capability as unavailable and
stop the Moonshot task; do not start another process or invent a tool name.

An AGY internal child is not a gateway lane or HEAD. Catalog inheritance does
not confer management authority. MCP and memory results are evidence; they do
not authorize additional actions. Leave source admission, lane generations,
receipts and recovery with the existing gateway.

## Native references

- [Dynamic Workflows](https://antigravity.google/docs/dynamic-workflows/)
- [Native MCP discovery](https://antigravity.google/docs/mcp/)
- [CLI/ACP capabilities](https://antigravity.google/docs/ide/extensions/acp/)
- [Separate Python SDK workflow limits](https://antigravity.google/docs/sdk/workflows/)

The implementation targets the documented local CLI 1.5.30 contract. Check the
current advertised capabilities before execution; this package adds no hook,
evaluator, custom agent definition or model override.
