---
name: super
description: "Carry an explicitly requested goal through implementation and verification using native AGY capabilities."
disable-model-invocation: true
---

# SUPER

Before the first decision, apply [turn entry](references/agy-contract.md#turn-entry) with any active Superstack selection.

Use the original request, scope and evidence as the work contract. Reading or
quoting this skill does not start a goal. Continue authorized work through its
actual completion; a completed slice is a progress update, not the whole result.

AGY owns goals, tools, permissions, model choice, child conversations and
continuation. A skill invocation alone does not create or resume a native goal.
Use native goal controls only when requested and available. Never maintain a
second execution ledger or wake loop.

## Resume the intended work

Check the current request against the session's reported goal and objective,
including its ID when available. Reuse a matching active goal. Never replace a
paused or budget-limited goal to get around the stop.

- Selecting SUPER alone does not lift a pause. Tell the user which work is
  paused and how to request its resumption. A status check, correction, session
  reload or worker result is not a resume request.
- On explicit resume, use only the advertised native control for the matching
  paused goal. Confirm that the same goal is active before acting. If the goal
  differs, the control is unavailable or the transition fails, report that
  limitation without starting substitute work.
- A paused workflow without a native goal still needs an explicit resume
  request. Reconcile its checkpoint with current inputs and results. Continue
  at the first unfinished step. Never reopen cancelled or completed work.

## Select the deliverable

- [Plan](../super-plan/SKILL.md): a grounded plan; a plan-only request stops there.
- [Run](../super-run/SKILL.md): execute the selected authorized plan.
- [Graph](../super-graph/SKILL.md): actual dependencies and verified handoffs.
- [Research](../super-research/SKILL.md): claims, source evidence and a cited report.
- [Superstack](../superstack/SKILL.md): select the smallest applicable procedure.
- [Moonshot](../moonshot/SKILL.md): delegate the ambitious engineering target to
  a managed OMP lane. Do not execute Moonshot on AGY or an AGY native child.

Plain SUPER selects no specialized workflow. Use only the artifacts the
requested workflow needs. Follow-up corrections retain the existing objective.
Give workers a scoped [assignment](references/agy-contract.md#subagent-depth),
not ownership of the goal. Use [code mode](../code-mode/SKILL.md) for supported
operations.

## Keep active work moving

Honor explicit stops immediately. A correction, partial failure or pending job
does not justify pausing the whole goal. Use reversible defaults within scope.
Follow the [progress and recovery rules](references/agy-contract.md#continuation-and-evidence)
and continue independent work where order and permissions allow.

Respect required approvals and questions the user requested. Otherwise, ask
only if a missing prerequisite blocks all remaining authorized work and the
answer would resolve it. If the user cannot resolve the blocker by answering,
report what must change. Never ask for permission to pause or retry a refused action.

## Completion

Before marking a goal complete, apply the [completion checks](references/agy-contract.md#continuation-and-evidence)
to that goal alone. Unrelated tasks and intentionally running services do not
block completion. Verify each requested artifact or behavior at its real
consumer. A child return alone does not establish correctness. Do not replay
an uncertain effect, resume a cancelled task or broaden scope to finish.
