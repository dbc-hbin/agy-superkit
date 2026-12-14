# Browser capture on AGY

Use advertised web-reading tools for static sources and the [native capture route](#native-or-unsupported-browser)
for desktop and terminal surfaces.

## Native browser prerequisite

Read [browser](../../browser/SKILL.md) and the current session's browser tool descriptions.
A native or explicitly configured integration must expose the operations each required row needs.
This plugin does not provide an Eval prelude, relay, CDP connector or browser runtime. A missing
capture, image-inspection or authenticated-session capability is `blocked_capability`.

Follow [lifecycle](../../browser/references/lifecycle.md) and record the actual backend.
A new page does not prove profile isolation. Authenticated rows need the exact authorized session;
do not clone profiles, extract cookies, erase user state or replace them with a public page.
Do not install or enable a backend as hidden setup.

## Applicable web matrix

The caller owns scope: use 390/1440/1920, light/dark, top/end and motion variants only when its
acceptance matrix requires them. Match reference and actual state for each required pair.

Apply supported viewport/media settings before preparing the scenario. Match required DPR,
touch, UA and theme; a width change alone is not a device simulation. Re-establish state after
a reload and serialize conflicting shared settings. Chromium emulation does not prove Safari.

Wait for actual readiness, fonts and image decoding; record failures. Read back viewport, DPR,
theme, motion and touch where the tool allows, and record missing verification. For frames,
inspect the actual frame's state rather than inferring it from the parent page.

Capture top/end views where required; full-page images supplement them. Scroll the actual owner
and wait for a real settled state. Capture required motion at rest, a driven midpoint and settlement,
with reduced-motion and interruption cases when applicable. A delayed still is not motion proof.

Record page/state, viewport, image dimensions, DPR, theme, scroll, input/build identity, timestamp
and artifact signature. Inspect actual saved image pixels through an advertised image-capable tool.
Keep original captures; do not resize them to force a comparison pass.

## Console, network and action evidence

Use [behaviour evidence](behaviour-evidence.md) for Held, Failed, Switch and other flow cases.
Drive the real control and record effects before, during and after the action. A test route or
fixture requires an existing authorized boundary; never manufacture success in a borrowed session.

Use only the browser integration's supported request-hold/interception contract or an existing
project test harness. Preserve route ownership and clean up only the routes installed by this task.
Do not assume Puppeteer methods or cooperative interception priorities exist in AGY.

Follow the [diagnostic baseline procedure](../../browser/references/network.md#cursor-based-console-and-error-evidence)
and [network evidence](../../browser/references/network.md#har-chromium-traces-and-step-records).
Record truncation, eviction and missing capability. Page-readable data is not a HAR body, and a
clean DOM snapshot does not establish a clean console.

## Native or unsupported browser

Use an advertised native UI tool or an already configured project/device test route for the actual
app or terminal. Inspect the exact current window/device before acting. Use supported geometry
controls or report the missing capability; native window bounds are not browser emulation.
Record the capture dimensions and relevant device/window state. Native chrome can be present in
app/terminal evidence; web evidence must show the page, not browser chrome.

## Delivery and cleanup

Keep requested artifacts and relevant deliverable tabs. Stop only owned captures, processes and
fixture servers. Restore only temporary settings this task changed, following the actual tool's
release semantics. Missing access, renderer, emulation or image inspection is a prerequisite,
never a pass.
