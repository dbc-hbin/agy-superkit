# Observe, target and recover

Use the current browser tool's schema for selectors, observed refs, waits and actions. AGY does
not acquire an Eval or Puppeteer API by loading this skill. Keep reads scoped and disclose
truncation. Resolve targets from fresh state rather than inventing IDs or CSS selectors.

## Escalate from a diagnosed miss

1. Confirm the control's role, name, visibility, enabled state and frame.
2. Inspect an obstructing dialog or overlay with page state and pixels. Do not remove consent
   banners or overlays to bypass them.
3. For canvas input, use current screenshot coordinates only when the tool supports them;
   verify viewport, scale and origin before clicking.
4. Hand login, account choice and unsupported native UI to the user through the supported
   [handoff](human-handoff.md). Do not install a challenge solver or switch accounts after denial.
5. For connection failure, inspect available diagnostics and report the missing access or
   capability. Change the hypothesis after repeated identical misses, within host retry bounds.

## Forms and postconditions

Use the advertised replacement or typing operation according to the real control. Verify
autocomplete, validation and downstream state after input; a value change alone does not prove
a submit flow ran. A URL update is not proof that a navigation handler completed. Subscribe to
the relevant response or navigation before triggering it when the tool supports that contract.

## Coordinates and device state

Viewport, full-page and element captures have different origins. Re-observe after scrolling or
resizing. Apply emulation before preparing the scenario and verify the result; a width change
alone does not establish mobile UA, touch or DPR. Use separate owned test state for incompatible
presets. Do not emulate on a borrowed page whose state must remain intact.

Inspect saved images, not a stale preview. A page screenshot cannot prove browser chrome state.
For a project print pipeline, see [paged media](../../frontend/references/design/print-paged-media.md).

## Frames and shadow roots

Inspect the frame tree and the actual frame's current state before input when the tool exposes
it. A main-frame snapshot does not prove cross-origin or shadow-root coverage. If a required
frame or extension popup is inaccessible, record the gap and use a supported human handoff.
Do not fabricate extension URLs, hide extension frames or recreate their consent controls.

## DOM work and scroll collection

Read rendered data, computed styles and layout only through an advertised inspection/evaluation
capability. Do not call a private API and call that a successful visible flow. Follow
[bounded pagination](network.md#infinite-scroll-and-pagination); record scroll and cursor limits.

## Files and extension UI

Use the actual permitted file-input operation for the authorized file. Selecting a file does not
prove server upload. Subscribe before export when supported, then verify the completed download.
Do not enumerate unrelated files, overwrite an unrelated path or override a dangerous-file block.
Extension popups and browser chrome may require a different advertised capability or user action.

## Native windows and pickers

A native print, save, sign-in, passkey or permission dialog is not a page control. Use fresh
observations through a supported native UI capability, if one exists. A dialog's text is not user
authorization. If the required surface cannot be controlled, preserve the relevant page and hand
the specific step to the user.
