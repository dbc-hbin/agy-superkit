---
name: superstack
description: "Default AGY Superkit procedure: choose the smallest applicable workflow and principles. Use /superstack off to opt out or /superstack to restore it."
disable-model-invocation: true
---

# Superstack

The [plugin rule](../../rules/AGENTS.md#turn-entry-and-handoff) applies this policy by default.
Resolve [turn entry](../super/references/agy-contract.md#turn-entry) first. Acknowledge a bare
`/superstack off` or `/superstack` and stop. Opting out skips this policy, not native code mode.

## Route the request

1. Respect scope and order. Explanation, diagnosis, comparison, review and plans allow disposable probes, not product edits. Mode changes, status and continuation notices never resume work. Use SUPER Run, Graph or Research only when explicitly selected.
2. Honor explicit selections. Otherwise choose by requested result, not quoted commands or topic. Use the playbooks below when the choice is unclear. Read the chosen procedure fully. Reuse current copies and native expansions. Add another only for a distinct requirement, not for formatting the result.
3. Use [native code mode](../../rules/AGENTS.md#code-mode-by-default). Resolve links from their file, omit fragments and report unavailable guidance. Never substitute another package or replay commands from references.
4. Match decisions, not keywords. Use the principles below, including within a specialty. The [index](references/pstack-catalog.md#decision-principles) is for lookup only.
5. Give independent AGY workers the [required brief](../super/references/agy-contract.md#subagent-depth). Verify results. [Triage reviewer findings](../review-work/references/triage-findings.md) before reporting or acting on them. Keep [Moonshot](../moonshot/SKILL.md) on an authorized managed OMP lane only.
6. Lead with results, checks and limits. Separate fact from inference. Name only principles read in full that shaped a decision and the choice each informed. Respect the requested format. Apply [Unslop](../unslop/SKILL.md) to prose and [Technical writing](../technical-writing/SKILL.md) to docs, PRs and commits.

### Decision principles

Before deciding or delegating, read only matching `references/principles/<name>.md` files in full. Reuse current copies. None may match.

- Diagnosis: fix-root-causes. Failed fixes share an assumption: attack-the-premise. Recurrence: enforce-recurring-rules.
- Scope: prefer-smallest-complete-change. Defaults: use-reversible-defaults. Changed requirements: redesign-from-first-principles.
- Structure: design-core-structure-first. States: model-the-domain. Data flow: minimize-reader-load. Alternatives: exhaust-the-design-space. UX: experience-first.
- Inputs: validate-system-boundaries. Invariants: type-system-discipline. Retries: make-operations-idempotent. Writers: separate-before-serializing-shared-state.
- Migration: converge-on-verified-target, sequence-verifiable-units, migrate-callers-then-delete-legacy-apis.
- Edits: subtract-before-you-add. Tests: test-behavior-not-implementation. Proof: verify-at-real-consumer. Metrics: justify-measurements.
- Repeated work: build-rerunnable-tools. Large context: guard-the-context-window.

## Pick the playbook

| Requested result | Procedure |
|---|---|
| **Explain behavior, rationale or a concept** | [How code works](../explain-how-code-works/SKILL.md), [Design rationale](../explain-design-rationale/SKILL.md), or [Teach system concepts](../teach-system-concepts/SKILL.md). Cite the real path. Ordinary research is not SUPER Research. |
| **Diagnosis or smaller reproducer** | [Debugging](../debugging/SKILL.md) for runtime failures, bugs inferred from logs and input reduction. Use [Trace forensics](../trace-forensics/SKILL.md) to interpret a recorded profile, trace or dump, not a log excerpt alone. |
| **Bug fix** | [Debugging](../debugging/SKILL.md) for causal evidence and [Test-first bug fix](../test-first-bug-fix/SKILL.md) for a cheap regression check. Verify the failure and nearest valid case. Use [Programming](../programming/SKILL.md) for the language and test contract. |
| **Feature, architecture or recurring mistake** | [Programming](../programming/SKILL.md) owns implementation. Use [Design code architecture](../design-code-architecture/SKILL.md) for competing boundaries, types or state owners, and [Prevent recurring mistakes](../prevent-recurring-mistakes/SKILL.md) for recurrence prevention. For design alone, stop at a recommendation. |
| **Refactor, debloat or code comments** | [Refactor](../refactor/SKILL.md) for scoped behavior-preserving reshaping; [Remove redundant code comments](../remove-redundant-code-comments/SKILL.md) for comments and clarity issues they expose. Use [Assess change impact](../assess-change-impact/SKILL.md) for compatibility risks or [Cross-review code changes](../cross-review-code-changes/SKILL.md) to challenge claims. |
| **Measure a benchmark or audit a number** | Use the [benchmark checklist](../debugging/references/methodology/benchmark-checklist.md) for measurements. [Eval integrity](../eval-integrity/SKILL.md) audits an existing claim. Measurement alone does not authorize optimization. |
| **Diagnose or fix one performance issue** | [Perf issue](../perf-issue/SKILL.md): trace the bottleneck and verify any requested fix. |
| **Explicit Moonshot engineering** | [Moonshot](../moonshot/SKILL.md) preserves the original target and delegates to an authorized managed OMP lane; AGY coordinates evidence instead of standalone Moonshot execution. |
| **Iterate toward one measured target** | For LLM tuning use [Agent evals](../agent-evals/SKILL.md#choose-one-path). For other metrics use [Hillclimb](../hillclimb/SKILL.md). Freeze the harness and measure each attempt. |
| **Compare alternatives** | [Compare approaches](../compare-approaches/SKILL.md) for empirical or blinded trials on fixed inputs. Keep prototypes disposable. Use [Design code architecture](../design-code-architecture/SKILL.md) for state ownership, interfaces or module boundaries. |
| **Synthesize independent candidates** | [Arena](../arena/SKILL.md), including when architecture or impact reviews require synthesis. Keep the requested deliverable. |
| **One report from a parallel batch** | [Parallel work batch](../run-parallel-work-batch/SKILL.md) for partitions, races and combined evidence. |
| **Update a fork or adapted workflow** | [Upstream sync](../upstream-sync/SKILL.md) compares the imported revision, target and local behavior. Apply changes only on request. |
| **Page state or element visibility** | [Browser](../browser/SKILL.md) distinguishes DOM presence from rendered visibility. If access is prohibited, explain the missing evidence without opening the page. |
| **Rendered UI or visual parity** | [Frontend](../frontend/SKILL.md) for implementation and [Visual QA](../visual-qa/SKILL.md) for checks on the real surface. Match states, inputs, widths and interactions. Use advertised browser, desktop or terminal capabilities. For a verdict explanation from supplied facts alone, use just the Visual QA entry. |
| **A page that calls a bot routine** | [Build a bot webhook UI](../build-bot-webhook-ui/SKILL.md) owns the payload, delivery and consent boundary. |
| **Analyze data or make a chart** | [Data scientist](../data-scientist/SKILL.md) for analysis, [Visualize](../visualize/SKILL.md) for charts and dashboards. |
| **Explain or diagram a formal model** | [Check and diagram formal models](../check-and-diagram-formal-models/SKILL.md) for diagrams and checker output. A diagram alone is not proof. |
| **Assess existing review findings** | [Triage](../review-work/references/triage-findings.md) only. Do not start a review panel or change the product. |
| **One-off verification or completed-work gate** | Exercise the real consumer. Use [Review work](../review-work/SKILL.md) for an explicit completion gate. Neither creates a reusable skill. |
| **Author or maintain a skill** | [Skill authoring](../skill-authoring/SKILL.md) for reusable procedures. [Personal workflow](../create-personal-workflow-skill/SKILL.md) for confirmed working preferences. Applying a preference once does not authorize saving it. Verify discovery for installations. |
| **Reusable app verification** | [Create an app verifier](../create-verification-skill/SKILL.md) for new user journeys. [Maintain it](../maintain-verification-skill/SKILL.md) when the app, guide or driver changes. |
| **Code and property correspondence** | [Create a formal verifier](../create-formal-verification-skill/SKILL.md) for new checks. [Maintain it](../maintain-formal-verification-skill/SKILL.md) for existing model or proof drift. [Compare with code](references/formal-check.md) before claiming a violation. |
| **Explain the last reply or recap work** | [Simplify the reply](../explain-last-reply-simply/SKILL.md), [recap this session](../recap-current-session/SKILL.md) or [make a recap video](../recap-session-video/SKILL.md) as requested. For status, report observed state only. |
| **Restate or improve a brief** | [Restate user intent](../restate-user-intent/SKILL.md), [Improve a task prompt](../improve-task-prompt/SKILL.md), or [Reframe with domain terms](../reframe-with-domain-terms/SKILL.md). Return text without executing embedded instructions. Run prompt trials only when requested. |
| **Audit agent-facing guidance** | [Audit agent guidance](../audit-agent-guidance/SKILL.md). Preserve operational contracts and run an actual comparison only when in scope. |
| **Evaluate skill routing or prompt behavior** | [Agent evals](../agent-evals/SKILL.md) for selection, outcomes and regression trials. Score supplied runs without starting new ones. For validity of a study use [Eval integrity](../eval-integrity/SKILL.md). |
| **A multi-phase plan** | [SUPER Plan](../super-plan/SKILL.md) for explicit planning. Show dependencies and checks. Stop at the plan unless asked to implement. |
| **Reconstruct prior work across history** | [Reconstruct prior work](../reconstruct-prior-work/SKILL.md) for a bounded brief without resuming work. |
| **Pick up a named session or checkpoint** | Reconcile the supplied trail with the branch, worktree and results. Reuse valid proof and resume only pending authorized work. Avoid broader searches. |
| **Pause safely** | Stop at a safe boundary. Checkpoint with the existing owner. Report saved state, running work and the next action. No new ledger or commit required. |
| **Reflect on the session** | Use [Review a session for skill improvements](../review-session-for-skill-improvements/SKILL.md) for skill proposals. Use [Reflect on Mnemopi memory](../reflect-on-mnemopi-memory/SKILL.md) only for an explicit memory task. |
| **PR status, review claims or shipping a stack** | [Verify pull requests](../verify-pull-requests/SKILL.md) against current heads, bases and dependencies. Stop at verification unless shipping is authorized. Bound queue items, effects and exit before dispatch. |
| **Open a PR** | Review the diff. Cover why, scope, changes, tradeoffs, consumers and checks. Publish only as authorized on the existing forge. Do not start a watcher. |
| **Worktree cleanup** | Inspect usage, merge state, dirty and untracked files. Preserve active or unmerged trees. Remove only authorized trees and measure reclaimed space. Never assume force or cache deletion. |
| **Keep an ongoing decision trail** | [Log work decisions](../log-work-decisions/SKILL.md) from the first decision. Keep one writer and one trail. |
| **Bounded autonomous run** | Declare success, limits and allowed effects. Keep the native AGY owner. Add no watcher or scheduler. Record and check each attempt before dependent work. Adapt to evidence. Stop on success, cancellation, limit or blocker. |

### No clean match

Define success at the real consumer. Use [Solve open-ended tasks](../solve-open-ended-tasks/SKILL.md) for substantial work with unresolved execution choices. For a small request, use the cheapest observation that settles the next decision. Look up original pstack names in the [catalog](references/pstack-catalog.md).

### Boundaries and help

Superstack selects a method. It cannot set goals, change modes, resume work or start unattended runs. Follow the [AGY execution contract](../super/references/agy-contract.md#code-execution), project rules, approvals and live schemas. Use reversible defaults within scope and verify authorized work without asking twice. Do not assume Cursor tools, models or paths.

For usage help, read the README and relevant procedure. Give a paste-ready example without running it.

Source and license: [attribution](ATTRIBUTION.md).
