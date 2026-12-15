---
name: super-run
description: "Execute the selected authorized plan through native AGY tools, progress and delegation."
disable-model-invocation: true
---

# SUPER Run

Before the first decision, apply [turn entry](../super/references/agy-contract.md#turn-entry) with any active Superstack selection.

Use the user's selected plan within its authorized scope. AGY owns execution,
permissions, native progress, goals and child lifecycles; this skill adds no
scheduler or run database. See the [AGY contract](../super/references/agy-contract.md).

## Select and resume

Read the supplied plan or authoritative inline plan. Reuse an unambiguous plan
already in context; ask only when a material selection remains. A foreign host
URI is not a local path. Request its content if the current host cannot read it.

With no plan, perform the necessary [planning](../super-plan/SKILL.md) within
the existing execution request. Honor the current native approval boundary.
On resume, reconcile the plan, retained files, native state and actual results.
Reuse completed work whose inputs still match. A status request does not
resume paused work, and an old transcript does not authorize replay.

## Execute and verify

- Preserve the plan's dependencies, write scopes and user-specified ordering.
  Use [code mode](../code-mode/SKILL.md) for supported operations and batch only
  independent work; keep tightly coupled changes under one owner.
- Delegate Moonshot engineering through the [OMP lane skill](../moonshot/SKILL.md).
  Do not replace that lane with an AGY workflow worker.
- Keep each implementation slice and its meaningful proof together. Record
  actual commands, results and artifacts in existing progress or the final report.
- Diagnose failures at the responsible boundary. Preserve blocked work and
  finish independent authorized scope; a missing prerequisite is not a pass.
- Perform requested review and real-consumer checks without a fixed ceremony.
  Commit, publish, deploy or remove work only within its existing authorization.

Finish with the plan identity, outcome, evidence, unresolved gaps and state of
owned workers/services. Let native AGY own completion and continuation. Historical
run files may supply evidence for an explicitly resumed task, not a new scheduler
or permission to revive terminal work.
