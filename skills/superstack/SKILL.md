---
name: superstack
description: "Default AGY Superkit procedure: choose the smallest applicable workflow and principles. Use /superstack off to opt out or /superstack to restore it."
disable-model-invocation: true
---

# Superstack

The [plugin rule](../../rules/AGENTS.md#turn-entry-and-handoff) applies this procedure by default.
Resolve [turn entry](../super/references/agy-contract.md#turn-entry) first. For a bare
`/superstack off` or `/superstack`, acknowledge the change and stop. When opted out,
skip the routing and closing report below. Native code mode still applies.

## Route the request

1. Identify the goal, target and constraints. Preserve the chosen workflow and order. Explanation, diagnosis, comparison and review authorize no product edits; scoped prototypes, reproductions and evaluations may create disposable evidence. Mode-only, status and continuation messages are not new tasks.
2. Choose the narrowest workflow from native skill descriptions or the table below. Read its full current procedure before use. Native expansion or a full body already delivered counts; reuse it for an unchanged decision. Add skills only for a distinct contract.
3. Read packaged files through [native code mode](../code-mode/SKILL.md) when supported. Resolve links relative to their containing file, dropping heading fragments. References are not commands: do not replay slash commands or substitute a same-name package for an unavailable source.
4. Before the first substantive choice, consult the [decision-principle table](references/pstack-catalog.md#decision-principles). Match the decision you must make, not words in the request. Read only matching references in full before deciding or delegating; no match is fine. Reuse a full body for an unchanged decision. Revisit the table when the task moves to a different decision or new evidence changes the choice. Follow the host's pre-edit route. If a needed reference is unavailable, report the limit.
5. Give useful independent assignments to native AGY subagents or Dynamic Workflows using the [worker brief](../super/references/agy-contract.md#subagent-depth). Keep Moonshot on a managed OMP lane. Verify terminal results and distinguish worker evidence from your own.
6. Lead with the requested outcome, checks and limits. Distinguish observation from inference. Apply [Unslop](../unslop/SKILL.md) to prose and [Technical writing](../technical-writing/SKILL.md) to docs, PRs and commits. If a principle or skill you read in full changed or confirmed a substantive choice this turn, you must report it in the closing section. Name each one and state what you chose because of it, with evidence or a remaining limit. A list of checks alone is not enough. Include earlier reads you applied again this turn, not unused reads or a worker's reads. Preserve requested schemas and closing sections. Omit this report only if no such choice was made or the exact output format precludes it.

## Pick the playbook

| Requested result | Procedure |
|---|---|
| **Explain behavior, rationale or a concept** | [How code works](../explain-how-code-works/SKILL.md), [Design rationale](../explain-design-rationale/SKILL.md), or [Teach system concepts](../teach-system-concepts/SKILL.md). Trace the real path and return a cited explanation. Ordinary research does not activate SUPER Research. |
| **Live diagnosis or an existing trace** | [Debugging](../debugging/SKILL.md) for runtime observation; [Trace forensics](../trace-forensics/SKILL.md) for a supplied capture. Diagnosis ends with the mechanism and evidence unless a fix is requested. |
| **Bug fix** | [Debugging](../debugging/SKILL.md) for causal evidence and [Test-first bug fix](../test-first-bug-fix/SKILL.md) when a cheap focused regression is suitable. Verify the original case and its nearest valid counterpart; use [Programming](../programming/SKILL.md) for the language and test contract. |
| **Feature, architecture or recurring mistake** | [Programming](../programming/SKILL.md) owns implementation. Use [Design code architecture](../design-code-architecture/SKILL.md) for competing boundaries, types or state owners, and [Prevent recurring mistakes](../prevent-recurring-mistakes/SKILL.md) for recurrence prevention. A design-only request ends with a recommendation. |
| **Refactor, debloat or code comments** | [Refactor](../refactor/SKILL.md) for scoped behavior-preserving reshaping; [Remove redundant code comments](../remove-redundant-code-comments/SKILL.md) for comment-focused cleanup and the in-scope code clarity problems it exposes. Use [Assess change impact](../assess-change-impact/SKILL.md) for compatibility risks or [Cross-review code changes](../cross-review-code-changes/SKILL.md) to challenge claims. |
| **Measure a benchmark or audit a number** | The [benchmark checklist](../debugging/references/methodology/benchmark-checklist.md) owns measurement quality. [Eval integrity](../eval-integrity/SKILL.md) audits an existing claim. Measurement alone does not authorize optimization. |
| **Diagnose or fix one performance issue** | [Perf issue](../perf-issue/SKILL.md): baseline trace, source-backed bottleneck, scoped change when requested, and comparable post-fix proof. |
| **Explicit Moonshot engineering** | [Moonshot](../moonshot/SKILL.md) preserves the original target and delegates to an authorized managed OMP lane; AGY coordinates evidence instead of standalone Moonshot execution. |
| **Iterate toward one measured target** | [Hillclimb](../hillclimb/SKILL.md): freeze the harness, log each attempt, measure, then keep or revert until its stop condition. |
| **Prototype, compare alternatives or run a blinded eval** | [Compare approaches](../compare-approaches/SKILL.md). Fix the common input and decision rule first. The result is evidence and a recommendation; a prototype remains disposable. |
| **Synthesize independent candidates** | [Arena](../arena/SKILL.md), also used by architecture and wide impact reviews when their procedures require it. Preserve the requested design, report or implementation deliverable. |
| **One report from a parallel batch** | [Parallel work batch](../run-parallel-work-batch/SKILL.md) owns the fan-out, partitions or races, and consolidated evidence. |
| **Rendered UI or visual parity** | [Frontend](../frontend/SKILL.md) and [Visual QA](../visual-qa/SKILL.md) on the real surface. For parity, freeze reference states, inputs and widths first and compare equivalent renders and interactions. Use [Browser](../browser/SKILL.md) for pages and an advertised native desktop capability for desktop apps. Terminal interfaces use their terminal control route. |
| **A page that calls a bot routine** | [Build a bot webhook UI](../build-bot-webhook-ui/SKILL.md) owns the payload, delivery and consent boundary. |
| **Data, chart or formal model** | [Data scientist](../data-scientist/SKILL.md), [Visualize](../visualize/SKILL.md), or [Check and diagram formal models](../check-and-diagram-formal-models/SKILL.md). The shared [formal-check technique](references/formal-check.md) binds a property to real code; a diagram alone is not proof. |
| **One-off verification or completed-work gate** | Exercise the actual consumer for a one-off check; use [Review work](../review-work/SKILL.md) for an explicit completion gate. Neither creates a reusable skill. |
| **Author or maintain a skill** | [Skill authoring](../skill-authoring/SKILL.md), or [Create a personal workflow skill](../create-personal-workflow-skill/SKILL.md) for a personal mode. Reusable live and formal verification have distinct [creation and maintenance procedures](references/pstack-catalog.md#verification). Verify discovery separately from drafting. |
| **Writing, explanation or current status** | Choose the narrow [writing or explanation skill](references/pstack-catalog.md#explanation-and-writing). A status-only question reports observed state without resuming work. |
| **Restate or improve a brief** | [Restate user intent](../restate-user-intent/SKILL.md), [Improve a task prompt](../improve-task-prompt/SKILL.md), or [Reframe with domain terms](../reframe-with-domain-terms/SKILL.md). Return the requested text without executing it. |
| **Audit agent-facing guidance** | [Audit agent guidance](../audit-agent-guidance/SKILL.md). Preserve operational contracts and run an actual comparison only when in scope. |
| **A multi-phase plan** | [SUPER Plan](../super-plan/SKILL.md) for explicit plan-before-implementation work. Identify dependent units and observable checks; stop at the plan for planning-only requests. |
| **Reconstruct prior work across history** | [Reconstruct prior work](../reconstruct-prior-work/SKILL.md) produces a current-state brief from bounded historical evidence without resuming execution. |
| **Pick up a named session or checkpoint** | Read its supplied trail, reconcile the branch, worktree, completed results and pending items, then route only the remaining authorized work. Reuse proof that still covers the actual artifact; do not start a broader history search or repeat completed work by default. |
| **Pause safely** | Stop starting steps, bring owned work to a safe boundary and checkpoint in the existing owner. Report what is on disk, what is still running and the first next action. Pausing does not require a commit or a new ledger. |
| **Reflect on the session** | Use [Review a session for skill improvements](../review-session-for-skill-improvements/SKILL.md) for skill proposals. Use [Reflect on Mnemopi memory](../reflect-on-mnemopi-memory/SKILL.md) only for an explicit memory task. |
| **PR status, review claims or shipping a stack** | [Verify pull requests](../verify-pull-requests/SKILL.md) binds proof to current heads, bases and dependencies. A verification-only queue ends at handoff. For an authorized bounded queue, define eligible items, effects and exit condition before dispatch. |
| **Open a PR** | Review the diff and prepare a concise title and body covering why, changes, scope, material tradeoffs, affected consumers and verification. Use the existing forge; publish only within the requested scope. Opening a PR does not start a watcher. |
| **Worktree cleanup** | Enumerate native Git worktrees and inspect usage, dirty/untracked work and merge state. Preserve active or unmerged work; remove only the authorized set and verify actual reclaimed space. Do not copy pstack's cache-deletion or force-removal defaults. |
| **Keep an ongoing decision trail** | [Log work decisions](../log-work-decisions/SKILL.md) before the first decision, combined with the work's own procedure. Keep one writer and one trail. |
| **Bounded autonomous run** | Declare the observable exit condition, execution limits and authorized effects. Under the existing AGY owner, verify and record each attempt before dependent work. Pivot when evidence rejects the approach; stop on success, the user's stop, an agreed limit or a real blocker. This procedure creates no scheduler or watcher. |

### No clean match

Inspect the actual input and real consumer, then state the observable done condition. Use [Solve open-ended tasks](../solve-open-ended-tasks/SKILL.md) for substantial work with unresolved execution choices. For a small request, use the cheapest observation that settles the next decision. Look up original pstack names in the [catalog](references/pstack-catalog.md).

### Boundaries and help

Superstack selects a method. It does not create a goal, change native mode, resume paused work or start unattended execution. Use SUPER Run, Graph or Research only when explicitly selected. Retain the current workflow's state owner; use the [AGY execution contract](../super/references/agy-contract.md#code-execution) for supported tool routes.

Follow current project rules, user authorization and live tool schemas. Use ordinary reversible defaults inside that scope and carry authorized work through verification. Respect approvals for consequential actions without asking again for authority already given. Upstream Cursor agents, model slugs, installers, transcript paths and watchers are not dependencies of this plugin.

For usage help, read the project README and matching procedure, then give a paste-ready example without executing it. For example, `/superstack Why does a retry send twice? Don't edit.` requests an evidenced diagnosis; a later “fix it” authorizes the scoped repair.

Source and license: [attribution](ATTRIBUTION.md).
