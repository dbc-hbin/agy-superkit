# AGY Superkit

[한국어](README.ko.md)

Native Antigravity procedures based on **omp-superkit v0.7.1** with
[selected updates through v0.8.5](UPSTREAM.md). The plugin includes **58 skill
entries** (57 adapted procedures plus `code-mode`) and **24 decision principles**.
With the plugin enabled,
**Superstack and code mode are on by default**. No startup command is needed.

## What is included

| Area | AGY behavior |
| --- | --- |
| Superstack | Selects a procedure and reports only the principles that shaped a choice and what they changed. |
| SUPER, Plan, Run and Graph | Authorized execution, grounded plans, dependency tracking, verified handoffs and resume reconciliation. Native AGY owns goals and planning controls. |
| Research | Source evidence, research checkpoints, claim verification, report generation and the retained report validators. |
| Engineering and review | [Reduce a reproducer](skills/debugging/references/methodology/01-minimize.md), compare failing and passing cases, and [triage existing findings](skills/review-work/references/triage-findings.md) without starting a full review. |
| Selective updates | [Upstream sync](skills/upstream-sync/SKILL.md) compares the imported revision, target and local behavior. A comparison does not authorize edits. |
| Agent evaluation | [Agent evals](skills/agent-evals/SKILL.md) scores first-choice routing and task outcomes separately. Supplied records do not trigger new runs. |
| Frontend, browser, data and visualization | Retained procedures and selected assets; use the actual host capabilities and installed project tools. |
| Decision policy | Pre-edit review, recurrence prevention, consumer-risk review and explicit user step ordering are always available through native rules. |
| Code mode | Native `run_workflow` with `call_tool`, plus native agent orchestration when reasoning work should be delegated. |
| Moonshot | Coordinates a managed **OMP lane**. No AGY Moonshot worker is included. |

The source inventory and its host-specific adaptations are recorded in
[UPSTREAM.md](UPSTREAM.md). Retaining all skill entries does not imply identical
OMP runtime behavior; the differences below are part of the compatibility contract.

## Code mode is the default

When the plugin is enabled, [rules/AGENTS.md](rules/AGENTS.md) routes eligible
tool operations through **`run_workflow → call_tool`**, including a single
read, search, edit or command. A workflow can search, select authorized
matches, read independent ranges in parallel and log bounded evidence instead
of entire files. Check the full edit set before writing in order. Reconcile
partial changes on failure. The plugin does not promise atomic writes or rollback.

Use the tools and schemas advertised in this session: CLI, ACP and remote
capabilities can differ. Simple calls need only the rule and AGY's built-in
instructions. For larger tasks, load the relevant [pattern](skills/code-mode/references/patterns.md).
The read workflow can limit parallel reads with `concurrency` or use
`trajectory` to inspect prior tool output without rerunning the command.
Its byte budget limits the log, not execution.

