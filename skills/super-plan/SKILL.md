---
name: super-plan
description: "Produce a decision-complete plan using the current AGY planning and permission boundaries; no implementation for plan-only requests."
disable-model-invocation: true
---

# SUPER Plan

Before the first decision, apply [turn entry](../super/references/agy-contract.md#turn-entry) with any active Superstack selection.

Produce one plan covering every requested outcome. Follow the
[AGY planning contract](../super/references/agy-contract.md#native-plan-submission).
A skill invocation does not activate native plan mode.

1. Inspect the affected consumer and primary evidence. State the scope and
   observable acceptance criteria.
2. For each phase, name the affected files or state, decisions, assumptions,
   deliverable, exact check and expected result. Explain why each dependency
   matters. Group independent work and perform shared setup once.
3. Resolve ordinary implementation choices from evidence. A proposed retry,
   timeout, lock or cap needs an observed cause and defined scope; otherwise
   plan the diagnosis first. Ask only about material unresolved owner decisions.
4. Map each requirement to a phase and proof. When independent review is
   required, record the reviewer's findings on this plan and their disposition.
5. Stop at the plan for a plan-only request. Planning does not grant permission
   to execute it, change configuration, create a goal or start workers.

Use the selected native plan artifact if available. Otherwise deliver the plan
in chat or at the explicitly requested workspace path. Preserve one canonical
plan; do not invent OMP local URIs or a separate approval database.

An enclosing execution request may already authorize this planning prerequisite.
Honor any active native approval gate without repeatedly requesting the same
permission. Hand off the plan identity, decisions, review evidence and next
authorized action to [SUPER Run](../super-run/SKILL.md).
