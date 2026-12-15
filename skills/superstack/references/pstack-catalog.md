# pstack procedures in Superkit

Use [Superstack](../SKILL.md) to choose a workflow. This index maps [pstack `c3fd8951`](https://github.com/backnotprop/pstack/tree/c3fd8951cf011a176f0885005688110bc66e4f8d/skills) to 38 explicit AGY skills and 24 on-demand principles. See [provenance](../ATTRIBUTION.md#standalone-pstack-catalog) and [host differences](../ATTRIBUTION.md#authority-and-host-differences). Original names follow the links when they differ.

## Superkit entry points

`poteto-mode` and `poteto-help` map to Superstack and this index. Native AGY settings replace `setup-pstack`.

## Standalone ports of pstack playbooks

- [`refactor`](../../refactor/SKILL.md)
- [`skill-authoring`](../../skill-authoring/SKILL.md)
- [`trace-forensics`](../../trace-forensics/SKILL.md)
- [`perf-issue`](../../perf-issue/SKILL.md)
- [`hillclimb`](../../hillclimb/SKILL.md)
- [`compare-approaches`](../../compare-approaches/SKILL.md)
- [`verify-pull-requests`](../../verify-pull-requests/SKILL.md)

## Workflow

- [`solve-open-ended-tasks`](../../solve-open-ended-tasks/SKILL.md) ← `figure-it-out`
- [`arena`](../../arena/SKILL.md)
- [`run-parallel-work-batch`](../../run-parallel-work-batch/SKILL.md) ← `swarm`
- [`cross-review-code-changes`](../../cross-review-code-changes/SKILL.md) ← `interrogate`
- [`log-work-decisions`](../../log-work-decisions/SKILL.md) ← `show-me-your-work`

## Explanation and writing

- [`explain-how-code-works`](../../explain-how-code-works/SKILL.md) ← `how`
- [`explain-design-rationale`](../../explain-design-rationale/SKILL.md) ← `why`
- [`teach-system-concepts`](../../teach-system-concepts/SKILL.md) ← `teach`
- [`restate-user-intent`](../../restate-user-intent/SKILL.md) ← `in-your-own-words`
- [`improve-task-prompt`](../../improve-task-prompt/SKILL.md) ← `sharpen`
- [`reframe-with-domain-terms`](../../reframe-with-domain-terms/SKILL.md) ← `reframe`
- [`explain-last-reply-simply`](../../explain-last-reply-simply/SKILL.md) ← `bro`
- [`recap-current-session`](../../recap-current-session/SKILL.md) ← `ketchup`
- [`recap-session-video`](../../recap-session-video/SKILL.md) ← `ketchup-video`
- [`reconstruct-prior-work`](../../reconstruct-prior-work/SKILL.md) ← `recall`
- [`technical-writing`](../../technical-writing/SKILL.md)
- [`unslop`](../../unslop/SKILL.md)

## Design and implementation

- [`design-code-architecture`](../../design-code-architecture/SKILL.md) ← `architect`
- [`build-bot-webhook-ui`](../../build-bot-webhook-ui/SKILL.md) ← `make-bot-ui`
- [`test-first-bug-fix`](../../test-first-bug-fix/SKILL.md) ← `tdd`
- [`remove-redundant-code-comments`](../../remove-redundant-code-comments/SKILL.md) ← `no-comments`
- [`assess-change-impact`](../../assess-change-impact/SKILL.md) ← `blast-radius`

[`typescript-best-practices`](../../programming/references/typescript/README.md) and [modeling examples](../../programming/references/typescript/data-modeling.md) live in Programming. [`benchmark-checklist`](../../debugging/references/methodology/benchmark-checklist.md) lives in Debugging.

## Verification

- [`create-verification-skill`](../../create-verification-skill/SKILL.md)
- [`maintain-verification-skill`](../../maintain-verification-skill/SKILL.md)
- [`create-formal-verification-skill`](../../create-formal-verification-skill/SKILL.md)
- [`maintain-formal-verification-skill`](../../maintain-formal-verification-skill/SKILL.md)
- [`check-and-diagram-formal-models`](../../check-and-diagram-formal-models/SKILL.md) ← `statechart`

## Skill and guidance maintenance

- [`create-personal-workflow-skill`](../../create-personal-workflow-skill/SKILL.md) ← `automate-me`
- [`review-session-for-skill-improvements`](../../review-session-for-skill-improvements/SKILL.md) ← `reflect`
- [`prevent-recurring-mistakes`](../../prevent-recurring-mistakes/SKILL.md) ← `correct`
- [`audit-agent-guidance`](../../audit-agent-guidance/SKILL.md) ← `no-prose`

## Decision principles

Use the [entry policy](../SKILL.md#decision-principles) first. Look up an unclear match here. Source IDs are `principle-<filename stem>` unless noted. These references are not commands or permissions.

| Reference | Read before deciding… |
|---|---|
| [Test the shared assumption after failed fixes](principles/attack-the-premise.md) | What observation can disprove the assumption shared by different fixes that failed the same check. |
| [validate-system-boundaries](principles/validate-system-boundaries.md) ← `principle-boundary-discipline` | Where to validate and normalize external input so the core can rely on its invariants. |
| [build-rerunnable-tools](principles/build-rerunnable-tools.md) ← `principle-build-the-lever` | Whether a repeatable transform or check would replace enough nontrivial manual work to earn its cost. |
| [enforce-recurring-rules](principles/enforce-recurring-rules.md) ← `principle-encode-lessons-in-structure` | How to prevent a recurring violation at its owner, instead of repeating instructions. |
| [Compare competing design prototypes](principles/exhaust-the-design-space.md) | Which materially different designs to prototype and compare for an unsettled interaction or architecture. |
| [experience-first](principles/experience-first.md) | What the user should see or do when the better experience conflicts with implementation convenience. |
| [justify-measurements](principles/justify-measurements.md) ← `principle-explain-the-number` | Whether a performance or eval number represents comparable, successful work and supports the intended claim. |
| [fix-root-causes](principles/fix-root-causes.md) | Where behavior first went wrong rather than where the symptom appeared; if a fix is authorized, which owner to change. |
| [design-core-structure-first](principles/design-core-structure-first.md) ← `principle-foundational-thinking` | What data structures and state ownership the core needs before building logic on top. |
| [guard-the-context-window](principles/guard-the-context-window.md) | What to read, filter or delegate when bulk output would crowd out evidence needed for the next choice. |
| [prefer-smallest-complete-change](principles/prefer-smallest-complete-change.md) ← `principle-laziness-protocol` | How much change the complete outcome requires and whether an extra abstraction earns its place. |
| [make-operations-idempotent](principles/make-operations-idempotent.md) | How a retry, replay or resume recognizes the same logical operation without repeating its effect. |
| [migrate-callers-then-delete-legacy-apis](principles/migrate-callers-then-delete-legacy-apis.md) | How to move all known callers of a replaced internal API before removing its obsolete surface. |
| [Simplify data flow and state ownership](principles/minimize-reader-load.md) | How to make a value's source and writers clear without following unnecessary layers or reconstructing hidden state. |
| [model-the-domain](principles/model-the-domain.md) | Which domain states and transitions should replace repeated conditions or shape assumptions in stateful logic. |
| [use-reversible-defaults](principles/use-reversible-defaults.md) ← `principle-never-block-on-the-human` | Which practical, reversible default lets authorized work proceed without guessing a consequential requirement. |
| [Define and verify the migration target](principles/converge-on-verified-target.md) ← `principle-outcome-oriented-execution` | What final contract ends a migration and which intermediate breaks are acceptable before it holds. |
| [verify-at-real-consumer](principles/verify-at-real-consumer.md) ← `principle-prove-it-works` | Which real caller or user-facing path can prove the outcome instead of relying on a proxy. |
| [redesign-from-first-principles](principles/redesign-from-first-principles.md) | Whether a changed requirement calls for rethinking the existing design rather than bolting on another exception. |
| [separate-before-serializing-shared-state](principles/separate-before-serializing-shared-state.md) | Whether concurrent writers can own separate targets and, if not, which shared invariant they must serialize. |
| [sequence-verifiable-units](principles/sequence-verifiable-units.md) | In what dependency order to finish and verify units of a migration, sweep or staged delivery. |
| [subtract-before-you-add](principles/subtract-before-you-add.md) | Required before editing source, tests, or behavior-bearing configuration in Superstack, even for one line. Decide whether to remove, reuse, or fix the existing owner before adding code. |
| [test-behavior-not-implementation](principles/test-behavior-not-implementation.md) | Whether to add, change or keep a test based on the observable contract it distinguishes, not its current wiring. |
| [Enforce domain invariants with types](principles/type-system-discipline.md) | How to make the compiler reject invalid states, swapped values, or unhandled variants. |

[Formal verification technique](formal-check.md)
