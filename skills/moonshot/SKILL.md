---
name: moonshot
description: "Delegate explicitly requested ambitious engineering to a managed OMP lane, then coordinate evidence and report the verified result. Requires Superagent HEAD management tools."
disable-model-invocation: true
---

# Moonshot through an OMP lane

Before the first decision, apply [turn entry](../super/references/agy-contract.md#turn-entry) with any active Superstack selection.

AGY HEAD owns the user's target, challenges results and checks acceptance.
Only a managed OMP lane runs Moonshot investigations, experiments and edits.
This package provides neither a Moonshot agent nor a standalone execution path.

## Admission

Use only the user's explicit Moonshot request or an explicitly selected ambitious
engineering mode. Ordinary fixes, small features and quoted mentions do not
activate it. A plan-only request returns a delegation plan without starting work.
An audit authorizes evidence and recommendations, not implementation.

Read the [OMP lane contract](references/omp-lane.md) before dispatch. Require the
advertised Superagent management tools and the original authenticated source ID.
If this is a standalone AGY conversation, an AGY lane or an unprivileged native
child without that capability, report that OMP delegation is unavailable. Do not
execute Moonshot locally, spawn an AGY child, or launch an OMP CLI as a fallback.

## Brief OMP on the selected mode

Send the user's literal target in every assignment. Narrow the work, never the
target. Combine modes only on request. Ask OMP to use its native Moonshot skill:

| Mode | OMP assignment and required evidence |
| --- | --- |
| Performance | Measure the real workload. Locate the bottleneck and rank two to four structural options by potential gain, cost and risk. Recheck equivalent completed work and correctness using the [benchmark checklist](../debugging/references/methodology/benchmark-checklist.md). |
| Behavior-preserving reduction | Trace callers and protect critical flows. Cut dead paths, wrappers, then duplicate designs in verified slices. Report net line and file deltas. |
| Bug history to properties | Group scoped fixes by cause. Run a property or seeded check for each class. Cite the fixes and reproduce any counterexamples. |
| Invariant audit | State each assumption and scope. Mark it **Proved** with an argument and source, **Falsified** with a reproducer or **Unverified** with the missing evidence. |

Pin the workspace, owned paths, preserved behavior, baseline or first check,
refuted options, budget and acceptance criteria. Require a staged plan before
sweeping cuts or rewrites. Delegation adds no permissions.

Honor the user's strategy and tighter limits. Put the search strategy in the
brief, not the gateway's model preset. OMP chooses the methods within those limits.

- For performance and reduction, default to **Standard**: up to two approaches
  within the current design and one structural alternative, for at most two
  rounds. Freeze the workload, checks and resource limits before comparing
  independent approaches. Use **Solo** for one attempt when only one approach
  is viable or a fair comparison is impossible. Otherwise, use **Light** when
  the user requests a lower-cost run or when only one orthodox and one
  structural hypothesis are worth comparing. Compare one of each in one round.
  Reserve **Heavy** for explicit requests: up to two of each for
  at most three rounds. Never fill a quota with duplicate ideas.
- For bug history and invariant audits, use **Solo** per independent scope.
  Split by history, path or invariant rather than competing on the same problem.

## Delegate once

Reuse the selected, correctly bound OMP lane or start one with engine `omp`
and an authorized native preset or model. Put the search below in the **initial
brief**, not a workflow enum. OMP leads its own iterations within that assignment.
Start already queues the task. Preserve lane and input IDs, reconcile holds or
uncertain delivery and let progress reach HEAD without polling or replay.

## Challenge each result

1. **Verify the gain.** Require OMP to rerun the decisive check at the real
   entry point. HEAD inspects the artifact, command and observed result and
   repeats an authorized acceptance check when available. Flag unverified claims.
2. **Compare alternatives.** For competing approaches, have OMP compare the baseline
   and candidates on the same checks. Include measured changes, correctness,
   resource use and verdicts. Reject constraint violations. Ask which mechanisms
   can transfer even from rejected candidates. Treat unisolated gains as hypotheses.
   If OMP combines approaches, recheck the combination against both the chosen
   base and the original baseline. Never add gains together.
3. **Measure the gap.** Compare the best verified result with the
   original target. Ask what prevents a larger gain. A limit on one component
   is not a limit on the whole system. Require **Next ambition**: a stretch
   target justified by evidence, the strongest remaining approach, a check that
   could refute it and any extra permission needed. For audits, challenge the
   weakest premise. For `none`, require the alternatives ruled out.
4. **Respect the search limit.** Within the remaining rounds and budget, have
   OMP test the strongest viable alternative. Retire approaches that reach a
   demonstrated ceiling or repeatedly yield only measurement noise. A partial
   gain does not meet the target. A retry does not reset the round limit.
   A new assignment or clarification requires an authorized original source ID
   under the same lane contract.

Example challenge for a 10× target: "800 ms to 400 ms is 2×. The goal is still
80 ms. What could remove the remaining 320 ms? Test the strongest alternative
on the same workload and show that the outputs still match."

Stop on verified success, cancellation, a blocker, exhausted options or the
agreed limits. Report why the search stopped and what remains unchecked.
A report, status question or pause never authorizes more work.

## Report

Return **Target and baseline**, **Structural options or findings**,
**Outcome and proof**, and **Remaining ceiling and risks**. State what OMP
reported versus what HEAD independently checked, the original target's remaining
gap, lane identity and any unresolved holds. Include the strongest further
target as a proposal under risks, not a new acceptance condition.

Source: [upstream attribution](../superstack/ATTRIBUTION.md#moonshot).
