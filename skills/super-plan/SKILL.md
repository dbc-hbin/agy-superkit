---
name: super-plan
description: "Produce a decision-complete plan using the current AGY planning and permission boundaries; no implementation for plan-only requests."
disable-model-invocation: true
---

# SUPER Plan

Before the first decision, apply [turn entry](../super/references/agy-contract.md#turn-entry) with any active Superstack selection.

Produce one grounded plan. A skill expansion does not activate native plan mode.
Honor a reported native planning mode and its actual approval interface; otherwise
return the plan under the user's existing read-only scope. Follow the
[AGY planning contract](../super/references/agy-contract.md#native-plan-submission).

1. Establish the requested outcome, affected consumer, scope and observable
   acceptance. Inspect code and primary evidence before choosing an approach.
2. Divide work by meaningful dependencies and owned files. Name each phase's
   deliverable, write scope, prerequisites and exact verification evidence.
   Group independent work and perform shared setup once.
3. Resolve ordinary implementation choices from evidence. A proposed retry,
   timeout, lock or cap needs an observed cause and defined scope; otherwise
   plan the diagnosis first. Ask only about material unresolved owner decisions.
4. Map each requirement to a phase and proof. If independent review is requested,
   obtain an actual independent assessment of this plan and record disposition.
5. Stop at the plan for a plan-only request. Planning does not grant permission
   to execute it, change configuration, create a goal or start workers.

Use the selected native plan artifact if available. Otherwise deliver the plan
in chat or at the explicitly requested workspace path. Preserve one canonical
plan; do not invent OMP local URIs or a separate approval database.

An enclosing execution request may already authorize this planning prerequisite.
Honor any active native approval gate without repeatedly requesting the same
permission. Hand off the plan identity, decisions, review evidence and next
authorized action to [SUPER Run](../super-run/SKILL.md).
