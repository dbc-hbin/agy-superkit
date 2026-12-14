# Verification — 2026-12-14

## Scope and source

- New repository: /Users/hanbinnoh/Documents/agy-superkit.
- Plugin implementation commit: 7277416c82e78adabb7e54a55854373e6ebb2893.
- Companion Superagent commit: 34533c9efaa98b6f1cced886fdce00b2ae3d0446,
  on debloat/moonshot-20261213.
- Source: omp-superkit v0.7.1 at
  4d45a1a3323546301fd552462b01ca7379f3366c. The source checkout was left clean.

The package adapts all 55 source skill entries, adds native code-mode, retains
24 principle references, and ships one native rule. Model profiles and the
Moonshot task agent are excluded. Moonshot coordinates managed OMP lanes only.

## Environment

| Component | Observed version |
| --- | --- |
| Native AGY CLI | 1.5.30 |
| Node.js | 24.16.0 |
| Python | 3.15.2 |
| Bun | 1.4.4 |
| Stock OMP used by the companion gate | 19.6.1 |

## Executed checks

| Command or boundary | Result |
| --- | --- |
| node scripts/check.mjs | Passed real native AGY plugin validation, inventory, explicit-entry and package-local link checks |
| Native components | 56 skills, 1 rule, 0 agents, 0 hooks, 0 MCP servers, 0 sidecars |
| npm test | Passed the grouped native-workflow contract test and retained Research checkpoint assertions |
| Code-mode contract | Actual shipped Python script executed nine times with offline native globals |
| Companion: bun --no-env-file run check | Passed TypeScript checking after the eighth command was added |
| Companion: bash scripts/test-omp.sh --installed | 22 host Rust tests, 138 gateway Rust tests and 79 Bun tests passed; 2,841 Bun assertions |
| Companion: git diff --check | Passed before commit |
| Git asset inventory | All 568 implementation files tracked before this verification note; no missing materialized assets |

The final plugin check and test run took 0.989 seconds. The final companion
gate, including all eight command names, took 69.116 seconds and finished at
2026-12-14 20:27:10 KST. Its OMP_TEST_COMMAND pointed to the stock 19.6.1
executable at /tmp/omp-hybrid.ZL1awX/stock-19.6.1/omp.

The workflow test covers parallel and sequential execution, input order,
structured blocked results, invalid/empty/oversized arguments and native
permission failure preventing later sequential work. It does not replace
native provider execution.

The companion checks cover original-owner admission, exact spaces and newlines,
separate source context, inert quoted/unknown commands, unavailable commands,
derived input rejection, early session advertisements, dynamic removal and
resume. The eight supported written entries are /super, /super-plan, /super-run,
/super-graph, /super-research, /superstack, /moonshot and /code-mode.

## Findings resolved

- AGY truncates oversized skill bodies at 24,000 bytes. Frontend and Visual QA
  entries were split into linked references, preserving the required procedures
  and removing native size warnings.
- Native /code-mode admission was initially absent from the companion bridge.
  It now uses the same original-owner and session-advertisement checks as
  /moonshot; no general slash-command passthrough was added.
- Git ignore rules covered 159 required materialized frontend assets. Those
  exact assets are tracked so a clone retains the selected source data.
- The new port introduces no whitespace defects. Six byte-identical upstream
  reference assets retain 91 pre-existing whitespace findings; their supplied
  Markdown formatting and script bodies were not mass-rewritten.

The native validator's exact warning that root AGENTS.md is not a plugin rule
is accepted: that file is contributor guidance, and the actual rule lives in
rules/AGENTS.md. Its missing-logo note is intentional. Other errors and warnings
fail the package gate.

## Boundaries not exercised

No global plugin installation, production restart, remote publication, live AGY
provider turn, real Discord delivery, or paid agent task was performed. Native
plugin validation proves package discovery, not successful skill activation by
a provider. ACP interaction checks use the repository's controlled peer.

Specialist browser, debugger, data-science and memory capabilities remain
conditional on the hosting session and project dependencies. This package does
not implement a universal OMP Eval replacement, new memory-write permissions,
or another session/retry owner.

Re-run the documented checks from the Git checkout. Native installation uses
the AGY command shown in README.md and is separate from these checks.
