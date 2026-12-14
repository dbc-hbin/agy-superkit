---
name: visual-qa
description: "Verify rendered web, native, terminal and paginated UI with real captures, a scoped checklist and independent assessments. Use for UI changes or looks-right checks; report missing evidence instead of passing it."
disable-model-invocation: true
---

# Visual QA

Verify the actual rendered surface against the user's intent, applicable platform rules and
the reference when one exists. A successful build, source review or image-diff number does not
establish visual or behavioral correctness. This skill supplies the method and a local evidence
CLI; AGY owns tools, native workers, approvals and cancellation.

## Load the method at the relevant phase

Resolve paths from this skill directory through the advertised file-reading tool. The method is
split to fit native AGY's skill-body limit; the linked sections remain required instructions.

| Phase | Read before acting |
| --- | --- |
| Existing UI baseline and all rendered captures | [Capture procedure](references/capture.md), including scope, freshness and reference hygiene |
| Judging the surface | [Complete checklist](references/checklist.md), with the applicable bundled craft-floor criteria |
| Delegating and collecting independent reviews | [Review procedure](references/review.md) and [both reviewer charters](references/review-charters.md) |
| A changed read/write/state/flow | [Behaviour evidence](references/behaviour-evidence.md) |
| Browser, native app or terminal setup | [Capture capabilities](references/browser-setup.md) |

Read each required file in full, using bounded continuations if the file tool clips it.
Do not silently replace an unread section with its heading or this summary.

## Pre-change baseline for existing UI

Before editing, capture the affected current surface when available; follow the
[baseline and parity rules](references/capture.md#pre-change-baseline-for-existing-ui).
Explicit pixel-exact parity requires an authentic untouched baseline before implementation.
For ordinary regression QA, an unavailable baseline is a disclosed comparison limit; current
captures still need verification. Keep reference and actual input, state, geometry and theme
matched. Never fabricate a before capture or resize evidence to force a passing diff.

## Execution and evidence

Use the [native capability guide](../code-mode/SKILL.md) and
[host contract](../super/references/agy-contract.md). The actual assigned worker must be able
to inspect its images and sources. A native child does not gain managed HEAD/lane authority.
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
