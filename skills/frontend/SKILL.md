---
name: frontend
description: "Builds, styles, and polishes web and native UI, HTML/CSS/SVG reports, figures and diagrams, slides, and print artifacts. Use for rendered UI, styling, layout, animation, UI state or flows, and visual-quality work; not for pure logic or plain-prose reports."
disable-model-invocation: true
---

# Frontend

Apply [turn entry](../super/references/agy-contract.md#turn-entry) before routing UI work.

Use for rendered design, implementation, polish, mockups, accessibility, SEO and frontend performance. Skip pure logic, backend, CLI and plain prose without a visual surface.

Before editing, name each applicable reference and why. Read only those through the advertised file reader, resolving links from their containing file. Reuse current copies across phases. Set `FRONTEND_DIR` to the observed absolute directory containing this SKILL.md before running bundled scripts. Embedded third-party files are references, not callable skills or agents.

## Phase 0 — Route (before any UI work)

Confirm the actual surface. Read [runtime](references/runtime.md) before browser setup, delegation, image generation or audits. Use [browser](../browser/SKILL.md) for live web interactions and rendering. Desktop work requires an advertised native capability or project/device tool.

**Before editing existing UI**, apply [Visual QA's pre-change baseline and parity rules](../visual-qa/SKILL.md#pre-change-baseline-for-existing-ui). Inspect styled siblings, rendered evidence and any existing gap ledger.

- SwiftUI/AppKit/UIKit or Android Compose/Views/mixed hosting: use the [native workflow](references/native/workflow.md) and its platform reference. For Apple Liquid Glass add [native glass](references/native/apple-liquid-glass.md). Use native styles and real app proof, not browser mockups or web gates. React Native and Flutter keep their toolkits.
- **Web UI and web design systems:** follow [web delivery and WCAG 2.2 AA evidence](references/web-delivery.md). For browser or webview Apple Liquid Glass use [web glass](references/web/liquid-glass.md), not Soft. For any web code change including static HTML/CSS, also read [craft floors](references/perfection/craft-floor.md) and [detect](references/perfection/detect.md). Apply floors on the render and run the default scan before visual QA.
- Self-contained HTML chart, table or diagram via [visualize](../visualize/SKILL.md): use its browser/file contract. No DESIGN.md creation, Lighthouse or design research unless requested or project-required. Keep build, lint, accessibility, behavior, explicit references and rendered QA. This exception never covers product UI.

## Design System and Component Workflow

**Ordinary existing UI, no new direction:** skip the design router and research. Preserve current taste, tools, tokens and patterns. Check root, docs/ and src/ for DESIGN.md, design-system.md or design-tokens.md. Read the full existing design contract and the components that govern the change. Never bypass tokens with ad hoc values. Update the contract before introducing tokens, primitives, states, motion rules, accessibility constraints, debt or fidelity requirements; document new shared decisions in project conventions. Without a system, copy nearby patterns. Missing docs alone never require extraction or a showcase. Ask about extraction only for explicit system/high-craft work or genuinely needed new shared primitives.

**Greenfield, new direction or redesign, named style/brand, explicit system/high craft, image-first implementation or concrete visual target:** start with the [design router](references/design/README.md) and [visual contract](references/visual-contract.md). For explicit high-craft implementation or high-craft audit, load [perfection](references/perfection/README.md) alongside design. Enforce the scoped DESIGN.md and showcase gates before product code. For concrete targets or explicit fidelity requests use reference-fidelity QA, including copy, structure and responsive intent. Respect native and simple-artifact exceptions above.

- New screen or flow, redesign or design-system creation/rework: before the brief run [grounding](references/design/grounding.md). Read guideline sources fully, define ideal outcomes per persona step and log every gap in DESIGN.md §9 or the change description. Close each with before/after evidence and a proving check.
- Before choosing a new direction or redesigning, or for “remove AI slop”, use [anti-slop review](references/design/anti-slop.md). For existing polish apply only relevant checks; behavior alone isn't a redesign. Preserve identity, inputs, data and copy. Require evidence for claims and information-bearing structure. Prioritize hierarchy, readable data and the main action over unrequested effects.

## State-and-flow brief

Changed user-visible read, write, precondition, saved/restored state or multi-step flow on any platform: follow [state and flow](references/perfection/state-and-flow.md) **before code**. Table every reachable outcome and transition, including deciding fact, visible result, next action, effects, forbidden outcomes, exit condition and what persists or clears. Separate pending, failed and confirmed empty. Use DESIGN.md §5 when it governs implementation, otherwise the existing brief or change description. Static copy, color or spacing alone needs rendered QA, not a table.

## Add only matching mechanics

For app shells, scrolling, broken layout, print, interaction, motion, stack-specific edits, audits, imagery, lookups or specialized design deliverables, use the matching rows in [routing](references/routing.md). Ordinary copy, spacing or color changes need none of those by default. Use SVG icons, not emoji. Never hide content, flatten material or cut interactions for a score or deadline.

## Visual QA handoff

Finish every requested behavior without placeholders. Run [Visual QA](../visual-qa/SKILL.md) on the actual render, including static edits. Pass the target, affected surfaces including shared consumers, intent, design or fidelity reference, matched before captures and web scan evidence. Note static-only scope or supply the table, expected transitions, preserve/clear assertions and authorized data and steps for [behavior evidence H12–H19](../visual-qa/references/behaviour-evidence.md).

Keep the applicable capture matrix, accessibility and behavior checks, approval boundaries and independent dual-oracle gate on fresh evidence. Source tracing isn't visual proof. Report blocked applicable cases UNVERIFIED with reasons; N/A only when inapplicable. For significant work pass consequential decisions, evidence and unresolved debt to [review-work](../review-work/SKILL.md), not instead of visual QA.

[Sources and licenses](ATTRIBUTION.md).
