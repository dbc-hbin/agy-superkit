# Measure code mode offline

Run this command from the plugin root on a small file of counts you recorded
from authorized AGY attempts:

```sh
node skills/code-mode/scripts/measure.mjs evidence.jsonl
```

The [script](../scripts/measure.mjs) reads that file or standard input and prints
JSON. It never contacts AGY or reads session history. Do not give it a transcript.
Keep prompts, paths, arguments, results, identities and error messages out of the file.

## Try three synthetic attempts

```sh
node skills/code-mode/scripts/measure.mjs - <<'JSONL'
{"task":1,"outcome":"verified","routed":2,"direct":0,"batches":1,"calls":2,"rawBytes":100,"projectedBytes":11,"turns":2,"failures":0,"retries":0}
{"task":2,"outcome":"failed","routed":0,"direct":1,"batches":0,"calls":0,"rawBytes":0,"projectedBytes":0,"turns":3,"failures":1,"retries":0}
{"task":3,"outcome":"incomplete","routed":0,"direct":0,"batches":1,"calls":0,"rawBytes":0,"projectedBytes":0,"turns":null,"failures":1,"retries":0}
JSONL
```

Task 1 returned strings of 60 and 40 bytes. Its single projection,
`["ok","é"]`, occupies 11 UTF-8 bytes. Task 2 bypassed an available bridge
and failed. AGY denied task 3's workflow before any internal call. Its turn
count is unavailable.

Expect `verified` to be 1 of 3 attempts. Under `totals`, `routedShare` is 2/3,
`callsPerBatch` is 2/2, `byteReduction` is 89, `byteReductionShare` is 0.89
(89 of 100 raw bytes removed), and `turns` is `null`.
The `tasks` array shows each comparison separately. A zero denominator gives
`null`, not a perfect score. A negative byte reduction means the projection grew.

## Record one attempt per task

Use one file per condition and repetition. After each attempt ends, inspect
the visible native calls, completion status, `Logs`, `Output` and acceptance
check. These fields are your observations, not an AGY event schema. Include
stopped attempts. Do not count planned calls, infer execution from a script,
or assume every parallel branch ran after an error.

