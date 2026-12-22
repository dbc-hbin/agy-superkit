---
name: cross-review-code-changes
description: "Challenge a change or design with independent adversarial probes and report only findings reproduced against the intended behavior."
disable-model-invocation: true
---

# Cross-review code changes and designs

Report only reproduced violations. Apply the [counterexample standard](../review-work/references/change-risk.md#counterexamples-challenge-the-claim). Leave the code unchanged.

1. **Frame.** Review the named target or the diff from the merge base with the repository's base branch through the working tree. Read the request and relevant commits or PR description. [Restate the user's intent](../restate-user-intent/SKILL.md), name a disproof and clarify verdict-changing ambiguity before grading.
2. **Fan out.** When permitted, use the [native dispatch procedure](../run-parallel-work-batch/references/native-dispatch.md#2-fan-out) for one independent batch. Aim for three reviewers, with at least two per panel. Use compatible live roles and models, diverse where permitted. Never replace a required reviewer. If probes or two independent reviewers are unavailable, report reduced coverage instead of simulating a panel. In each [subagent brief](../super/references/agy-contract.md#subagent-depth), share the same intent, challenge, exact constraints, exact baseline including scoped uncommitted changes, and probe permissions. Keep the product tree read-only. Isolate writable checkouts and keep reproductions outside the product tree.

   Ask each reviewer to pair each counterexample with the nearest case that should still behave correctly. Change only the condition under dispute. Require the same entry point and baseline, exact steps, expected results from the contract and observed results for both inputs. For designs or plans, run a representative prototype or probe the current tree and label what it proves.

3. **Verify.** As lead, rerun each pair together on that baseline, including when working alone. If the control also fails, investigate a broader defect or a broken setup before attributing the cause. If execution is unavailable, trace both inputs through the supplied logic and report deductions separately from verified findings. Never claim a run or independent review that did not happen. Drop style, speculation, nonreproducible claims and unrelated setup failures. An empty report does not prove safety.
4. **[Triage](../review-work/references/triage-findings.md)** every verified cause. Merge duplicates and keep each cause in Findings with its disposition, even when no fix is warranted.

Return **Intent**, **Findings** (title, entry point and baseline, exact repro, why it violates intent, and which reviewers found it), and **Dropped** (per-reviewer counts and reasons). Even in a short answer, show the counterexample and passing control together, each with input, expected and actual or explicitly deduced behavior. If no valid control is available, identify the gap. Say **no verified findings** when none survive. Name unavailable reviewers and any untested or blocked paths.
