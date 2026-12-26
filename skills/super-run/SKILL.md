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

Use the user's explicit selection, otherwise the unambiguous plan in context.
Prefer authoritative inline content. Inspect saved plans only as needed.
A foreign host URI is not a local path. Ask only if an ambiguous selection
or inaccessible plan content affects execution.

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
- Run each phase's acceptance checks and any required independent review.
  Permission to work in a checkout does not authorize discarding it. Commit,
  push, merge, deploy, contact others or remove work only as authorized.

Report the plan identity, outcome, artifacts, checks and results, gaps and
outstanding workers or services. Read historical run files only on explicit
resume of that run. Preserve them as evidence, not permission to replay work.
