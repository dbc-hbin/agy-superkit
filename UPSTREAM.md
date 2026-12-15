# Source provenance

Adapted from [omp-superkit v0.7.1](https://github.com/dbc-hbin/omp-superkit/tree/4d45a1a3323546301fd552462b01ca7379f3366c),
commit `4d45a1a3323546301fd552462b01ca7379f3366c` (inspected 2026-12-14).
The initial portable selection was all 55 skill directories, 549 materialized
files, and the root MIT license. Skill-local attribution and licenses remain.
Generated frontend references were copied as materialized selected assets, not
full upstream repositories. Their adjacent source notices remain authoritative.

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
The closing report follows [OMP Superkit at 17c233a](https://github.com/dbc-hbin/omp-superkit/blob/17c233a79a02c7562216832f050af2e42c82edb0/skills/superstack/SKILL.md#L18).
OMP branch admission, continuation controls and release notifications are not
reimplemented. See the README compatibility table for those host differences.

The native read workflow, change-set preflight and offline measurement procedure
draw on the [agy-ptc routing examples](https://github.com/Aliothmoon/agy-ptc/blob/0ad267ee9d624e9eee9d328fc4de70eca96429cf/plugin/rules/AGENTS.md)
and [MCPlex v0.9.5](https://github.com/Aliothmoon/mcplex/tree/v0.9.5) output
and edit behavior. They use AGY's existing bridge. No upstream runtime, source
code, state store or MCP limits are bundled.
