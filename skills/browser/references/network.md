# Network, response waits and QA evidence

Use only network and diagnostic operations advertised by the current browser integration.
This skill does not provide response-body access, interception, HAR or tracing. Record a missing
required operation explicitly; page data and source inspection prove different things.

## Passive request JSON

Prefer passive evidence from traffic the authorized page already fetched. Filter to the relevant
request, then verify status, MIME, schema, pagination and truncation. A response does not establish
completeness or authority by itself. Record capture boundaries and eviction when exposed.

Do not replay private endpoints, mutate requests or export account data merely because a URL
appeared in a log. Redact secret URLs, headers and bodies before sharing. Page-visible data is not
a wire response. Use a capable authorized connection for a claim that needs actual response bytes.

## Subscribe before the triggering action

If the native tool offers event waiters, establish the response, navigation or download wait
before the action using that tool's supported scheduling contract. Do not invent a callback or
run wrapper. Match the observed request method and identity, not only a broad URL substring.
Then verify the semantic success/error state; HTTP 200 can contain an application error.

If no event subscription is exposed, use supported bounded postcondition waits and available
request/server evidence. Report the exact ordering or response observation that remains unproved.
Do not add a browser compatibility runtime to fill the gap.

## Infinite scroll and pagination

Identify the real next control or scroll owner. Record observed request IDs/cursors and real item
keys, reconcile each batch, and stop at the requested count, observed end, repeated no progress
or the declared collection bound. Report partial coverage caused by history eviction, truncation
or inaccessible pages. Do not infer stable IDs or endpoint shapes from another site.

## Controlled request interception

Interception changes behavior and requires an authorized test boundary. Use it only when the
chosen native integration or existing project test harness supports it. Match narrowly, verify
the actual client postcondition, and remove only owned routes afterward. A stubbed response
cannot prove production success. Never change a borrowed session's routes or network policy as
hidden setup.

## Cursor-based console and error evidence

Capture a baseline before the action without clearing shared history. Use actual sequence
cursors when available; otherwise record timestamps and explicit coverage limits. Read the later
entries after the scenario settles. Retain separate error/console boundaries and overflow
metadata if exposed. An empty log with dropped entries or absent collection is not a clean pass.
Do not invent cursor fields or add a wrapper that pretends the backend provides them.

## HAR, Chromium traces and step records

HAR, performance traces, console logs and screenshots answer different questions. Start a
supported recording before the relevant action, choose only necessary authorized content,
and save to a task-owned path. Confirm relevant entries and completeness, not just file existence.
A shared browser may allow only one trace owner.

Record the action, expected state, actual response or source result, diagnostic entries,
before/after captures and tested backend. Stop each recording this task started even on failure.
Preserve the primary failure if cleanup also fails. Missing wire or trace coverage stays a gap;
do not relabel server logs or DOM data as a captured trace.

## Cookies and sessions

Use the exact authorized existing session for authenticated criteria. Do not export, decrypt,
copy or clear a live profile. Import state only from an explicitly authorized test artifact,
and do not assume tab-bound or device-bound sessions transfer. Clipboard access is a separate
capability; neither browser access nor this skill authorizes reading unrelated clipboard data.