For independent reasoning, the [code-mode guide](skills/code-mode/SKILL.md#delegate-only-reasoning-work)
offers a read-only batch with native token, agent and time limits
[documented in CLI 1.6.1](https://github.com/google-antigravity/antigravity-cli/blob/2ed63548a25f7dccbb18892f7d706f0979e116de/CHANGELOG.md#L327).
Resolve required inputs before dispatch; blocked workers return gaps to the parent.

To measure routing, bytes, verified outcomes and optional native token and
budget data, follow the [offline measurement guide](skills/code-mode/references/measurement.md).
Run `node skills/code-mode/scripts/measure.mjs evidence.jsonl` from the plugin
root with your own counts. The command does not read session history.

`/code-mode` is an optional explicit entry. A normal request such as “compare
these two modules and show the cancellation defects” already uses the default
routing. No review wrapper, Python SDK, copied tool registry, custom evaluator
or workflow daemon is shipped.

Direct calls remain available for workflow setup/control, host-required
interaction and tools the bridge does not expose. A material capability gap is
reported. A denied or cancelled operation cannot be retried through another
surface. Delegation uses the current native model selection.

This is an **always-on instruction policy**, not a hard tool-filtering gate.
[Native plugin rules](https://antigravity.google/docs/build-plugins/) are the
owner of that policy. The package does not hide native tools or rewrite calls
with a hook. Provider adherence and live workflow execution require a live
session; package validation alone does not establish them.

## How a turn starts and finishes

The [always-on rule](rules/AGENTS.md) owns [turn entry](skills/super/references/agy-contract.md#turn-entry).
The [PreInvocation hook](hooks.json) uses Node.js on PATH. On invocation zero it
recognizes explicit English and Korean requests such as “use Superstack for this
comparison” or “don't use Superstack”. It points to the packaged skill or notes
the opt-out. The user's instruction determines how long it applies, not the hint.
The hook does not replay commands or copy the task.

Ordinary turns, native slash commands, identified children and later invocations
get no generic reminder. [AGY retains injected messages](https://antigravity.google/docs/hooks/),
so previous hints never select a method. The hook reads no history and keeps no
state. Repeating an explicit request can produce another hint. Other phrasing
and disabled hooks still use the rule.

The [Superstack selector](skills/superstack/SKILL.md#decision-principles) lists
when to read each principle, even inside another workflow. The playbooks and
catalog are for lookup only. Reuse current procedures across turns. Reading a
procedure does not invoke a slash command or start a task.

- Copying, extracting, calculating or formatting supplied data alone needs no
  procedure lookup. Explicit skill requests, judgment and checks still do.
- `/superstack off` skips Superstack for this conversation. `/superstack` restores
  it. Neither changes code mode. New conversations start with both on.
- “Skip Superstack for this comparison” affects only that request. “Skip Superstack
  for this conversation” works like `/superstack off`. Asking about Superstack
  does not change the setting.
- After compaction, the defaults apply with any overrides still in context.
  Worker prompts carry the effective setting and native code-mode instructions.
  No switch is stored outside the conversation.

Before delivery, the agent checks outstanding work and evidence. No Stop hook
forces another turn.

## Moonshot through OMP

An explicit Moonshot request or an explicit ambitious engineering mode selects
[Moonshot](skills/moonshot/SKILL.md): an order-of-magnitude speedup, radical
behavior-preserving reduction, historical bugs converted to properties, or
proving/falsifying invariants. A selected workflow or opt-out takes precedence.
Ordinary reviews and refactors do not trigger it.

Superagent HEAD discovers its existing management tools, selects an authorized
OMP lane/model or preset, and sends the original task and acceptance bar.
Starting a lane already queues the task; the coordinator does not send it twice.
Progress and proof return through the existing gateway.

Standalone AGY and unprivileged children cannot perform Moonshot without that
managed OMP capability. Code mode does not grant HEAD authority, start a hidden
OMP process or replace the lane with an AGY child.

## Host differences

| OMP feature | AGY mapping or limit |
| --- | --- |
| Provider/model prompt profiles, payload adapters and model-specific code-mode chains | Excluded. AGY owns models and provider requests. |
| Eval tool projection and custom MCP discovery | Replaced by the native workflow bridge and native MCP discovery; only currently advertised tools are callable. |
| Decision-guidance context hooks | A stateless hook handles explicit method selections and opt-outs. Rules and skills guide other decisions without rewriting provider requests. |
| Branch-local Superstack toggle, filtered catalog and inherited child admission | No equivalent branch-state gate is implemented. Current authorized conversation selection and explicit worker briefs carry the procedure. |
| Automatic SUPER goal creation and Plan mode transition | Skill expansion alone does not create a goal or enter native plan mode. Use the host's exposed controls. |
| Stop/resume continuation commands and recovery hooks | No custom continuation engine. Native goals/cancellation own execution; Research/Graph artifacts retain evidence. One-for-one recovery parity is not claimed. |
| Daily upstream release notification | No package-owned updater or scheduled notification. Use native plugin management. |
| Resident kernels, archives, browser/debugger tools and memory access | Conditional on the current host and project. No bundled replacement service or additional access is created. |
| `moonshot-task` agent | Intentionally excluded; Moonshot implementation runs in a managed OMP lane. |

## Validate and install

Package checks need Node.js, Git and the native AGY CLI. AGY manages the Python
interpreter for native workflows; follow its startup or interpreter-override
guidance if needed. Specialist procedures use the dependencies of their project;
the plugin does not install them. No npm packages are required.

~~~sh
npm run check
npm test
~~~

The check runs the actual AGY plugin validator, verifies all skill/principle
entries, and follows package-local Markdown links from entries, rules and
READMEs. Set `AGY_SUPERKIT_CLI` if the intended CLI is not `agy` on PATH.
The validator's exact warning about root `AGENTS.md` is accepted because it is
contributor guidance; the runtime rule is `rules/AGENTS.md`.

Installation is a separate native operation:

~~~sh
agy plugin install /absolute/path/to/agy-superkit
~~~

See [VERIFICATION.md](VERIFICATION.md) for executed checks and their limits.
The package contains **1 PreInvocation hook, 0 agents, 0 MCP servers and 0 sidecars**.
Long Frontend and Visual QA entries retain their procedures in linked references
to stay within AGY's native entry-size limit.

## Superagent integration and source

The existing companion bridge forwards these original-owner leading commands
when the native AGY session advertises them:
`/super`, `/super-plan`, `/super-run`, `/super-graph`,
`/super-research`, `/superstack`, `/moonshot` and `/code-mode`.
Quoted/derived commands do not activate skills. This package change does not
add Discord application commands or a separate `/run-workflow` gateway entry;
default code-mode routing operates inside the AGY session.

Superagent owns source identity, managed HEAD/lane coordination, receipts and
scoped memory access. AGY owns sessions, approvals, cancellation and native
workers. Source pins, preserved MIT notices and deliberate exclusions are in
[UPSTREAM.md](UPSTREAM.md) and the skill-local attribution files.
