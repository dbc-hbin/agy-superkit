---
name: browser
description: "Use the browser capability advertised by AGY for interactive pages, screenshots, web QA and page-state evidence. Use native web-reading tools for static sources. Report unsupported authenticated, network or desktop capabilities explicitly."
disable-model-invocation: true
---

# Browser

Apply [turn entry](../super/references/agy-contract.md#turn-entry) before selecting a connection.
Read the advertised browser schemas before use. For MCP, follow
[native discovery](../super/references/agy-contract.md#session-scoped-mcp-connections).
Use the browser route
advertised in this AGY session, or the user's explicitly selected installed integration. This
skill supplies an evidence workflow, not a browser implementation. Do not assume an Eval
prelude, Playwright objects, a relay, CDP attachment or desktop control exists.

## Choose the connection from the required state

| Task requires | Route |
| --- | --- |
| Static text or official documentation | Advertised web search and URL-reading tools |
| Interactive public page or local web QA | Advertised browser capability with a task-owned page |
| Existing login or tab-bound state | The exact authorized existing session, if the tool supports it |
| App window, terminal or unsupported browser UI | Advertised native UI capability or existing project capture tools |
| Incomplete, historical or platform content | [Source evidence](references/source-evidence.md) |

Check [lifecycle](references/lifecycle.md) before attaching or creating state. Discovery is not
consent. Do not clone, export or clear a live profile, navigate an unrelated tab, or substitute a
public session for an authenticated criterion. Use [human handoff](references/human-handoff.md)
when the user must supply login, account choice or consent.

## Observe, act, verify

Use one owner per page. Take a fresh scoped observation, act on the actual control, then verify
the semantic postcondition and relevant pixels. Follow [interaction](references/interaction.md)
for frames, overlays, forms and coordinate input. Where the advertised API supports event
subscriptions, register a response, navigation or download wait before its triggering action.
[Network evidence](references/network.md) defines what each observation proves.

Do not alter the page to manufacture success. Diagnose a failure from new evidence. A denied
action does not authorize switching tools, identities or accounts.

## Delegated page work

Follow [subagent depth](../super/references/agy-contract.md#subagent-depth) before dispatch.
Give a child the exact source or criterion, allowed actions, required browser capabilities,
authorized account/target, evidence paths and cleanup ownership. Include this skill and the
specific reference as actual readable paths. Skill availability, browser handles and permission
are separate facts; a child must verify its own advertised capability and access.

Keep a single driver for shared state. Return observed results and redacted artifact paths;
missing capabilities stay gaps or lead-owned work.

## Evidence and cleanup

Record URL, scenario, actual backend, viewport, DPR, device/touch and theme when relevant.
Use screenshots with semantic state and response/server evidence where the claim needs them.
Establish [diagnostic baselines](references/network.md#cursor-based-console-and-error-evidence)
before the action. Release only task-owned resources, preserve requested deliverable tabs and
redact private evidence.

See [lifecycle](references/lifecycle.md), [interaction](references/interaction.md),
[network](references/network.md), the [1Password recipe](references/recipes/1password.md),
and [source attribution](ATTRIBUTION.md). The [native capability guide](../code-mode/SKILL.md)
owns execution routing.
