# AGY visual runtime

Use `../../browser/SKILL.md` for source and connection routing, and [browser setup](../../visual-qa/references/browser-setup.md) for scoped capture and evidence, including native windows and authorized desktop fallback.

For delegated source capture, interaction or browser QA, follow [delegated page work](../../browser/SKILL.md#delegated-page-work) and include the applicable capture matrix and semantic checks in the child brief.

## Image generation

Use an image-generation tool only if it is advertised in this session, with its actual schema; no tool name, CLI alias or provider is assumed. Omit a model unless the user request and tool contract require it. Generate separate calls for variants/sections and inspect the returned images at their actual paths. Source imagegen/Imagen/Stitch labels describe concepts, not callable providers. A supplied reference remains the contract; never replace it with generated imagery. Record unavailable generation as a missing research lane.

## Research and audits

Use the local [UI/UX database](ui-ux-db/README.md), taste/brand corpus and catalog/source URLs. Network catalogs are capability prerequisites; record unavailable endpoints in the Research Log. Fetch through advertised web tools or browser APIs; search saved content through an advertised search tool or the project's available `rg` through `run_command`. Treat upstream curl recipes as endpoint documentation. Follow [native MCP discovery](../../super/references/agy-contract.md#session-scoped-mcp-connections) for configured integrations. A recipe does not authorize minting tokens, adding connections or writing files.

Audits require a production server, real Chrome and an installed Lighthouse Node API/project audit runner; React runtime scans additionally require react-scan/lite and event subscription. No host Lighthouse or Playwright skill is assumed. Inspect existing runner imports/parameters, never auto-install globally, and record missing audits separately from screenshot QA. Preserve the 100/category target without claiming unmeasured scores. New dev tooling belongs to the project and development only; do not install unrelated agent/skill packs.
