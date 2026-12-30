# Parallel work batch: frame, fan out, collect, report

Use a finite parallel batch to cover distinct scopes, race independent attempts, or do both, then return one report. Before launch, put Frame, Fan out, Aggregate, and Report in the available task tracker. The lead owns the batch. Keep a small coherent task together. Use explicit [SUPER Graph](../../super-graph/SKILL.md) for a durable dependency graph, [SUPER Research](../../super-research/SKILL.md) for explicit deep research, and [review-work](../../review-work/SKILL.md) for a completed-work gate. Preserve any explicitly selected workflow and user-ordered steps.

## 1. Frame

- Name what must be true when done and whether the deliverable is a report, candidate artifacts or an authorized change. Choose **partition** (one worker per useful independent slice), **race** (independent attempts on the same input), or **mixed** (distinct slices with a race inside one or more). Cover every required slice; don't pad the batch to a quota or split tightly coupled work.
- For a race, read [comparison](../../compare-approaches/SKILL.md) and fix the common input, relevant conditions, acceptance and tie/missing-output rules before dispatch. Choose **first pass** (first candidate observed to meet the bar), **rank all** (compare all valid results in order of quality), or **best-of** (choose the strongest valid result). In a mixed run, state the rule for each race group. Give candidates the same brief and equivalent inputs and constraints except for the variable under test. Keep them independent and preserve blinding when the comparison calls for it.
- Bind the brief to the exact checked input: full SHA or base/head pair, plus a digest or immutable snapshot of relevant staged, unstaged and untracked content when dirty. For measurements specify the actual method, workload, what counts as one sample, sample count, order and conditions.

## 2. Fan out

- Before dispatch, apply the [worker budget](../../code-mode/SKILL.md#delegate-only-reasoning-work) and the [subagent brief](../../super/references/agy-contract.md#subagent-depth) to each slice or race arm. Include pinned inputs and resolved decisions in the prompt, not just in the workflow script. Verify prerequisites before passing their results to dependent workers.
- Follow [native code mode](../../code-mode/SKILL.md). Use `run_workflow` and `await call_tool` for supported operations, including `invoke_subagent` when listed for a single assignment. For independent reasoning in a workflow, use `agent` with `parallel` for independent items or `pipeline` for ordered ones. A `role` labels a card; select a supported specialist with `type_name`.
- Select an advertised subagent whose tools cover the assignment. Inherit the configured model. For an explicitly requested model race, identify each available, authorized arm before launch; do not invent model aliases or change defaults to fill a panel. Record unavailable required arms, specialist tools or independent capacity as gaps.
- Give writers disjoint outputs or isolated checkouts. Verify the pinned baseline, including dirty inputs, inside each checkout. Treat workflow `workspace="branch"` and `"share"` copies as temporary. Return the complete patch and evidence or preserve them in an authorized persistent location before `finish`. Pass the result or a durable reference back to the lead, not just a path into the temporary workspace. Do not infer permission to push. If you perform the work sequentially, report sequential coverage.
- Request the checked input identity, method, evidence anchors and a `PASS`, `ISSUES` or `BLOCKED` assessment. For `ISSUES`, return every substantiated in-scope finding. Preserve specialist formats instead of imposing batch labels. For free-form workflow answers use `schema={"type": "string"}`. Map results in the parent report.

## 3. Aggregate

- Follow the [native wait contract](../../super/references/agy-contract.md#waiting-for-native-results) even after a race has a winner. Inspect terminal status, `Logs`, `Output`, returned assessments and artifacts. `parallel` returns results in input order, not finish order. If one item fails, it cancels the others. Account for partial effects and missing results, and collect unaffected jobs outside that group.
- Record denial, cancellation and budget exhaustion as gaps or race dropouts, not recovery candidates. The parent handles missing inputs, unresolved decisions and permission timeouts before any further work on the affected slice or arm.
- Reject evidence that omits or mismatches the pinned input or required method. For other missing or invalid slices, allow one authorized recovery per slice after collection on the same input and method. Recheck an existing artifact read-only if only evidence is missing. For a missing artifact, reconcile effects before dispatching a permitted replacement with the same brief and a fresh output. Follow [Make Operations Idempotent](../../superstack/references/principles/make-operations-idempotent.md) for writes. Never replay uncertain effects. A second failure or unavailable safe recovery leaves a gap.
- Apply the predeclared race rule to eligible evidence, not launch IDs or unchecked claims. For first pass, if the host only returns a final collection and you cannot establish the relevant order, don't claim a timed winner. Apply the stated tie and missing-output rules; report a tie, no valid candidate or inconclusive comparison when warranted. A losing candidate's issue is not a defect in the selected candidate or the product.
- The parent resolves conflicts on the current input, integrates only if authorized, and runs the narrow final check at the real consumer when needed. A candidate or worker report doesn't replace that check or a required independent review.

## 4. Report

Return one in-chat report: outcome; a compact table by slice or race group with status and evidence; one line per material issue; gaps and dropouts; and each race's rule and outcome. Separate worker findings from what the parent verified. Name any required check that did not run and why. Do not paste raw worker outputs. Stop at the report or authorized artifact; do not adopt a winner, commit, publish, or start another workflow unless separately in scope.

## Examples

**Partition:** “Check each package against the same manifest rule and give me one report.” Send one worker per independently reviewable package, with the same manifest rule and input revision. If eleven workers check their assigned packages and the twelfth returns a result from an older revision, report eleven verified slices and one gap until the stale slice is rechecked.

**Mixed:** “Check the three independent inventory sections, and have two workers independently propose a title for the same supplied note. Pick the best title by accuracy, then brevity; report everything together.” Send three check slices and two comparable candidate briefs in one batch. Score the title candidates by the agreed comparison rule without treating them as two inventory slices. Do not turn one lookup, serial edits to one file, or a requested resumable graph into a batch.

Source and license: [Superstack attribution](../../superstack/ATTRIBUTION.md).
