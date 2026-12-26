---
name: super-graph
description: Graph definition, handoff and evidence contract for SUPER Graph; read before defining a run.
metadata:
  short-description: Phase graphs, file handoffs and recovery boundaries
---

# Graph and handoff contract

## File transport

`dependsOn` orders nodes; it does not transfer data. For each handoff, record the producer's owned output path and the consumer's identical absolute input path, required sections, size bound, evidence and rejection check. If the producer is read-only, the lead saves its report there. Preserve the file and verdict before releasing consumers.

For large inputs, record each split and join. Use a verified digest node for shared inputs instead of all-to-all edges. Consumers of a single branch depend only on that branch.

## Verification

Before dispatch, bind each node to its owned files, inputs, required output and observable pass/fail check. Define the phase's final check. For a separate verifier, record why it needs its own node, what it checks and the evidence path.

Before completion, log input and artifact identities, observed result and verdict in the ledger. Missing files or unsupported claims fail the handoff. In handoffs, cite `OBSERVED:` per factual conclusion (source or command and result) and `PROBED:` per dead end (checks and results). Label inferences; memory supplies leads, not proof. The lead runs straightforward checks directly. Record the final check and its evidence before closing the graph.

- For web nodes, include the required capability and evidence in the handoff. Apply [delegated page work](../../browser/SKILL.md#delegated-page-work) and [source evidence](../../browser/references/source-evidence.md) where applicable, including standalone runs.
- For paginated outputs, require the [rendered-page check](../../frontend/references/design/print-paged-media.md#6-verify-by-rendering-every-page).

## Research graph composition

Only for [SUPER Research](../../super-research/SKILL.md): its owner merges handoffs into the existing journal and claim graph. Keep each delegated node's file at `<session-dir>/waves/<run-key>/<node-id>.md`.

- Link each `expand-<a>-<n>` to its originating `harvest-<a>` or later lead source. Require the [research evidence and EXPAND fields](../../super-research/SKILL.md#collection-and-evidence-independence) before releasing consumers.
- A `verify-<cluster>` node depends only on the handoffs it checks. Preserve verdicts, sources and open leads through reduction. Keep citations traceable to verified handoffs.

## Attempt record

For work needing a new scope, spending or irreversible action, bind the lead session's [explicit user decision](../../super/references/agy-contract.md#native-decision-forms) to the action, target and limit. Record refusals too. Honor separate native approval gates. Neither a worker nor a timeout can authorize dispatch or steering.

Start at revision 1, attempt 0. For every transition append the run key, node id, revision, attempt, state change, reason and evidence.

1. **Reserve** the next attempt before launch. Record the observed owner session and transcript when available, owned paths, inputs and acceptance check. If AGY does not expose the conversation ID, omit `ownerSession`, record the gap and never assume ownership. Include the run, node, revision and attempt in the [worker brief](../../super/references/agy-contract.md#subagent-depth).
2. **Bind** each returned identity immediately: session, agent, job and transcript as available. Record inline results directly. Map partial batch returns by item, never by assigning the workflow or task ID to every node.
3. **Reconcile uncertain launches.** A missing return does not mean a launch failed. Keep the reservation even if the graph still says pending. Release it unused only on proof that nothing started.

## Operator controls

Use only advertised AGY controls in the owning conversation. Resolve the run and node unambiguously. Match the current owner, live execution, revision and attempt to the ledger before intervening. Record unavailable controls or refusals without bypassing them.

- **Status:** Report verified, live/queued, blocked/unsettled and terminal nodes from both files and a current snapshot. Do not launch, wake or retry.
- **Steer:** Address only the matched live attempt, within scope, and expire the instruction when it ends. Record the response. For [model or effort changes](../../super/references/agy-contract.md#live-agent-model-controls), verify direct-child ownership and record the effective change, not a new attempt. Waking an idle or parked worker counts as [recovery](../SKILL.md#recovery-and-resume): require a settled but unverified attempt, authorization and remaining budget. Reserve before sending, bind the follow-up and reconcile ambiguous delivery before any further action.
- **Cancel:** Freeze dispatch and record the target and reason. Stop only confirmed current attempts in scope, never a whole pool for one item. Record which already settled, which stopped and which remain unresolved. Cancellation does not roll back files or other effects; retain verified outputs, document partial effects and cleanup, and never auto-resume cancelled nodes.

## Reconciling after resume

Native restore is not graph replay or a retry. Compare the fresh task roster and returned results with the ledger. Rebind a stored handle only on a fresh match to the owner, revision and attempt, even if the id is unchanged. Append the binding. A missing job, archive or old handle cannot establish that writes stopped. Transfer ownership only on current user direction after proving the prior lead can no longer dispatch.

Compare current artifacts, diff and effect receipts with terminal results or an authorized transcript for this run. Reuse a verified node only if its inputs, artifact identity and acceptance still match. Accept interrupted work only after excluding further writes and verifying this revision's output. Keep ambiguous attempts reserved and record the unresolved facts before applying the [recovery bounds](../SKILL.md#recovery-and-resume).
