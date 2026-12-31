# Managed OMP lane contract

This contract uses the existing Superagent coordinator MCP surface. Discover the
actual tool IDs/schema on the superagent MCP server; do not invent a namespace.
The server, not plugin text or tool arguments, authenticates the native HEAD
conversation and its original source. It checks session/generation again after
awaits. Native AGY children and AGY lanes cannot acquire manager authority.

## New work

Use lane_models with engine omp to discover native choices. lane_start requires
the exact original sourceId, title, existing absolute cwd and kickoff text.
Set engine to omp and supply exactly one discovered model or native preset;
include modelReason when making a selection. The brief and acceptance list carry
the actual task and verification contract.

Conceptual argument shape (replace every placeholder with observed values):

~~~json
{
  "sourceId": "<original authenticated owner input ID>",
  "title": "<bounded Moonshot objective>",
  "cwd": "<existing authorized absolute workspace>",
  "engine": "omp",
  "preset": "<discovered authorized OMP preset>",
  "modelReason": "<why this native selection fits the request>",
  "kickoff": "<brief user-facing statement of the delegated objective>",
  "brief": "Read native skill://moonshot. Mode: <mode>. Target: <literal user bar>. Scope: <owned paths or history>. Baseline: <verified result or first check>. Preserve: <contracts>. Search: <strategy and round cap>. Limits: <permissions and budget>. Ruled out: <options and evidence>. Verify at the real entry point. For competing approaches, compare each round on the same workload and checks. Identify transferable mechanisms and recheck any combination against its base and the original baseline. Stop on verified success, cancellation, a blocker, exhausted options or limits. Return the four Moonshot sections with the remaining gap and stop reason, plus Next ambition: evidence-backed stretch target, best candidate, decisive check and permissions, or none with reasons.",
  "acceptance": ["<observable original completion criterion>"]
}
~~~

Use the [mode and search strategy](../SKILL.md#brief-omp-on-the-selected-mode)
in the brief. Never pass a search strategy as the gateway's `preset`.
If selecting a model instead, omit preset and supply model with the discovered
provider and id. Do not invent a model alias or force an AGY model onto OMP.
Omit workflow: Moonshot is not a supported Superagent workflow enum.

lane_start is source-idempotent using handoff:<sourceId>:lane and rejects
conflicting repeats. Its success is admission, not completed work. Kickoff
delivery and runtime/uncertainty holds can prevent execution. Inspect and report
them; do not work around them.

## Existing work

lane_inspect with an empty object lists lanes; with id it returns that lane's
native state, observation and queueHolds. Choose an OMP lane bound to this actual
request, not the latest arbitrary lane.

lane_message takes id, text and the original sourceId of that clarification.
For a new Moonshot assignment to an existing lane, text contains the explicit
native Moonshot instruction and the same complete brief as a new start, including
the updated baseline and remaining gap. Omit workflow.
Its identity is handoff:<sourceId>:<laneId>; preserve returned inputId, state and
queueHolds. Do not use a made-up source ID to force a retry.

Start already submits the task: never follow it with a duplicate lane_message.
The [challenge loop](../SKILL.md#challenge-each-result) belongs inside the OMP
assignment. A lane report is not a new owner input. If further work needs a new
assignment and no authorized source exists, report the proposed next step.
Normal progress/final lane reports are delivered back to HEAD for synthesis on
their recorded conversation. A native AGY child is not a managed lane.
An explicit watch subscription is optional and not needed for ordinary reports.

## Failure and recovery

A lost acknowledgment may mean the operation started. Reconcile the exact source
and lane through the existing owner before another action. Never use shell
processes, credentials, another native session or a second coordinator to bypass
a refusal. No OMP manager capability means no Moonshot execution in this plugin.
