---
name: visual-qa
description: "Verify rendered web, native, terminal and paginated UI with real captures, a scoped checklist and independent assessments. Use for UI changes or looks-right checks; report missing evidence instead of passing it."
disable-model-invocation: true
---

# Visual QA

## Explain a verdict or run QA?

**Supplied facts only:** If asked what scope or verdict follows from stated facts, answer
conditionally from this entry. Don't use tools, open references, delegate or claim verification.
Name any missing fact that would change the answer, then stop.

- An ordinary before image supports matched regression comparison, not a new fidelity target.
  Static styling still needs rendered checks and two independent reviews, not a new flow matrix.
  Only explicit pixel-exact parity demands equal dimensions and zero differing pixels.
- Missing applicable evidence is UNVERIFIED on the affected item, page or dimension. Give the
  reason, verifier and resolution. Missing reviewer access is `blocked_capability`, not PASS or N/A.
- A defect or locally obtainable missing proof means NEEDS WORK even alongside external gaps.
  External gaps alone mean NEEDS HUMAN REVIEW. GOOD requires the whole gate on the same build.

**Actual verification:** To inspect artifacts, run checks, validate a report or approve a build,
apply [turn entry](../super/references/agy-contract.md#turn-entry) and follow the method below.
Supplied claims cannot replace evidence.

Verify the actual rendered surface against the user's intent, applicable platform rules and
the reference when one exists. A successful build, source review or image-diff number does not
establish visual or behavioral correctness. This skill supplies the method and a local evidence
CLI; AGY owns tools, native workers, approvals and cancellation.

## Load the method at the relevant phase

Resolve links from their containing file. Load only applicable tracks, reusing current copies
and matched evidence from the frontend handoff. Feed every affected surface to both reviewers.

| Phase | Read before acting |
| --- | --- |
| All captures, including baselines | [Capture procedure](references/capture.md): enumerate every affected page, state and shared consumer; check freshness and hygiene |
| Web | [Detector coverage and web captures](references/web.md); reuse matching frontend detect JSON, run missing or changed rows |
| Native app or device | [Native capture](references/browser-setup.md#native-or-unsupported-browser) |
| Terminal | [Rendered TUI and width check](references/terminal.md) |
| Reference, matched before image or target pair | [Image comparison](references/image-diff.md); a concrete target or explicit fidelity request also requires planning [Step 5](references/review.md#step-5---reference-fidelity-mode-when-the-task-has-a-concrete-visual-target) before capture |
| Motion or interaction in scope | [Frame sequences and interruption](references/motion.md) |
| Affected read, write, visible precondition, saved/restored state or multi-step flow | [State and flow capture](references/state-and-flow.md) and [behaviour evidence](references/behaviour-evidence.md); skip for unrelated copy or styling alone |
| Judging the surface | [Complete checklist](references/checklist.md), with the applicable bundled craft-floor criteria |
| Delegating and collecting independent reviews | [Review procedure](references/review.md) and [both reviewer charters](references/review-charters.md) |

Read each required file in full, using bounded continuations if the file tool clips it.
Do not silently replace an unread section with its heading or this summary.

## Pre-change baseline for existing UI

Before editing, capture the affected current surface when available; follow the
[baseline and parity rules](references/capture.md#pre-change-baseline-for-existing-ui).
For explicit visual parity or pixel-exact migration read [parity requirements](references/parity.md)
before implementation. Stop if any required authentic untouched baseline is missing or suspect.
For ordinary regression QA, an unavailable baseline is a disclosed comparison limit; current
captures still need verification. Keep reference and actual input, state, geometry and theme
matched. Never fabricate a before capture or resize evidence to force a passing diff.

## Execution and evidence

Follow the [native capability guide](../code-mode/SKILL.md). Check that each assigned
worker can inspect its images and sources.
Use one operator per shared page/window. Report an unavailable required capture, image tool,
independent reviewer or authenticated session as a capability gap.

For bundled commands, set `SKILL_DIR` to the observed absolute directory containing this
`SKILL.md`; AGY does not guarantee that shell variable. The self-contained Node CLI is:

```sh
node "$SKILL_DIR/scripts/visual-qa.mjs" image-diff <reference.png> <actual.png>
node "$SKILL_DIR/scripts/visual-qa.mjs" tui-check <terminal.txt> --cols <N>
```

Inspect actual saved image pixels. Scripts quantify differences and terminal widths, not intent.
Run the applicable frontend detector only with its installed runtime prerequisites and record
missing coverage. Native/TUI surfaces do not acquire web-only lint requirements.

## Completion

The [review procedure](references/review.md#completion-gate---bounded-loop-on-fresh-evidence)
owns the final gate: complete current evidence, executed applicable behavior cases, both
independent surface assessments, any required fidelity assessments and no unresolved blocking
finding. Use at most three repair/review rounds across the whole gate, or a tighter enclosing
bound. Preserve substantive methods and distinguish product defects from bad evidence and
taste suggestions.

Return GOOD, NEEDS WORK or NEEDS HUMAN REVIEW with the actual scope, artifacts, observed checks,
independent results, missing proof and cleanup. A disclosed or accepted limitation is still
unverified. Reference-fidelity work follows [its additional assessments](references/review.md#step-5---reference-fidelity-mode-when-the-task-has-a-concrete-visual-target).
