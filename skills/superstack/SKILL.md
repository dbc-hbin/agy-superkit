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
2. Keep the selected workflow or choose the narrowest match from skill descriptions. Consult the playbooks below only if needed. Read the chosen procedure in full. Add another only for a distinct requirement. Reuse current copies across turns, including native expansions. Reread only missing or changed guidance.
3. Use [native code mode](../../rules/AGENTS.md#code-mode-by-default). Resolve links from their file, omit fragments and report unavailable guidance. Never substitute another package or replay commands from references.
4. Match decisions, not keywords. Use the principles below, including within a specialty. The [index](references/pstack-catalog.md#decision-principles) is for lookup only.
5. Give independent AGY workers the [required brief](../super/references/agy-contract.md#subagent-depth). Verify their results. Keep [Moonshot](../moonshot/SKILL.md) on an authorized managed OMP lane only.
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
| **Live diagnosis or an existing trace** | [Debugging](../debugging/SKILL.md) for runtime observation; [Trace forensics](../trace-forensics/SKILL.md) for a supplied capture. Report mechanism and evidence. |
| **Bug fix** | [Debugging](../debugging/SKILL.md) for causal evidence and [Test-first bug fix](../test-first-bug-fix/SKILL.md) for a cheap regression check. Verify the failure and nearest valid case. Use [Programming](../programming/SKILL.md) for the language and test contract. |
| **Feature, architecture or recurring mistake** | [Programming](../programming/SKILL.md) owns implementation. Use [Design code architecture](../design-code-architecture/SKILL.md) for competing boundaries, types or state owners, and [Prevent recurring mistakes](../prevent-recurring-mistakes/SKILL.md) for recurrence prevention. For design alone, stop at a recommendation. |
| **Refactor, debloat or code comments** | [Refactor](../refactor/SKILL.md) for scoped behavior-preserving reshaping; [Remove redundant code comments](../remove-redundant-code-comments/SKILL.md) for comments and clarity issues they expose. Use [Assess change impact](../assess-change-impact/SKILL.md) for compatibility risks or [Cross-review code changes](../cross-review-code-changes/SKILL.md) to challenge claims. |
| **Measure a benchmark or audit a number** | Use the [benchmark checklist](../debugging/references/methodology/benchmark-checklist.md) for measurements. [Eval integrity](../eval-integrity/SKILL.md) audits an existing claim. Measurement alone does not authorize optimization. |
| **Diagnose or fix one performance issue** | [Perf issue](../perf-issue/SKILL.md): trace the bottleneck and verify any requested fix. |
| **Explicit Moonshot engineering** | [Moonshot](../moonshot/SKILL.md) preserves the original target and delegates to an authorized managed OMP lane; AGY coordinates evidence instead of standalone Moonshot execution. |
| **Iterate toward one measured target** | [Hillclimb](../hillclimb/SKILL.md): freeze the harness and measure each attempt. |
| **Prototype, compare alternatives or run a blinded eval** | [Compare approaches](../compare-approaches/SKILL.md). Fix inputs and criteria first. Recommend from evidence. Keep prototypes disposable. |
| **Synthesize independent candidates** | [Arena](../arena/SKILL.md), including when architecture or impact reviews require synthesis. Keep the requested deliverable. |
| **One report from a parallel batch** | [Parallel work batch](../run-parallel-work-batch/SKILL.md) for partitions, races and combined evidence. |
| **Rendered UI or visual parity** | [Frontend](../frontend/SKILL.md) and [Visual QA](../visual-qa/SKILL.md) on the real surface. Compare matching states, inputs, widths and interactions. Use [Browser](../browser/SKILL.md) for pages and an advertised native desktop capability for desktop apps. Terminal interfaces use their terminal control route. |
| **A page that calls a bot routine** | [Build a bot webhook UI](../build-bot-webhook-ui/SKILL.md) owns the payload, delivery and consent boundary. |
| **Data, chart or formal model** | [Data scientist](../data-scientist/SKILL.md), [Visualize](../visualize/SKILL.md), or [Check and diagram formal models](../check-and-diagram-formal-models/SKILL.md). The [formal-check technique](references/formal-check.md) binds a property to real code; a diagram alone is not proof. |
| **One-off verification or completed-work gate** | Exercise the real consumer. Use [Review work](../review-work/SKILL.md) for an explicit completion gate. Neither creates a reusable skill. |
| **Author or maintain a skill** | [Skill authoring](../skill-authoring/SKILL.md), or [Create a personal workflow skill](../create-personal-workflow-skill/SKILL.md) for a personal mode. Choose the [live or formal verifier procedure](references/pstack-catalog.md#verification) for creation or maintenance. Verify discovery. |
| **Writing, explanation or current status** | Choose the narrow [writing or explanation skill](references/pstack-catalog.md#explanation-and-writing). For status, report observed state only. |
| **Restate or improve a brief** | [Restate user intent](../restate-user-intent/SKILL.md), [Improve a task prompt](../improve-task-prompt/SKILL.md), or [Reframe with domain terms](../reframe-with-domain-terms/SKILL.md). Return the requested text without executing it. |
| **Audit agent-facing guidance** | [Audit agent guidance](../audit-agent-guidance/SKILL.md). Preserve operational contracts and run an actual comparison only when in scope. |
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
