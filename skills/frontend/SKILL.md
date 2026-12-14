---
name: frontend
description: "Builds, styles, and polishes web and native UI, HTML/CSS/SVG reports, figures and diagrams, slides, and print artifacts. Use for rendered UI, styling, layout, animation, UI state or flows, and visual-quality work; not for pure logic or plain-prose reports."
disable-model-invocation: true
---

# Frontend

Resolve references relative to this skill directory through the advertised file-reading tool. Follow sibling Markdown links for other skills. Skill labels are not shell commands; gateway command admission is separate from native AGY discovery.

This file is a router, not a rulebook. The rules live in four rulesets under `references/`, and reading them is the work, not the preamble to it. Before touching any file, name the references the request routes to and the one reason each is needed, then read exactly those. Declaring the set first is what makes the choice reviewable: a reference you never named is one you decided to skip, and a reference you named but never opened is a gap you still owe. Freestyling past the routed set produces the generic AI-slop output this skill exists to prevent.

**Match the design ambition to the brief.** Ordinary dashboards, admin tools, and reports prioritize useful hierarchy, readable data, and a clear main action. Small edits follow styled sibling components and the minimum relevant references. Expressive material, atmosphere, and high-craft exploration belong to briefs that request them or references that require them; the design references' premium/flatness guidance does not impose that ambition on ordinary work. Protect the requested visual quality alongside behavior and accessibility.

**Simple chart, table or diagram artifacts.** A self-contained HTML artifact delivered
through `../visualize/SKILL.md` follows that skill's actual browser/file contract. This route
is exempt from creating `DESIGN.md`, Lighthouse and design research lanes unless the user
explicitly requests them or the project requires them. It still follows applicable build
rules, rendered-page quality lint, accessibility and behavior checks,
and actual visual QA. This exception scopes the design-system workflow and routing below;
it does not exempt product UI or weaken an explicit reference or project audit gate.

## AGY runtime and platform boundary

This port owns its design knowledge locally; never route to disabled design-family skills. Confirm the actual surface before web gates: native SwiftUI/AppKit/UIKit or Android Compose/Views/mixed hosting goes to `references/native/workflow.md` and its platform reference. Native work uses existing native styles and actual app verification, not CSS tokens, DOM, Lighthouse or browser mockups as app proof. Web/React Native/Flutter retain their own toolkits.

The state-and-flow brief and visual QA handoff below apply to changed behavior on the real surface, including native UI. They do not bring web-only design, build or audit requirements into a native project.

Read `references/runtime.md` before setting up or delegating browser work, image generation, or audits. Consult `references/design/component-catalogs.md` only if the project has no suitable pattern or the request names a registry. Embedded third-party files are reference material, not callable skills or agent types.

## Phase 0 — Route (before any UI work)

Read the [routing table](references/routing.md) now and load exactly the references it selects for the requested UI work. The table covers web/native surfaces, style, motion, print, audits, grounding and changed state/flows. Do not skip a routed reference because it is no longer embedded in this entry.

**For explicit high-craft implementation or audit work, design + perfection load together.** Ordinary UI work follows the existing project's tools and visual language without inventing an audit or research program.

Apply the [anti-slop procedure](references/design/anti-slop.md) when routed. Structural decoration must carry information, and product claims need evidence. Preserve required inputs, data, copy and the explicit reference or established design language; a common font, palette or component is not inherently a defect.

## State-and-flow brief

Before changing a stateful path, describe the expected behavior with one row per reachable state or transition outcome on that path. Include the deciding fact, what the user sees, the next action, requests or effects, what must not show or run, and what ends the state. For each affected transition, name what stays (such as input, selection, focus or scroll) and what clears. Follow `references/perfection/state-and-flow.md` for the table and the applicable cases, including pending and failed reads separately from a confirmed empty result. Keep it beside the screen in `DESIGN.md` section 5 if it is already the implementation contract, or in the change description or existing implementation brief otherwise. Do not create `DESIGN.md` or broaden the design scope just to record the table.

