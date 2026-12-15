## Native reviewer output contract

Read `verdict-schema.json` as the parent's normalization contract. For rendered-surface, visual fidelity and behavior assessment, use a specialist only when its advertised role and tools cover that work; otherwise assign a compatible read-only worker with the required image/runtime capabilities. A code-diff specialist may lack image inspection or runtime QA; verify the assigned worker's actual capabilities. Retain each raw response and normalize only supported assessment, confidence, checklist coverage, evidenceTrace, findings, good, blocking and artifacts into that schema. Preserve specialist native formats; never invent missing evidence or pass unexposed tool fields. Pass A owns G-J; Pass B owns A-F. Supply shared intent, the applicable capture matrix, source paths/diff, input identity, and any applicable reference packet and script evidence; each charter includes allowed reads, no-edit scope, checklist ids and a stop condition. Follow [native result collection](../../super/references/agy-contract.md#waiting-for-native-results) for each assignment. Native non-JSON output is not itself a failure; missing image access or incomplete required coverage cannot become PASS. Validate the parent's synthesized verdict against `final-verdict-schema.json`, resolving its draft-07 schema references against the files in the same directory; the evidence CLI computes pixels and terminal widths, not verdicts.

## Step 3 - Obtain both independent read-only assessments

For an actual rendered surface, independent review is REQUIRED before a "done" claim. Do not self-review and call the UI verified. Dispatch both oracles when the surface and reviewer capability exist; if a reviewer or capture capability is unavailable, record `blocked_capability` and do not claim that oracle passed. Pixel comparison is required for applicable reference-fidelity rows and explicit pixel-exact parity. Give each reviewer every enumerated page, not a sample.

Follow [subagent depth](../../super/references/agy-contract.md#subagent-depth) for all review passes. Each oracle is assigned read-only scope: it reviews and reports, it cannot modify files or delegate. Each returns an assessment with concrete, located findings; the parent derives PASS, REVISE, or FAIL only when the evidence supports that verdict. Pass A proves the surface is a real design-system implementation, not a mock-only or faked-image substitute, and judges behaviour: motion, states, keyboard, platform (checklist G-J). Pass B directly opens screenshots and judges what is seen: layout, hierarchy, text, targets, themes, consistency (checklist A-F), reference fidelity and CJK.

Give each reviewer the relevant source, rendered screenshot paths and your observations. Include `image-diff` JSON for applicable paired reference comparisons and the plain-text captures and `tui-check` JSON for TUI rows. A native screen or paginated document without a reference needs real captures, not diff or terminal JSON. An inapplicable script is not an evidence gap; a missing required artifact is. Never fork parent history into a reviewer - the message carries everything it needs. Require each blocking finding to be tagged `[product]` (the rendered UI is wrong) or `[evidence]` (the capture artifact is defective - wrong signature, partial compositing, stale file); the loop treats the two differently. The two passes differ in depth by charter, not by any model or effort setting.

For both passes, distinguish an actual defect from a taste preference, independently of the `[product]`/`[evidence]` classification. Tie defects to observable behavior, accessibility, content, platform requirements, or the user's design contract. Taste alone is advisory: it cannot make a checklist item FAIL, block completion, or trigger a repair loop. A mismatch with an explicit visual reference remains a defect, not a taste preference.

Check content preservation against the brief and, when available, the baseline: required inputs, data, labels, copy, and actions must remain present and usable unless the user requested their change or removal. A cleaner composition obtained by hiding or dropping required content is a product defect.

Read both [reviewer charters](review-charters.md) before dispatch; use their exact evidence scope.

## Step 4 - Synthesize one verdict

When normalizing a review, retain each blocker in `reviews[].blocking` with its `reason`, `verifier` and `resolution`, even if it isn't a checklist item. A confirmed defect needs `NEEDS WORK`; a missing check that only the device owner can run needs `NEEDS HUMAN REVIEW`. `REVISE` alone does not distinguish them. The final verdict considers these blockers even when the merge omitted one from `mustFix`.

Consider all applicable independent assessments, including the source review in Step 5 when required. Keep source findings distinct from rendered observations. Merge the evidence into one row per checklist item and report the verdict for each required page/state and each non-checklist dimension. For H12-H19 retain the separate cases under each applicable item. If any case fails, the item is FAIL; otherwise, if any is UNVERIFIED, the item is UNVERIFIED; otherwise all applicable cases must pass. Record outstanding checks on the affected checklist item, page/state or dimension, with the reason, who can verify, and whether the evidence can be obtained here; do not leave them only in the completion-gate summary. A known defect remains FAIL even when proof for another required check or capture is still missing; retain both. For each FAIL, state what is wrong, where, and how to fix it. Call out what is genuinely good.

Use `prerequisites` for outstanding external requirements not already represented as verification gaps, such as approval from the owner of a required device. Do not list prerequisites that are already satisfied. The completion-gate gaps summarize the outstanding requirements; they do not replace the recorded gaps or prerequisites.

- **NEEDS WORK**: an open defect or required evidence that can still be obtained in this authorized environment. Run the missing cases or report them at the existing repair bound; a skipped case or exhausted round does not become a human-only prerequisite.
- **NEEDS HUMAN REVIEW**: only required gaps that this environment cannot resolve (for example, an unavailable account, device, required approval or product decision). State the condition, why it is blocked and the person or role that can verify it. If both kinds remain, the aggregate verdict is NEEDS WORK and still names the human-only gaps.
- **GOOD**: the only verdict when the completion gate below is satisfied and no required gap, defect or prerequisite remains. User acceptance of a limitation does not replace execution or turn UNVERIFIED into PASS.

### Completion gate - bounded loop on fresh evidence

This is a hard stop rule, not a guideline. The UI is NOT done until ALL applicable conditions hold on the SAME current build:

- Both applicable independent reviewer assessments support the parent's normalized PASS with no blocking findings and complete coverage (both are required when the surface is rendered and the capability exists). Any required Step 5 assessments also support completion.
- Both reviewers judged the complete FRESH applicable capture set from Step 2 - no stale artifacts, no skipped pages.
- Every applicable state/flow case has executed evidence supporting PASS; tracing, a stubbed success or a missing required capture cannot satisfy the gate.
- Every CJK and layout defect is resolved in the rendered output, not merely noted; taste-only suggestions do not trigger this gate.

A review alone does not authorize repairs. Report any defects and stop at the verdict unless fixes are in scope. Allow at most 3 repair/review rounds across this entire visual gate, including Step 5, or stop earlier at an enclosing workflow's checkpoint/repair bound. `[product]` defects require source fixes and fresh reviewers; `[evidence]` defects require capture repair without touching product code. At the bound, report the applicable verdict with residual findings and capability gaps. A new step or oracle does not reset the bound; never self-certify a silent PASS.

```markdown
# Visual QA - Verdict: GOOD | NEEDS WORK | NEEDS HUMAN REVIEW

Captured: {actual applicable matrix and coverage}, bound to {build/input identity}. Pages/states: {ids}. Required blocked rows: {rows or none}.
Ran on: {real client build, test or real backend/data and any injected conditions}. State cases: {executed/unverified case IDs, or why not applicable}.
Reviews: {applicable independent assessments, including any required source review; findings and evidence or gaps}.
Page/state verdicts: {each required page/state, verdict, capture paths and outstanding checks}.

| Item | Verdict | Capture | Finding |
|---|---|---|---|
| A1 ... J2 | PASS / FAIL / UNVERIFIED / N/A | path#region, or missing proof | [product|evidence] what, where, fix; or reason for UNVERIFIED/N/A |

| Dimension | Pass | Verdict | Evidence |
|---|---|---|---|
| Design system real vs faked | A | PASS / FAIL / UNVERIFIED / N/A | ... |
| Features work | A | PASS / FAIL / UNVERIFIED / N/A | EXECUTED cases; TRACED separately |
| Alpha / transparency | A+B | PASS / FAIL / UNVERIFIED / N/A | ... |
| Visual fidelity to reference | B | PASS / FAIL / UNVERIFIED / N/A | ... |
| CJK precision | B | PASS / FAIL / UNVERIFIED / N/A | ... |

## Must fix
[Blocking items, each with location and fix, in priority order]

## Not verified
[Each checklist item/case, page/state or dimension still missing proof, even when it also has a confirmed failure. State why, who can verify it, and NEEDS WORK or NEEDS HUMAN REVIEW. Keep source traces separate.]

## Good, keep it
[Correct aspects that must not regress]

## Completion gate
[Satisfied, or the exact remaining gaps and who accepted them]
```

## Step 5 - Reference-fidelity mode (when the task has a concrete visual target)

Run this step IN ADDITION to Steps 1-4 when the original user task has a concrete visual target: "clone this site", "move this Figma design to code", "rebuild this screen", "make it look exactly like X", or "build this Imagen/Stitch/generated mockup and overview". For these tasks the normal dual-oracle is necessary but NOT sufficient. Obtain both additional assessments below on the applicable reference-fidelity matrix. Repairs remain subject to Step 4's shared bound; neither this step nor an oracle restarts it.

1. Pixel-perfect design-compare assessment (visual oracle). Assign a compatible worker with image inspection and comparison capabilities and explicit no-edit scope. It must crop/zoom BOTH the reference (target / Figma export / source-site screenshot / generated page snapshot) and the ACTUAL screenshot into matching regions and inspect header, nav, each card, spacing, type ramp and color tokens. It also compares overview text or annotations against rendered content and DOM text. Anchor claims with the bundled tool:

```
node "$SKILL_DIR/scripts/visual-qa.mjs" image-diff <reference.png> <actual.png>
```

   It judges whether layout geometry, spacing, design tokens (color, type, radius, shadow), and the design itself are identical to the target, region by region. Anything off by more than rounding is a finding. If this track also requires explicit pixel-exact parity, give the visual oracle the same Step 2 verdict criteria supplied to Pass B and apply them instead of rounding tolerance.

2. Code-level design-system fidelity (code oracle). Assign a compatible native read-only code reviewer using the [native dispatch procedure](../../run-parallel-work-batch/references/native-dispatch.md#2-fan-out). Use the advertised worker contract; do not assume an OMP reviewer role or batch schema. If that route cannot provide the required independent code review, record the oracle as incomplete; a missing required assessment blocks reference-fidelity completion.

   Its charter is code-diff bugs that violate the stated source/token/DOM/layer fidelity contract: inspect the current diff, consumers and reference artifacts, and report concrete regressions such as a pasted-image substitute or a hierarchy that cannot implement the target. General aesthetic judgments belong to the visual oracle. Both return assessments with concrete blockers and inspected evidence. The parent preserves each raw response, including the code reviewer's native format, and normalizes supported findings into `verdict-schema.json`; neither oracle must emit that custom schema. Missing evidence or coverage blocks completion.

Reference-fidelity completion requires BOTH the pixel-compare and code-level design-system fidelity assessments to confirm that the layer structure, design system and design match the target on the same revision. If either fails, repair the supported gaps only within the authorized scope and shared repair bound. Obtain both assessments on the resulting revision. At the bound, stop and report unmet fidelity and residual evidence; do not retry or claim completion. Visual-only or code-only evidence cannot establish reference-fidelity completion.

## Reference evidence is not the verdict

The script quantifies pixels and columns. It cannot judge whether the result is a real design system, whether features work, or whether intent was met. A 99/100 `similarityScore` can still hide a pasted-image fake, a broken interaction, or clipped CJK descenders. Use the numbers to aim the oracles, then trust the synthesized review.

Illustrative output (locked field names):

```json
{
  "command": "image-diff",
  "dimensionsMatch": true,
  "reference": { "width": 1440, "height": 900 },
  "actual": { "width": 1440, "height": 900 },
  "totalPixels": 1296000,
  "diffPixels": 38880,
  "diffRatio": 0.03,
  "similarityScore": 97,
  "alphaChannelIntact": true,
  "hotspots": [
    { "gridX": 2, "gridY": 0, "x": 960, "y": 0, "width": 480, "height": 300, "diffRatio": 0.21 }
  ],
  "summary": "97/100 similarity; one hotspot in the top-right header region."
}
```

```json
{
  "command": "tui-check",
  "expectedColumns": 80,
  "lineCount": 24,
  "lineWidths": [80, 80, 82, 80],
  "maxWidth": 82,
  "overflowLines": [ { "line": 3, "width": 82 } ],
  "borderMisaligned": true,
  "wideCharColumns": [12, 13],
  "hasAnsi": false,
  "summary": "Line 3 overflows 80 cols by 2; borders misaligned at wide-char columns 12-13."
}
```
