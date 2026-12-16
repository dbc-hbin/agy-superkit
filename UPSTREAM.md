# Source provenance

Adapted from [omp-superkit v0.7.1](https://github.com/dbc-hbin/omp-superkit/tree/4d45a1a3323546301fd552462b01ca7379f3366c),
commit `4d45a1a3323546301fd552462b01ca7379f3366c` (inspected 2026-12-14).
The initial portable selection was all 55 skill directories, 549 materialized
files, and the root MIT license. Skill-local attribution and licenses remain.
Generated frontend references were copied as materialized selected assets, not
full upstream repositories. Their adjacent source notices remain authoritative.

The [UI/UX database](skills/frontend/references/ui-ux-db/README.md) includes
the Three.js documentation links from [OMP Superkit `b6fc3c8`](https://github.com/dbc-hbin/omp-superkit/commit/b6fc3c8f096b687e4868a04c136fd9e38e2d6bde)
and the search, design system and preview fixes from [OMP Superkit `fbc8293c`](https://github.com/dbc-hbin/omp-superkit/commit/fbc8293c0cd56be6329aac4f8d89b23e6a3dea76).
All four files match [UI/UX Pro Max `221ca2ca`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/221ca2ca90b6df76718e14ba60e00266eefb4fd1/src/ui-ux-pro-max)
apart from OMP's Python bytecode guards.

Excluded: OMP index.ts, src runtime/request adapters, model-specific prompt
subtree, prompt-template duplicates, agents/moonshot-task.md, upstream installers
and the OMP compatibility-test matrix. No OMP dependency is installed by this
package. The AGY port changes active host instructions while preserving historical
source links and notices; those links do not install or activate upstream code.

The Moonshot procedure is adapted as an OMP lane delegation contract. This
package supplies no Moonshot agent, no model override and no standalone AGY
Moonshot execution path. Native code mode is an always-on rule over AGY's
run_workflow/call_tool bridge, with a small explicit guide. It ships no runner
or evaluator. The native rule owns [turn entry](skills/super/references/agy-contract.md#turn-entry).
The [stateless AGY hook](hooks.json) hints at selections and opt-outs without setting their duration.
The routing policy, closing report, 24 principles and 17 specialty guides follow
[OMP Superkit v0.7.3](https://github.com/dbc-hbin/omp-superkit/tree/091d38c2b50ea51daa80acdf8f053bf5eef247f8),
specifically [the prompt reduction](https://github.com/dbc-hbin/omp-superkit/commit/07ba95456903ec6338320c4b3d8128ad830898d5).
AGY reads the policy from the packaged skill rather than injecting an OMP
request prefix. The optional index retains the validated decision criteria.
OMP branch admission, continuation controls and release notifications are not
reimplemented. See the README compatibility table for those host differences.

The [Korean prose](skills/unslop/SKILL.md#korean-prose) and
[Korean technical terms](skills/technical-writing/SKILL.md#korean-technical-terms)
sections come from [OMP Superkit commit `44fd46c`](https://github.com/dbc-hbin/omp-superkit/commit/44fd46cbf4641d1eb17e7cbd7dcd6f243f2492c0).
The [Superstack attribution](skills/superstack/ATTRIBUTION.md) credits the original Korean editing guide.

The native read workflow, change-set preflight and offline measurement procedure
draw on the [agy-ptc routing examples](https://github.com/Aliothmoon/agy-ptc/blob/0ad267ee9d624e9eee9d328fc4de70eca96429cf/plugin/rules/AGENTS.md)
and [MCPlex v0.9.5](https://github.com/Aliothmoon/mcplex/tree/v0.9.5) output
and edit behavior. They use AGY's existing bridge. No upstream runtime, source
code, state store or MCP limits are bundled.
