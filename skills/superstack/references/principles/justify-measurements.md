# Justify a measurement

For AGY workloads, separate submission time from completed work. An async receipt is not a timing sample. Record unavailable counts as unknown and distinguish [projected bytes](../../../code-mode/references/measurement.md) from tokens, latency and cost.

Before collecting data, write down the decision, the result that would change it and the noise floor. If the spread across comparable runs exceeds the apparent effect, report that the difference was unresolved.

For performance, follow the [benchmark checklist](../../../debugging/references/methodology/benchmark-checklist.md). Ask what prevents the result from doubling. Identify a limiting resource or code path from profiles or counters collected during the run.

For an eval, check whether every trial completed the task, whether the gap holds across relevant trials and models, and whether the scenario matters. Use run evidence to rule out errors, skipped or cached work, unexercised paths, an untuned arm, noise or a case too small to change the decision.

Report the run count, spread, observed limiter and alternative explanations still open. For an existing result, use the read-only [Eval integrity](../../../eval-integrity/SKILL.md) audit. New runs need their own scope.

[Source and license](../../ATTRIBUTION.md).
