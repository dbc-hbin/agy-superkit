# Source provenance

Adapted from [omp-superkit v0.7.1](https://github.com/dbc-hbin/omp-superkit/tree/4d45a1a3323546301fd552462b01ca7379f3366c),
commit `4d45a1a3323546301fd552462b01ca7379f3366c` (inspected 2026-12-14).
The initial portable selection was all 55 skill directories, 549 materialized
files, and the root MIT license. Skill-local attribution and licenses remain.
Generated frontend references were copied as materialized selected assets, not
full upstream repositories. Their adjacent source notices remain authoritative.

## Selective imports through v0.9.0

Compared `b927a69` with [OMP Superkit v0.9.0](https://github.com/dbc-hbin/omp-superkit/tree/2888a4bd475a612a96f4800373fffb9ccedea680).

- The [UI/UX database](skills/frontend/references/ui-ux-db/README.md) takes
  `data/products.csv` and the search changes in `scripts/core.py` from
  [UI/UX Pro Max `c5bf3c9`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/c5bf3c9af7498dd38ffc0cf74b3c244208d42ea6/src/ui-ux-pro-max).
  Keep AGY's theme aliases, `filtered-out` diagnostic and bytecode guards.
  AGY also normalizes separators in pharmacy and health care queries.
- `85f18e7` and `37123e8`: [Research](skills/super-research/SKILL.md) shares
  one atomic JSON writer for outcome manifests, receipts and extracts.
  Only Windows file replacement retries temporary locks. AGY reports failed
  temporary file cleanup even when the requested outcome already exists.
- `c6aeaa5` and `d4ed10d`: [SUPER](skills/super/SKILL.md) checks the intended
  goal on explicit resume and avoids unnecessary interruptions. The
  [AGY contract](skills/super/references/agy-contract.md#continuation-and-evidence)
  distinguishes new evidence from repeated results and limits recovery.
  AGY owns the actual transitions. No OMP commands or session hooks are added.
- `ddf0129`: [Agent evals](skills/agent-evals/SKILL.md) groups first failures,
  and [architecture discovery](skills/design-code-architecture/SKILL.md)
  starts with frequent changes when the user names no target.
- `af835cf`: [Moonshot](skills/moonshot/SKILL.md) passes search limits and
  comparison criteria to a managed OMP lane. OMP owns the experiments.
- `789c2ea`: [Programming](skills/programming/SKILL.md) reduces Python AST
  walks, Rust shell substitutions and duplicate Rust test reads.
  [Visual QA](skills/visual-qa/SKILL.md) analyzes terminal frames in one pass.

AGY retains native command routing, code mode and goal control. OMP's updater,
provider history projection, model prompts and agent definitions stay upstream.

## Selective imports after v0.8.5

Compared v0.8.5 with [OMP Superkit main at `b927a69`](https://github.com/dbc-hbin/omp-superkit/tree/b927a69596883724a4f55ec1bc07b72112a201cc).
The last tagged release in that range is v0.8.10.

- `0cf8f40`: [SUPER](skills/super/SKILL.md), Plan, Run, Graph and Research
  use AGY for execution. The lead saves read-only workers' handoffs.
  Checkpoints record the inputs and evidence needed to reuse verified work.
  Report inspection uses advertised browser and file tools, not OMP Eval.
- `ed49ad3`: the [TypeScript checker](skills/programming/scripts/typescript/check-no-excuse-rules.ts)
  and its [catch analysis](skills/programming/scripts/typescript/catch-handling.ts)
  resolve symbols to distinguish aliases from unrelated or shadowed names.
- `b927a69` pins [UI/UX Pro Max `5d580c3`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/5d580c32798bb449a667760551e4aeec8c257093/src/ui-ux-pro-max).
  The [UI/UX database](skills/frontend/references/ui-ux-db/README.md) takes
  `data/stacks/{react,threejs}.csv` and `scripts/{design_system,search}.py`
  from that revision. The scripts retain the bytecode guards and theme aliases.

The Open Design changes affect CI, documentation and tests outside the bundled
assets. OMP model presets, request caching, tool projection and host tests stay
upstream. AGY supplies the live tool catalog and result contracts.

## Selective imports through v0.8.5

The target for these changes is [OMP Superkit v0.8.5](https://github.com/dbc-hbin/omp-superkit/tree/4714fd1f8154438e63713085e82366f3ea7ad153).
This is not a replacement of the original import or a runtime sync.

- `117db85`, `b525ea0`, `880a143`: review triage, paired controls and outcome-based routing.
  [Review attribution](skills/superstack/ATTRIBUTION.md#review-triage) covers the source criteria.
- `683da62`, `77527f1`, `c0dc143`, `4b71748`: past-failure evaluations,
  [upstream sync](skills/upstream-sync/SKILL.md), the [line reducer](skills/debugging/references/methodology/01-minimize.md)
  and [agent evals](skills/agent-evals/SKILL.md). AGY uses authorized observations,
  not the OMP event collector or tuning runtime.
- `518d8bc`, `f8d0880`: Go marker checks, on-demand programming and UI guidance,
  and a completion check against native results. No session interceptors were imported.
- `77527f1` retired the local Aside reference. The [Taste Skill 2.6 reference](skills/frontend/references/design/taste-skill.md)
  keeps companion links pinned to [bada7b7](https://github.com/Leonxlnx/taste-skill/tree/bada7b70eb0c0f0d59ebfeac5c3022d54646b0eb).
  For `63278e1`, `scripts/core.py` and `data/stacks/{nuxt-ui,swiftui}.csv`
  in the UI/UX database come from [UI/UX Pro Max `435d25c`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/435d25c34b0667df8b62fd31f18866adf9fd948a/src/ui-ux-pro-max).
  Preserve AGY's theme alias handling in `core.py` and `design_system.py`
  and the `filtered-out` diagnostic for an RTL filter that removes every match.

## Earlier imports and host boundaries

The [UI/UX database](skills/frontend/references/ui-ux-db/README.md) includes
the Three.js documentation links from [OMP Superkit `b6fc3c8`](https://github.com/dbc-hbin/omp-superkit/commit/b6fc3c8f096b687e4868a04c136fd9e38e2d6bde)
and the search, design system and preview fixes from [OMP Superkit `fbc8293c`](https://github.com/dbc-hbin/omp-superkit/commit/fbc8293c0cd56be6329aac4f8d89b23e6a3dea76).
The four files were imported from [UI/UX Pro Max `221ca2ca`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill/tree/221ca2ca90b6df76718e14ba60e00266eefb4fd1/src/ui-ux-pro-max)
with OMP's Python bytecode guards. See the local adaptations above.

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