Before editing existing UI, apply [Visual QA's pre-change baseline and parity rules](../visual-qa/SKILL.md#pre-change-baseline-for-existing-ui). Static changes still need rendered QA, not unrelated state or flow cases.

## Ground, build floors, detect and WCAG

Set `FRONTEND_DIR` to the observed absolute directory containing this `SKILL.md` before running a bundled script; do not assume that shell variable exists.

**Ground (new screen or flow, redesign, design-system work).** Run `references/design/grounding.md` before the brief: it reads the platform and domain guideline sources in full, writes a checkable ideal state per persona journey step, and records every gap in a ledger (`DESIGN.md` section 9, or the change description when there is no `DESIGN.md`). The brief and the build close ledger rows; a small change reads the ledger when one exists.

**Build floors (web code).** Apply `references/perfection/craft-floor.md` on the render, not the source. Its floors hold; explicit references, the brief's chosen style route, or established project design language can set overridable defaults.
- *State-stable controls.* A control keeps one box in every state: label, icon and spinner swap inside slots that exist in all states (a min-width sized to the longest label, a spinner overlaying the hidden label), so width, height and padding never change when the state does.
- *Pointer targets.* At least 24x24 CSS px for pointer-only layouts (WCAG 2.5.8) in addition to the touch rule.

**Lint before visual QA.** Once the page renders, run the [default web scan](references/perfection/detect.md#default-web-scan) for contrast, legibility, images, runtime errors, clipping, overlap, reflow and declared design tokens, then perform `/visual-qa`. Choose fonts, palettes, decoration and copy from the brief and existing design language; their popularity or style alone is not a lint failure.

**WCAG 2.2 AA result.** Every web UI or design-system deliverable states it as a table (PR body, change description, or reply), one row per item, PASS / FAIL / N/A with evidence from the real browser: contrast (1.4.3, 1.4.11: text 4.5:1, large 3:1, icons and control edges 3:1, both themes, placeholders included); focus (2.4.7, 2.4.11: every ring visible, none entirely hidden by a sticky bar or overlay); target size (2.5.8); keyboard (2.1.1, 2.1.2: every action reachable, no trap); reflow and text spacing (1.4.10, 1.4.12: no sideways scroll at 320 CSS px except two-dimensional content; nothing clips with WCAG text-spacing overrides); dragging, authentication, help and redundant entry (2.5.7, 3.3.8, 3.2.6, 3.3.7, N/A when absent); state-stable controls (`getBoundingClientRect()` equal across states). A FAIL is fixed, or recorded as accepted debt in `DESIGN.md` section 8 with the user's sign-off. On the grounded path, close the gap ledger row by row, each with its before/after pair and proving check.

## Design System and Component Workflow

Except for the simple-artifact and native routes above, every implementation must
choose one of these branches before UI code changes.

1. **Concrete visual reference:** the user supplied a reference — treat it as the visual contract, then handle it by kind:
   - **Static visual reference** (screenshot, generated mockup, Stitch/Imagen output, Figma export, overview, or annotated packet): load `references/design/image-to-code-skill.md` plus the relevant design/perfection files, extract the reference's exact tokens, layout geometry, copy, spacing, states, and responsive intent into `DESIGN.md`, then implement reusable primitives against that contract.
   - **Live site or URL reference** (the user names a site to clone or gives a URL): load `references/design/clone-from-url.md`. Drive a real browser and extract the runtime truth via `getComputedStyle` — tokens, layout geometry, default/hover/focus/active states, transitions and keyframes, and downloaded assets — into `DESIGN.md`, then clone-code reusable primitives against that contract.
   Final QA for both runs `/visual-qa` in reference-fidelity mode: compare the actual UI against the reference pixel-by-pixel and verify the code is an extensible design-system implementation, not a screenshot-matched one-off.
2. **Greenfield or explicit high-craft/design-system setup:** start with the brief and any existing project conventions. When a design decision remains open, use the lightest applicable source before writing `DESIGN.md`:
   - Use `references/design/_INDEX.md` to choose an applicable style or brand reference. Read a selected reference in full. Use `ui-ux-db` when you need palette, type, or domain options.
   - Use `references/design/lazyweb.md` when you need examples from shipped products, or `references/design/stylegallery.md` when you need a spatial pattern. Follow the selected reference's retrieval and evidence steps. Use `read` for other static sources; use `../browser/SKILL.md` for live interaction or rendering.
   - Use the image-first route when the brief calls for image concepts or when a visual decision needs images to compare. An explicit high-craft brief alone does not require image generation. Do not generate a competing target for a supplied reference.
   Record the sources you used, the decisions they informed, and the resulting project tokens and primitives in `DESIGN.md`. Order content by the visitor's task, not by the reference's visual symmetry. Do not copy brand assets or text. Run the Primitive Showcase Gate when `references/design/README.md` requires it.
3. **Existing project with `DESIGN.md` or a component system:** read it, follow it, and update it before implementation only when the requested work needs a new token, primitive, state, motion rule, accessibility constraint, accepted debt, or reference-fidelity requirement. Existing rendered UI evidence is sufficient to establish taste direction for ordinary work.
4. **Existing project with UI but no `DESIGN.md` and no reusable component layer:** preserve the current look with copy-nearby styling for ordinary work. Ask about extracting a real `DESIGN.md` plus reusable components only when the user explicitly requests a design system, greenfield/high-craft refactor, or the change genuinely requires new shared primitives.

When the scoped design-system gate applies, the resulting `DESIGN.md` is the implementation contract: tokens, typography, spacing, primitives, motion, responsive behavior, accessibility constraints, and accepted debt must be named there before code uses them. For ordinary work, the existing UI/component patterns are the contract.

## Visual QA handoff

Hand `../visual-qa/SKILL.md` the actual render target, the scoped surface list (including consumers of changed shared UI), the intended change and applicable design or fidelity reference, and any matched before captures. For stateful changes, include the state table, the expected transitions and preserve/clear assertions, and the available authorized data and ways to reach the cases. The [behavior evidence guide](../visual-qa/references/behaviour-evidence.md) owns executed checks H12–H19. Source tracing can explain a cause but cannot prove what the user sees. Report an applicable case that could not be run or observed as UNVERIFIED with the reason; use N/A only for an inapplicable case. For static-only changes, note that no state or flow changed and still verify the real render.

For web work, pass the existing detect JSON with the build, page/state, scan settings and viewport coverage it represents. Identify blocked scans; an empty findings list alone does not establish coverage.

Retain visual QA's applicable capture matrix, accessibility and behavior checks, approval boundaries, and independent assessment. Pass consequential design decisions, evidence and unresolved debt to `../review-work/SKILL.md` for significant work; it does not replace visual QA.

## Reference catalog

Read the [reference catalog](references/catalog.md) when selecting a style/brand document, UI/UX database, designpowers deliverable or a named quick route. The Phase 0 table and scoped gates above remain authoritative.

## Shared axioms (all four rulesets agree — apply always)

- **For scoped design-system/high-craft work, no design system = no UI work.** Ordinary existing-project changes may follow the current rendered UI and component patterns; new shared decisions should be documented.
- **Concrete reference = contract.** When a screenshot, mockup, or annotated reference exists, match its pixels, copy, component structure, and responsive intent unless the user accepts a deviation.
- **Never weaken UX OR flatten the surface to buy points.** No dropping animations, hiding content, simplifying interactions, or replacing rendered/lit material with flat fills and flat geometric primitives for an explicitly requested Lighthouse audit or a deadline.
- **No emojis as icons.** SVG icon sets only (Lucide, Heroicons, Radix, Phosphor).
- **GPU-composited animation only** — `transform`, `opacity`, `filter`; never animate layout properties.
- **Motion follows the surface's purpose.** Task UI favors interaction and state feedback. A requested expressive experience may use an intentional ambient or reveal treatment under the ambience route's reduced-motion and runtime checks; avoid unrelated motion competing with the content.
- **Done is the `visual-qa` gate, not your own glance.** The verifier owns its HIG-based checklist, the applicable capture matrix across all affected surfaces, and the dual-oracle completion gate on fresh evidence. The state table supplies expected behavior, not a second checklist or a larger visual matrix.

## When to load something else instead

| Situation | Load |
|---|---|
| Brand/style not among the 70 in `references/design/`, or the user says "Open Design" | external design research with `read` for static sources or `../browser/SKILL.md` for advertised browser interaction/rendering under host routing; record provenance |
| Driving a browser or native app for the Design QA phase | `../visual-qa/SKILL.md` plus `../browser/SKILL.md` for the advertised browser route. Desktop work needs an actual native UI capability or project/device tool; do not assume one is bundled. |
| Pure TypeScript/logic work with zero visual surface | Follow the project's coding guidance; load only relevant skills actually available in AGY. |

## Activation

Use for any frontend, web UI, UX, visual, design, styling, layout, animation, performance, accessibility, or SEO work — building, redesigning, auditing, or generating mockups. Not for backend, CLI, or pure-logic tasks with no visual surface.
