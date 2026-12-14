# Frontend reference catalog

Read the entry skill's routing rules first. This catalog retains the source reference inventory; it does not activate every route.

## Ruleset 1 — design (`design/`)

The reference library has an architecture guide, taste skills (Layer A), and brand design systems (Layer B). Pick one reference per layer when the task needs both. Read `README.md` for routing and Design QA, or `_INDEX.md` when the brief does not point to a clear style or brand.

### Layer 0 — architecture

| File | Read when |
|---|---|
| `design-system-architecture.md` | The scoped Design System Gate applies and the project has no `DESIGN.md`, or the requested work extracts a design system from existing UI code. Missing `DESIGN.md` alone does not trigger creation for ordinary existing-UI work. |

### Layer A — taste skills (pick AT MOST ONE style skill; they encode opposing philosophies)

| File | Read when the user says… |
|---|---|
| `taste-skill.md` | A company or product marketing site whose brief fits its approach to copy, real product imagery, and page rhythm. Reference only; do not apply its layouts to dashboards, admin tools, or other neutral UI. See [Taste Skill in AGY](design/README.md#taste-skill-in-agy). |
| `minimalist-skill.md` | "minimal", "clean", "Notion-like", "Linear-like", "editorial". |
| `brutalist-skill.md` | "brutalist", "raw", "Swiss", "experimental", "anti-design". |
| `soft-skill.md` | An explicitly requested calm, soft, refined aesthetic. This reference is not the Apple Liquid Glass route. |
| `image-to-code-skill.md` | "Generate the design first, then code it." Pair with one imagegen file below. |
| `stitch-skill.md` | Stacks on any style skill for Google Stitch compatibility or a `DESIGN.md` doc export. A complete worked export ships as `stitch-design-example.md`. |
| `interaction-skill.md` | Adds interaction mechanics and reduced-motion checks. The beui.dev source is optional unless you borrow its mechanism. |
| `ambience-skill.md` | Adds guidance for atmosphere, reveals, scroll chapters, and surface effects. The retrofit checklist also applies to effects built without React Bits. |
| `imagegen-frontend-web.md` / `imagegen-frontend-mobile.md` / `imagegen-brandkit.md` | Image-only output (mockup, app-screen concepts, brand board). These NEVER write code — switch to `image-to-code-skill.md` if code is wanted. |

### Layer B — brand design systems (orthogonal to Layer A; stack freely)

When the user names a brand or site — "Linear-style", "like Stripe's landing", "Aside-style browser agent" — load `design/<brand>.md` as the token source of truth (palette, type scale, components, do/don'ts). [The design index](design/_INDEX.md) lists 69 Open Design brand references and OMP's own Aside reference, with mood shortcuts. Extract the tokens and apply them to the project's own content — never copy logos or trademarked imagery. If the named brand is missing, fall back to a Layer A mood match or the external design research through the exposed browser tools.

### React dev tooling

| File | Read when |
|---|---|
| `react-dev-tooling-skill.md` | A React project lacks react-grab / react-scan / react-doctor, or you need per-framework install snippets and the dev-only gating pattern (`NODE_ENV === 'development'`). |

## Ruleset 2 — perfection (`perfection/`)

| File | Read when |
|---|---|
| `README.md` | Explicit high-craft implementation, performance/audit work, or implementation subject to an existing project audit gate. Loading it for design guidance does not itself require Lighthouse. Carries real-browser audit guidance, explicit-audit score targets, architectural fixes, UX preservation, and audit reporting. |
| `react-perf-tooling.md` | Before ANY React audit. The Playwright + `playwright-lighthouse` + `react-scan/lite` injection recipe, per-route render budgets, and the React-specific root-cause checklist. Lighthouse 100 with 30+ unnecessary renders is NOT done. |
| `state-and-flow.md` | Before changing a path's user-visible reads, writes, preconditions, persisted/restored state or multi-step flow. The table and implementation rules apply on the actual platform; this does not trigger an audit. |
| `craft-floor.md` | Writing or modifying web frontend code: computed-value floors for browser surfaces, type scale, heading spacing, group separation, measure and tracking, plus the first-draft patterns kept out. |
| `detect.md` | After a web draft renders and before `/visual-qa`: the bundled detect SDK and CLI, its config, waivers, and how to read errors, warnings and advisories. |

When an explicit performance/audit request or existing project audit gate applies, audit the production build with the project's existing real-Chrome Lighthouse Node API or Playwright audit runner, if installed. Record the runner and package prerequisites; this port does not ship the upstream Python wrapper (it assumes a private Playwright websocket transport and installs global npm packages). Run mobile AND desktop presets, 3-5 runs, take the median, diagnose from the JSON report. No runner available means unverified performance, not an invented score.

## Ruleset 3 — ui-ux-db (`ui-ux-db/`)

`README.md` documents the search CLI and the master-plus-overrides persistence pattern. The CLI finds `data/` relative to its script, regardless of the working directory. Run it from the user's project directory (`--persist` writes `design-system/` into the current directory) and keep `-B` so no bytecode lands inside the skill directory:

```bash
python3 -B "$FRONTEND_DIR/references/ui-ux-db/scripts/search.py" "<query>" --design-system -p "Project"   # full design-system generation
python3 -B "$FRONTEND_DIR/references/ui-ux-db/scripts/search.py" "<query>" --domain <domain>             # targeted lookup
python3 -B "$FRONTEND_DIR/references/ui-ux-db/scripts/search.py" "<query>" --stack <stack>               # stack best practices
```

Domains: `product` `style` `typography` `color` `landing` `chart` `ux` `react` `web` `icons` `google-fonts`. Stack lookup requires explicit `--stack`; supported examples include `html-tailwind`, `react`, `nextjs`, `vue`, `svelte`, `astro`, `swiftui`, `react-native`, `flutter`, `shadcn`, and `jetpack-compose`. Read the CLI help for the complete registry. The database follows the pinned upstream corpus; local motion-dial and additional desktop-stack extensions are not included.

## Ruleset 4 — designpowers (`designpowers/`)

`README.md` routes the pinned `Owl-Listener/designpowers` corpus for the selected design deliverable. Record its findings in the existing design or handoff artifact. It does not replace this skill, `/visual-qa`, `/super-plan`, `/super-run`, or `/review-work`.

## Quick routes — most common requests

Apply Phase 0 scope to these shortcuts: `perfection/README.md` loads for explicit high-craft work, performance/audit work, or an existing project audit gate, not merely because code changes. Ordinary existing-UI work keeps its current visual language and uses only the relevant mechanics references; it does not require a new Layer A/Layer B direction or `DESIGN.md`.

| Request | Load |
|---|---|
| "Build a company landing page" (no direction given) | `design/README.md` + `design/taste-skill.md` if its marketing approach fits. Apply Phase 0 before adding brand or audit guidance. |
| "Aside-style AI browser / browser agent launch page" | `design/README.md` + `design/aside.md` + `design/taste-skill.md` + `perfection/README.md` |
| "Linear-style landing page" | `design/README.md` + `design/linear.app.md` + `design/taste-skill.md` + `perfection/README.md` |
| "Premium SaaS hero like Stripe" | `design/README.md` + `design/stripe.md` + `design/soft-skill.md` + `perfection/README.md` |
| "Improve this existing dashboard" | `design/README.md` + [anti-slop review](design/anti-slop.md); inspect the current surface first, preserve its identity for polish, and keep audit guidance scoped as above |
| "Redesign this marketing site" | `design/README.md` + [anti-slop review](design/anti-slop.md) first; add `design/taste-skill.md` only if its marketing approach fits |
| "Remove AI slop" / "make this less generic" | [anti-slop review](design/anti-slop.md) + `design/README.md`; choose correction scope from observed issues, not a blanket style ban |
| "Finish the implementation" / "Stop using placeholders" | Apply [the complete-delivery rule](design/README.md#step-7--is-any-requested-work-unfinished); no extra reference |
| "Add micro-interactions" / "animate this" / "make it feel alive" / "polish the interactions" | `design/README.md` + `design/interaction-skill.md`. Keep the existing style and motion stack unless the brief calls for a change. |
| "Add an animated background" / "animate the headline" / "cinematic scroll" / "spotlight or tilt cards" | `design/README.md` + `design/ambience-skill.md`. Add a style reference only when the brief calls for one. |
| "Build this screenshot / Imagen mock / Stitch output exactly" | `design/README.md` + `design/image-to-code-skill.md` + `perfection/README.md` + `/visual-qa` reference-fidelity mode |
| "Audit my site" / "make this page faster" | `perfection/README.md` (+ `perfection/react-perf-tooling.md` if React) |
| "Mockup image of a fintech app" — no code | `design/imagegen-frontend-mobile.md` (+ a Layer B brand if named) |
| "What palette/fonts fit a wellness brand?" | `ui-ux-db/README.md` → search CLI |
| "Where should this go?" / "the layout breaks here" / scroll + containment | `design/layout-skill.md`. Add `design/stylegallery.md` if you need a spatial pattern. |
| "What do shipped apps in this space look like?" / design-direction research | `design/lazyweb.md` (curl-only) + `design/_INDEX.md` shortlist |
| "Set up this React project" | `design/README.md` + `design/react-dev-tooling-skill.md` |
| "Use designpowers", "make the design workflow stronger", "add personas/accessibility/debt/handoff" | `design/README.md` + `designpowers/README.md` (+ `perfection/README.md` for explicit high-craft implementation, performance/audit work, or an existing project audit gate) |