Supply each field above once per JSON line. The only optional fields are the
[five usage fields](#record-native-agent-usage) as a group. Give each `task` a unique
positive integer. Use the same ID for the matching task in other files.
Set `outcome` to `verified` only if the deliverable passed the agreed check,
`failed` for a known failure, or `incomplete` for stopped or unverified work.
Workflow completion alone does not verify the task. All rows count toward
`successRate`, the fraction verified.

Use unsigned decimal integers up to 9007199254740991 for counts and task IDs.
Enter `null` for counts when evidence is missing
or partial, including truncated output. Use zero only for a known absence.
An unknown count makes its total and dependent comparisons unknown. Malformed
rows, duplicate task IDs and inconsistent counts such as more routed operations
than calls stop the report with a nonzero exit code.

| Count | What to record |
| --- | --- |
| `routed`, `direct` | Count eligible operations actually attempted via `call_tool` or directly, respectively. Include failed attempts and retries. Exclude [direct exceptions](../../../rules/AGENTS.md#code-mode-by-default) from both counts. Their sum is `eligible`. |
| `batches`, `calls` | Count each observed `run_workflow` attempt once, even a singleton or denied submission. Count all observed internal `call_tool` attempts separately. Do not count status polls as batches. |
| `rawBytes` | Sum `len(result.encode("utf-8"))` for the exact strings returned by internal calls before filtering. Use observed lengths, not the size of a preview. |
| `projectedBytes` | Sum `len(text.encode("utf-8"))` for all result strings logged or returned by workflows with calls. Exclude host prefixes, wrappers and transport newlines. Do not parse and serialize again or count the same text in two views. |
| `turns` | Count visible parent assistant turns from the request through the terminal response, including turns that request tools. Exclude tool results and child turns. |
| `failures` | Count failed, denied or cancelled internal calls and eligible direct attempts. Count a failed workflow itself only when it does not repeat a counted call failure. |
| `retries` | Count actual reattempts after failures, once per repeated operation. Do not count both the wrapper and its repeated call. |

The first workflow submission and the first tool attempt are not retries of
each other. One batch with one call and no direct attempts permits no retries.
An additional submission or tool attempt allows a retry but does not prove one.

For the [read workflow](../scripts/read-evidence.py), use its `rawBytes` and
`calls` fields. When `calls` is positive, count the exact JSON string in the
log once for `projectedBytes`. A history-only projection counts as one batch
but adds no calls, raw bytes or projected bytes to this comparison. Never
recount the original command. Check terminal status; record unknown sizes
as `null` if a required log is missing or truncated.

If the bridge or tool is absent, note the gap separately. A permitted direct
exception adds nothing to either routing count. A denial or cancellation is
not a capability gap. Stop without switching tools or retrying. Count an
internal attempt only if you saw it start. If you cannot see the raw lengths,
use `null` rather than logging private results or running the task again.

## Record native agent usage

For a budgeted workflow, add all five fields below or omit all five. An
agent-only workflow counts as a batch even when it makes no `call_tool` calls.
These synthetic attempts include one verified result and one budget breach:

```jsonl
{"task":1,"outcome":"verified","routed":0,"direct":0,"batches":1,"calls":0,"rawBytes":0,"projectedBytes":0,"turns":2,"failures":0,"retries":0,"input_tokens":80,"output_tokens":10,"cache_read_tokens":30,"total_tokens":120,"budgetExceeded":0}
{"task":2,"outcome":"failed","routed":0,"direct":0,"batches":1,"calls":0,"rawBytes":0,"projectedBytes":0,"turns":2,"failures":1,"retries":0,"input_tokens":40,"output_tokens":20,"cache_read_tokens":0,"total_tokens":60,"budgetExceeded":1}
```

The [budgeted batch](../scripts/budgeted-batch.py) logs these five fields
separately from its findings. Use the final `tokens_used()` counts for each
workflow. Sum each token field across
distinct workflows in the attempt. Never add successive snapshots of the same
counter. `total_tokens` includes `input_tokens`, `output_tokens`, and
`cache_read_tokens` exactly once. Record `budgetExceeded` as `1` if any workflow
breached its budget, `0` if you confirmed none did, or `null` if unknown.
Do not infer a breach from the total. AGY checks the token limit only after
successful turns. Failed, cancelled, or timed-out agents can report zero even
when they consumed tokens. These counters measure reported workflow usage,
not actual spend or the entire parent session.

The example gives `totals.total_tokens` of 180 and `totals.budgetExceeded` of 1.
`budgetExceededRate` is 1/2 across all attempts. `tokensPerVerifiedSuccess` is
180 because it divides **all** reported tokens, including failed and incomplete
attempts, by the number verified. No verified successes means `null`.

Use `null` for each unavailable field. A missing total makes the token ratio
unknown. A missing flag makes the breach rate unknown. Mixing rows with and
without usage makes both ratios `null`. Files without usage keep the original
report format. Compare runs with the same counter coverage and budget policy.

## Compare equivalent work

Before collecting data, choose a practical improvement threshold and an
acceptance check. Compare an authorized baseline against the proposed workflow
on the same tasks, inputs, starting files, model, capabilities, permissions,
cache state and stopping rules. Do not bypass policy to create a baseline.
Alternate the order across repeats. Keep absent-capability cases separate from
eligible work. Report attempts and outcomes for each condition.

Compare matched verified tasks for cost, then check all attempts for regressions
in success, failures and retries. Report the median and range across repeats.
If the difference falls within run-to-run variation or the work differs, report
an unresolved comparison. Inspect per-task values before interpreting pooled
ratios, which weight busy tasks more heavily.

Byte reduction compares internal result strings with their selected output,
not with a measured direct run. It excludes direct results, prompts, workflow
code and host overhead. These counts cannot prove token savings, latency,
price, actual parallel execution or correctness of the recorded observations.
