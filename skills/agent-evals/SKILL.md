---
name: agent-evals
description: "Evaluate agent behavior, skill selection and task outcomes, score supplied runs, or tune an authorized LLM workflow using offline evidence."
disable-model-invocation: true
---

# Agent evals

Use authorized, sanitized evidence. This procedure does not launch live tasks, collect session history or change AGY settings. Evaluation alone never authorizes tuning or applying a winner. For a read-only audit of whether a claim is trustworthy, use [Eval integrity](../eval-integrity/SKILL.md).

## Choose one path

- **Plan only:** describe the experiment and checks without initializing it.
- **Supplied records:** score only those attempts. Identify gaps without replaying tasks, filling missing arms or changing the rubric.
- **Regression or fixed A/B:** freeze the cases, variants and decision rule. Compare matched attempts without adapting the candidates. For blinded comparisons apply [masking and judging](../compare-approaches/SKILL.md#blinded-evaluation).
- **Authorized iterative tuning:** use the [Hillclimb loop](../hillclimb/SKILL.md#set-the-target-and-freeze-the-harness) for development, then [evaluate the frozen winner](#evaluate-the-frozen-winner). Before editing, separate development cases from the final holdout. Freeze the baseline, grader, regression limits, noise threshold, budget, stopping rule and final comparison protocol. Use only development scores and non-holdout regression checks to select, revert or combine candidates and decide when to stop.

## Evaluate the frozen winner

End development before opening the holdout. Freeze one candidate and its inputs. If none qualifies, stop without using the holdout. Compare that candidate with the frozen baseline once on untouched cases, including all predeclared repetitions and both orders. Do not inspect partial scores to choose more trials.

Recommend adoption only if the gain exceeds noise and all required checks pass. Otherwise report the negative or inconclusive result and restore the baseline for any provisional edits you own. Preserve unrelated work. Do not try a runner-up or resume tuning from the result. A new tuning experiment needs a fresh holdout and its own authorization.

## Exercise the real entry point

For each case record an ID, input, entry, expected first route or none, allowed neighbors, required result, forbidden effects and independent acceptance check. Pair sanitized past misses with adjacent tasks, mechanical no-tool controls and quoted commands. Keep near-duplicates out of holdout. For inventory coverage reconcile every packaged skill, including omissions.

Distinguish ordinary requests under [AGY turn entry](../super/references/agy-contract.md#turn-entry) from explicit `/<name>` invocations. The former test Superstack selection; the latter test command handling and the body, not discovery. Record the applicable mode and opt-outs. A mention or hook hint does not prove activation.

Match starting files, model, tools, permissions, settings and budget. Require isolation from answers, other attempts and shared writes. Keep grading separate. For A/B require both orders and at least two fresh attempts per case and arm to claim an advantage. Report missing controls rather than assuming equivalence.

For prompt reduction, minimize measured input tokens or cost while guarding completion, answer quality, first-choice accuracy, joint route-and-answer success, false triggers and extra reads. Report injected bytes separately. For code mode use the [offline count format](../code-mode/references/measurement.md) per condition and repetition. Bridge routing counts do not measure skill selection; projected byte savings do not prove token or cost savings.

## Score without replacing failures

- **Selection:** verify a successful full read of the intended installed procedure or recorded native delivery. A workflow submission, path or self-report alone is insufficient. Check aliases, misses, extra reads and false triggers. Missing evidence is unknown.
- **Outcome:** check the final answer, actual effects and artifacts independently. Distinguish pass, partial, fail, no output and execution error. Flag forbidden effects. Progress or a successful tool exit alone is not completion.
- **Diagnosis:** label direct replays separately. Never replace a first miss, drop a timeout or count an infrastructure fault as an answer.

When asked to find new failure patterns in supplied runs, note the first observable failure in each failed run without sensitive details. Define categories only after collecting those observations. Group similar failures and prioritize them by frequency and impact. Keep this analysis separate from the original scores.

Report first-attempt route, command, outcome and joint counts with denominators, negatives, omissions, per-case differences, observed model, token usage, elapsed spread and evidence locations. Mark unknowns and untested effects. Keep only authorized, sanitized development evidence by ID outside the candidate workspace. Never retain held-out transcripts, private reasoning or secrets.
