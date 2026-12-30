# Verification

## Turn guidance after v0.1.0

The current package includes one native [PreInvocation hook](hooks.json).
Run `npm run check` for the native inventory, configured command, decision table
and linked procedures. The visible table needs one named link and nonempty
criterion per principle. Fenced examples do not count. To inspect the hook
offline from the plugin root:

~~~sh
printf '%s' '{"hookEventName":"PreInvocation","invocationNum":0,"lastUserInput":"Use Superstack for this comparison"}' | node scripts/turn-entry.mjs
~~~

Expect one `injectSteps` system message referencing Superstack's `SKILL.md`.
Compare `Skip Superstack for this comparison` with `Skip Superstack for this
conversation`. Both hints should defer to the user's scope and duration rather
than impose a one-request limit. Try `Compare these` for `{}`.
Change the number to 1 for the empty response `{}`. This exercises the command,
not AGY delivery, compaction, a live child or provider compliance. The following
sections describe previous revisions, not the current hook count.

## Native code mode

The [guide](skills/code-mode/SKILL.md) now uses a native read-only workflow
and links to [task patterns](skills/code-mode/references/patterns.md) and
[offline measurement](skills/code-mode/references/measurement.md). Both
[evidence collection](skills/code-mode/scripts/read-evidence.py) and
[budgeted reasoning](skills/code-mode/scripts/budgeted-batch.py) are native
`ScriptPath` bodies with top-level await, not standalone CLIs.

Run `npm run check` for native discovery, packaging and reference checks.
Run both measurement examples and compare the totals with the worked values.
For an authorized live check, compare a small known read,
a paths-only search with duplicate results and a multi-file edit with one
ambiguous target. Verify the actual route, selected IDs, byte budget and
absence of writes on failed preflight. Inspect terminal results, not just
workflow submission. Check that a concurrency limit of two yields three
windows for five reads. Inspect a prior failure via `history` without launching
another command. For budgeted reasoning, verify the labeled evidence and
usage log, then confirm an exceeded limit stops the batch without retry.
No live session is required for the offline commands.

The following report records the earlier 2026-12-14 baseline at `2bec0f6`.
Its inventory, line counts and observed checks apply to that revision only.

## Scope and source

Reviewed and updated the AGY plugin in
`/Users/hanbinnoh/Documents/agy-superkit`, starting from
`e5c4352`. Compared the entire skill inventory and portable runtime policies
against omp-superkit v0.7.1 at
`4d45a1a3323546301fd552462b01ca7379f3366c`. The OMP checkout remained clean.

The earlier companion Superagent integration evidence remains in the starting
revision's report. The companion was not changed or retested in this pass.

## Inventory

| Item | Result |
| --- | --- |
| Upstream skill entries | All 55 retained |
| Native skill entries | 56, including the small code-mode guide |
| Decision principle references | All 24 retained |
| Upstream files under skills/ | 549 |
| Current files under skills/ | 557 |
| Omitted upstream skill asset | Only super/references/omp-contract.md, replaced by agy-contract.md |
| Plugin components | 56 skills, 1 rule, 0 agents, 0 hooks, 0 MCP servers, 0 sidecars |

The nine added skill assets are the code-mode guide, the AGY contract, the OMP
lane contract, two Frontend split references and four Visual QA split
references. No original skill directory or required supporting asset was lost.

## Native code-mode evidence

Observed tools: AGY CLI **1.5.30**, Node.js **24.16.0** and Python **3.15.2**.

The installed `/Users/hanbinnoh/.local/bin/agy` embeds
`assets/shared/skills/run-workflow/SKILL.md`. Its tool-calling section documents
`call_tool(name, **args)`, an awaited string result, `ToolError`, and explicit
logging of results. The native tool description supplies the eligible tools;
the bridge is conditional on the current session's capability.

The same instructions establish exactly one of `Script`/`ScriptPath`,
`Description`, `Args`, optional `Cwd`, and `WaitMsBeforeAsync` up to 10000,
along with `parallel(items, fn)`, `pipeline` and native agents. They also
document ephemeral branch/share workspaces. Static review checked the guide's
single-call and batch examples against these native signatures.

[Plugin rules](https://antigravity.google/docs/build-plugins/) and
[rule activation](https://antigravity.google/docs/rules/) establish automatic
loading of rules/AGENTS.md. [Current workflow documentation](https://antigravity.google/docs/dynamic-workflows/)
describes AGY-managed Python and native approval behavior. The package leaves
interpreter startup and approvals to AGY instead of copying stale restrictions
from the embedded skill.

These observations confirm native implementation support and instruction
compatibility, not an executed provider workflow or universal session availability.

## Corrections made

- Native code mode is the default for every eligible operation, including one
  tool call. Direct exceptions cover setup/control, required interaction and
  unavailable bridge tools; denial/cancellation cannot trigger a fallback.
- Removed the 51-line review wrapper and its 99-line fake-global test. The
  code-mode guide is 62 lines, down from 111. No replacement runtime was added.
- Restored conditional pre-edit, recurrence and consumer-risk routes, explicit
  user ordering, semantic Moonshot selection and selected Superstack continuity.
- Preserved managed OMP Moonshot ownership and current model inheritance.
- Required patches/evidence to survive native ephemeral workspace cleanup before
  a worker finishes; a temporary path alone is insufficient.
- Fixed two attribution links to intentionally excluded OMP files and stale
  code-mode references. The link checker now follows referenced Markdown.
- Updated the English README and added the matching Korean README, including
  explicit host differences and the distinction between policy and enforcement.

## Executed checks

| Check | Observed result |
| --- | --- |
| npm run check | PASS: actual native AGY validator, skill/principle inventory, explicit-entry metadata and local links through 221 referenced Markdown files |
| npm test | PASS: retained Research checkpoint assertions |
| git diff --check | PASS |
| Upstream inventory comparison | PASS: 55 source skill entries and 24 principles present; sole replaced contract explained above |
| Link regression negative control | PASS: current checker rejects the old package's two broken attribution links |
| Independent source/API review | Completed: skill assets, runtime policy and native workflow contracts reviewed; final native workspace finding corrected |
| English/Korean documentation review | Completed: equivalent scope, routing, exclusions and verification limits |

For the link negative control, the starting Git revision was exported into a
temporary directory and checked with the current checker and Korean README.
The checker returned a nonzero result naming only the removed omp-contract.md
and moonshot-task.md targets. The temporary directory was removed. The current
package passed the same check.

The native validator's exact warning that root AGENTS.md is contributor
guidance is accepted; the active rule is rules/AGENTS.md. Other warnings and
errors fail the package check. The optional missing-logo note is informational.

## Limits

The code-mode default is an always-on instruction policy. It does not hide
direct tools or enforce a tool-level gate. No live AGY provider/workflow run,
global plugin installation, production restart, Discord delivery or remote
publication was performed.

OMP branch admission, automatic goal/mode transitions, continuation recovery
and update notifications are not claimed as equivalent. The README maps each
difference explicitly. Specialist runtime integrations remain conditional on
the real host and project; native validation cannot prove those live integrations.
