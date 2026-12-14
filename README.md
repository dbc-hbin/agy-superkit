# AGY Superkit

Native Antigravity skills adapted from omp-superkit. The package contains
**56 explicit skills** (55 adapted procedures plus code-mode), **24 principle
references**, and one native rule file. It has no model-prompt profiles, custom
agent definitions, MCP server, evaluator, hook process or continuation scheduler.

## Moonshot delegates to OMP

Moonshot is a HEAD coordination skill. It uses Superagent's existing scoped
management tools to start or message a managed **OMP lane**, retain the original
target and source identity, inspect progress when necessary, and report evidence.
It never executes Moonshot on AGY or replaces the lane with a native AGY child.
The package contains no moonshot-task agent.

The coordinator uses native-discovered lane_models, lane_start, lane_inspect and
lane_message tools. A new start already queues the task; it is not followed by
a duplicate message. Native Moonshot instructions travel in the OMP brief, not
an unsupported workflow enum. Native model/preset choices come from the actual
OMP catalog. Missing management access is an explicit unavailable result.

## Native code mode

The code-mode skill uses AGY's direct tools, lazy MCP discovery and Dynamic
Workflows. Its reusable Python review workflow supports parallel or sequential
read-only reviews, structured per-target results, and visible native failures.
AGY owns execution, approvals, cancellation and model inheritance.

Invoke /code-mode in AGY to select the appropriate native path. For a reusable
batch, /run-workflow can run the resolved review.py file with task, items and
optional mode arguments. The script requires AGY's native workflow environment;
ordinary Python is not its launcher. It is not an OMP named-tool Eval clone or
the separate Python SDK. There is no additional tool registry or agent runtime.

## Layout

| Location | Purpose |
| --- | --- |
| plugin.json | Native AGY manifest |
| skills/ | 56 explicit entrypoints and their relative support assets |
| rules/AGENTS.md | Stable scope, native ownership and OMP delegation guidance |
| scripts/check.mjs | Native plugin validation, inventory and entry-link checks |
| tests/code-mode.test.mjs | Actual Python workflow execution with offline native globals |
| UPSTREAM.md and skill-local notices | Source pin, exclusions and attribution |

Stable rules and native goal lifecycle replace the relevant OMP hook behavior.
Adding a static injection or Stop retry hook would duplicate those owners.
Native branch-scoped catalog parity is not claimed. Long Frontend and Visual QA
procedures are split into linked references so AGY's 24 KB entry-body limit
does not silently discard their later instructions.

## Validation and installation

Requires a native AGY CLI on PATH and Node.js. Git and Python 3 are needed for
the offline checkpoint and workflow tests. Run these checks from the Git
checkout. No npm dependency installation is required.

~~~sh
node scripts/check.mjs
npm test
~~~

See [VERIFICATION.md](VERIFICATION.md) for executed results and their limits.

If AGY is not on PATH, set AGY_SUPERKIT_CLI to the intended executable for check.
The package gate uses the real native validator and rejects all errors and
warnings except its exact documented warning that root AGENTS.md is contributor
guidance, not a plugin rule. The active rule is rules/AGENTS.md.

After reviewing the package, installation uses AGY's native command:

~~~sh
agy plugin install /absolute/path/to/agy-superkit
~~~

That command changes the user's plugin installation. Validation and tests do
not install, enable or modify a live profile.

Some specialist scripts have task-specific prerequisites: Bun/WebView or a
browser for frontend rendering, Python/uv plus the declared data libraries for
data science, or a project's Go/Rust/TypeScript tooling. The plugin does not
silently install them. Selected frontend reference data and notices are bundled;
upstream repositories are not fetched during normal installation.

## Superagent integration

The companion Superagent bridge forwards eight original-owner leading slash
entries when the current AGY native session advertises them:

/super, /super-plan, /super-run, /super-graph, /super-research,
/superstack, /moonshot and /code-mode.

The command and unchanged arguments occupy the first ACP text block. Source,
route and other context remain separate. Quoted commands and derived reports
cannot activate native skills, and commands do not steer an already-running
turn. This bridge is for original written commands; it does not add Discord
application-command menu registrations.

Native plugin discovery is not proof of a successful provider turn. This package
has offline workflow checks and native validation; live provider execution and
production deployment are separate operations. Standalone AGY can use the
general skills, but Moonshot requires Superagent HEAD's managed OMP capability.

## Ownership and exclusions

AGY owns sessions, models, permissions, direct tools and ordinary native workers.
Superagent owns authenticated messaging, managed HEAD/lane identity, receipts
and scoped Mnemopi access. Research and Graph retain their requested artifacts
and validators, not a second execution journal.

Root AGENTS.md is contributor guidance. See UPSTREAM.md for the exact source pin
and preserved notices. Model profiles, OMP internal adapters and agent registry
patches, legacy prompt duplicates, and the original Moonshot worker are excluded.
