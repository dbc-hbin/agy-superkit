---
name: explain-how-code-works
description: "Explain how code works, where behavior belongs, and which contracts hold."
disable-model-invocation: true
---

# Explain how code works

Read the code without changing it. Write for a senior engineer new to this area. If several paths fit the question, state your interpretation and proceed.

Trace a single path yourself. If a separate investigation would help, give a [read-only worker](../super/references/agy-contract.md#subagent-depth) the user's question, that path and the brief below. Check the cited code before integrating the explanation.

1. Trace the exact case from a real input or entry point through the code that owns the decision to the caller's or user's result. Follow relevant process, module, and storage boundaries.
2. Explain inputs, outputs, invariants, failures, and who owns each key state change. Justify placement advice by showing which layer owns the rule and how callers depend on it.
3. Lead with the mental model, then walk the example. Cite key source locations. Distinguish code analysis from runtime observations. Name unresolved branches and explain why.

For the history behind a choice, use [design rationale](../explain-design-rationale/SKILL.md).
