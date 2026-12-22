# Frontend routing

Follow the [entry's scope](../SKILL.md#design-system-and-component-workflow). Ordinary existing UI changes skip the design router and research. Read only matching mechanics; keep the project's stack and visual language. A missing matching component or a named registry can justify [component catalogs](design/component-catalogs.md). Read a borrowed mechanism before adapting it; don't vendor the catalog.

## Mechanics

- App shell, scrolling, containment or broken layout: [layout](design/layout-skill.md); add [Style Gallery](design/stylegallery.md) only for unresolved spatial choices. PDF, print, paginated decks or page-break defects: [paged media](design/print-paged-media.md).
- Controls, gestures, transitions or state feedback: [interaction](design/interaction-skill.md). Hero atmosphere, reveals, scroll storytelling or decorative effects: [ambience](design/ambience-skill.md), including retrofit checks. Keep the motion stack, reduced-motion and runtime checks. Animate only transform, opacity or filter, never layout. Favor task feedback over competing motion.
- Tailwind configuration or tokens, shadcn components or registries, Starlight themes or layout: applicable sections of [stack guidance](web/stack-guidance.md). Don't install a framework just because it's mentioned.

## Specialized deliverables

- Web performance/audit requests and code subject to project audit gates require [perfection](perfection/README.md) and Lighthouse under [web delivery](web-delivery.md). Ordinary implementation keeps accessibility and behavior checks without an audit.
- Image only: [web](design/imagegen-frontend-web.md), [mobile](design/imagegen-frontend-mobile.md) or [brand board](design/imagegen-brandkit.md), plus a named brand via the [index](design/_INDEX.md); no code. Stitch or DESIGN.md export adds [Stitch](design/stitch-skill.md). Shipped-product research: [Lazyweb](design/lazyweb.md) and index shortlist.
- Style, palette, type, chart, landing, UX or stack lookup or keyword-generated system: [UI/UX database](ui-ux-db/README.md). Run Python with `-B` from the user's project; `--persist` writes there. Research doesn't replace the design contract.
- Designpowers, persona study, heuristic critique, design debt, handoff or synthetic user test: design router plus [Designpowers](designpowers/README.md) and the selected lane. Creating DESIGN.md alone doesn't trigger it. Record findings in the existing artifact, never substitute for planning, execution, QA or review.

Use the [reference catalog](catalog.md) when selecting a style or brand document, database, Designpowers deliverable or named quick route. The entry's scoped gates apply.
