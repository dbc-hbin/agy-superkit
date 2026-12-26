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

AGY owns tools, permissions, model choice, child conversations and continuation.
Use its reported active goal when one exists. A skill invocation does not prove
that a native goal was created; use the advertised native goal interface only
when requested and available. Never maintain a second execution ledger or wake
loop. An explicit pause remains effective until the user resumes that work.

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

## Completion

Before marking a goal complete, apply the [completion checks](references/agy-contract.md#continuation-and-evidence)
to that goal alone. Unrelated tasks and intentionally running services do not
block completion. Verify each requested artifact or behavior at its real
consumer. A child return alone does not establish correctness. Do not replay
an uncertain effect, resume a cancelled task or broaden scope to finish.
