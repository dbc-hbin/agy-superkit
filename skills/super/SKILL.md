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

Specialized workflows are selected by the user's request, not by an incidental
word in a report or memory. Follow-up corrections retain the existing objective.
Use [code mode](../code-mode/SKILL.md) for suitable native orchestration and the
[AGY contract](references/agy-contract.md) for unresolved host questions.

## Completion

Verify the requested artifact or behavior at its real consumer. Use current
evidence and preserve valid earlier checks. Report completed work, actual checks,
unresolved gaps and owned work still running. A native final response or child
return alone does not establish correctness. Do not replay an uncertain effect,
resume a cancelled task, or broaden scope to force a success claim.
