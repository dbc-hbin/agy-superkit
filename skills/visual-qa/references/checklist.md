## The checklist - every item PASS, FAIL, UNVERIFIED or N/A

This is the platform baseline, distilled from Apple's Human Interface Guidelines and the `frontend` skill's visually checkable rules. Run it yourself on the capture matrix before dispatching and fix what you can; then both reviewers run it again independently (Pass A owns sections G-J, Pass B owns A-F). Name the capture that supports an observed verdict. Use N/A only when the criterion or case does not apply to the scoped surface; a reachable condition without sufficient evidence is UNVERIFIED, not N/A. H12-H19 use [state and flow evidence](state-and-flow.md) when applicable. `(mac)` marks macOS desktop items, `(phone)` marks items judged on the 390 captures; unmarked items apply everywhere.

For A3, A13, B8, E7, F8 and F9, read the bundled [craft floor](../../frontend/references/perfection/craft-floor.md) for the criteria and attribution; use the QA scope below.

**A. Layout and alignment**
- A1 Content is anchored by intent, centred or on the layout grid; nothing sits in the top-left of an otherwise empty canvas.
- A2 Backgrounds and scrolling layouts run full-bleed to the display edges; no stray inset margin.
- A3 Margins are symmetric; check rendered prose against the craft floor's body measure.
- A4 (phone) Safe areas respected: bars and content inset for the home indicator, notch and status bar.
- A5 (phone) Scrollbars are overlay; no reserved right-hand gutter.
- A6 One scroll owner per region, no nested same-direction scrolling; a sticky or floating bar stays legible over whatever scrolls under it.
- A7 Elements align to shared edges; gaps come from the spacing scale.
- A8 Related items are visibly grouped; controls have clear space around them and between each other.
- A9 One readable column at 390 with no horizontal scroll of primary content; nothing clips or overlaps at 1440/1920 or under empty, long-label and unbroken-string content.
- A10 Content that continues out of view shows a cue (partial item, fade, chevron).
- A11 (mac) Nothing important lives only at the window's bottom edge; the minimum window size keeps toolbar and content legible; the sidebar collapses when the window narrows.
- A13 Check the craft floor's heading and group spacing ratios using computed values.

**B. Hierarchy**
- B1 One primary action per view, in the prominent style (accent on its background, not its glyph); peers differ by style, never by size.
- B2 Destructive actions carry the destructive style and are never the default (Enter) action; Cancel is never the default either.
- B3 Every screen or window has a plain title that says what it is - not the app name; a toolbar title stays around 15 characters.
- B4 The most important content sits top/leading in reading order; secondary detail does not crowd it.
- B5 One or two accents per screen; toolbars and tab bars stay monochrome over colourful content; nothing decorative carries accent.
- B6 Type hierarchy comes from weight, size and colour, holds in both themes, and uses at most two typefaces.
- B8 Check the craft floor's heading steps, body-role distinctions, display size limit and minimum tracking using computed values. If the brief's chosen style route sets a display scale or tracking, check that value instead of the corresponding default.

**C. Text and copy**
- C1 Body text is at least 17 pt-equivalent at 390 (15 pt for secondary text) and 14 px on desktop; no thin weights at small sizes.
- C2 No raw machine text where a sentence belongs: ISO timestamps, internal ids, enum or engine strings; times are relative and local.
- C3 Action labels are outcome verbs, tab and segment labels are nouns, one capitalization style throughout; "OK" is never the default on a question; (mac) actions that need more input end with an ellipsis.
- C4 Truncation and wrapping are designed: ellipsis or wrap, never clipped glyphs or descenders, no overlap at large text sizes or 200% zoom; no heading wraps to four lines.
- C5 CJK text breaks naturally: no orphaned particle or ending, no clause split from its predicate, no broken citation string (Pass B carries the examples).
- C6 Empty states and errors say what happened and what to do next, next to the point of failure, without blame.
- C7 Every text field has a visible label; the placeholder shows the expected format and is never the only label.
- C8 Useful label text (ids, errors, addresses, paths) is selectable.

**D. Touch and pointer targets**
- D1 Touch targets are at least 44x44 pt with 8-12 pt between neighbours; pointer targets are padded about 10 px beyond the glyph.
- D2 (phone) Tab bar: about 49 pt plus the safe area, icon above a one-word label, every tab visible, the active tab matches the route, no tab disabled or hidden.
- D3 Toolbar: at most three groups, standard back and close glyphs, one prominent primary action at the trailing end, text-labelled actions kept apart from glyph actions.
- D4 Adjacent bar buttons have continuous hit areas.

**E. Contrast, colour and themes**
- E1 Light and dark both render correctly, captured as a pair; no light-only asset glows in dark; icons legible in both.
- E2 WCAG AA in both themes: 4.5:1 for body text, 3:1 for large text, icons and control edges, including placeholder and disabled states.
- E3 Nothing is carried by colour alone: status colour pairs with a glyph, label or shape; focus is not colour-only.
- E4 One colour never means two things; status colours are consistent across the surface.
- E5 Translucent surfaces keep text legible over any scrolled content: blur or vibrancy, not a plain alpha fill.
- E6 The theme follows the system; an in-app theme control also offers "system".
- E7 Check the craft floor's tint and shadow rules.

**F. Consistency and brand**
- F1 One icon set with one stroke, weight and size; icon weight matches adjacent text; no emoji used as an icon.
- F2 Spacing and radii come from the token scales; nested corners are concentric.
- F3 A shared component looks the same on every surface that uses it; the fix is verified on every sibling route or app that shares it.
- F4 The owner's brand elements (logo, wordmark, stage badge) are present and untouched; nothing else carries branding - no persistent logo in content space, no branding-only launch screen.
- F5 Selected or active state is a wash plus a glyph; focus is a focus-visible ring on fields and a row highlight in lists; no coloured accent side-border marks state.
- F6 Standard glyphs for standard actions (share, close, back, search, more) in their standard places.
- F7 Windows, sheets and popovers use system shapes; one sheet or popover at a time; a popover's arrow points at its source; only an alert may appear over a popover.
- F8 (web) Use the craft floor's browser-surface list to check palette styling instead of browser defaults in both themes. Prove selection and field focus where present in the applicable captures.
- F9 Check the craft floor's generated scaffolds. One the brief or its chosen route asked for, recorded as such, passes.

**G. Motion and feedback**
- G1 Every animation has a cause - an interaction, a state change, an arrival; no motion on non-interactive elements, no hover that changes nothing, no permanent loop.
- G2 Transitions keep identity: a surface that resizes or moves animates from its old geometry to the new; exit mirrors entry; nothing reflows under the pointer.
- G3 Motion is interruptible and never gates input: mid-animation input retargets smoothly and never snaps; nobody waits for an animation to act.
- G4 Under `prefers-reduced-motion`, positional, scale and depth motion becomes a cross-fade; fades, progress and gesture tracking stay; blur never animates.
- G5 A press is acknowledged in the same frame; a spinner appears only past about one second; progress moves at an even pace, never swaps spinner for bar, never front-loads to 90%.
- G6 No layout shift after load; the first paint is the real first screen, not a branded splash.
- G7 No flashing or strobing; no slow (~0.2 Hz) oscillation on viewport-filling motion; motion never blocks reading.

**H. States**
- H1 Every view has empty, loading, error and offline states; the empty state offers the next action.
- H2 Loading shows something at once (placeholder or skeleton); a spinner only for waits past about one second, with a short specific description; an indicator that stops moving is a FAIL.
- H3 Failure is reported next to the object with its cause; success is shown by the changed state; a toast only for outcomes not visible in place; no alert for routine or undoable actions and none at launch.
- H4 Alerts: the title states the situation, the message is at most two short sentences, buttons are outcome verbs (not "OK"), Cancel is present whenever a destructive option exists, the destructive option is styled so, and the alert never scrolls.
- H5 Every control shows hover (pointer), pressed, focused and disabled states; disabled is dimmed but legible; a toggle's on and off differ by more than colour.
- H6 Sheets and modals: one at a time; always a visible way out (Cancel or Back beside Done); a grabber on resizable sheets; unsaved changes are confirmed before dismissal.
- H7 Long operations are cancellable when safe; a cancel with consequences warns first.
- H8 Permission and consent requests appear in context, not at launch unless core; a pre-prompt screen has one button that opens the system prompt and no exit that dodges it; the purpose text says what the data is for.
- H9 Sign-in is deferred until needed and its benefit stated; the auth method is named ("Sign in with GitHub", not "Sign in"); no license text in onboarding; password fields are masked and never pre-filled.
- H10 Search, when present: one search location, scope visible in the placeholder or a scope bar, recents or suggestions offered.
- H11 Settings, when present: labels say what ON does; system-wide settings are not duplicated; (mac) the settings window title names the visible pane.
- H12 A pending read honestly shows loading; a pending, failed or expired read never claims empty, zero, signed out or "none". After a retryable failure or deadline, show what happened and offer an appropriate recovery action.
- H13 At settlement the affected regions agree (header, row, badge, count, control, notice), and stale pending/error/notice/form UI clears as specified.
- H14 A held operation reaches success, failure, or a deadline with a way out; it cannot spin forever.
- H15 After switching targets, a late result from A cannot replace B's data, selection, dialog or error.
- H16 Persisted or restored results, state and usable controls survive the supported re-entry paths; discarded state stays discarded.
- H17 Suppress duplicates while the original request is pending. Where retry applies, it sends one new attempt only after the original request definitively failed; reconcile an uncertain write outcome first. Leaving mid-flight does not silently lose work.
- H18 Preserve the specified selection, input, focus, scroll and working-region geometry before, during and after a refetch or transition, except for deliberate changes.
- H19 On a first-use walk of the changed flow, each step exposes a findable next action whose label predicts its outcome; it responds and makes the result clear.

**I. Keyboard and accessibility**
- I1 A visible focus ring on every interactive element; focus order equals reading order; focus never moves without user action and never lands on a destructive or approve action by default.
- I2 Escape closes the topmost modal, popover or menu; Enter triggers the non-destructive default; standard shortcuts are not overridden (Cmd-, opens settings, Cmd-Z undoes).
- I3 Accessibility tree: inputs are named, icon-only controls have a name and a tooltip, meaningful images are described, landmarks exist.
- I4 Every gesture has a control alternative: a swipe-dismissed sheet also has a close control, swipe actions also live in a menu.
- I5 Autoplaying media shows pause and stop controls; no auto-play audio.

**J. Platform specifics**
- J1 (mac) System window chrome; every toolbar action also exists in the menu bar; Cmd-, opens settings titled by pane; 1 pt split-view dividers; sortable column headers where values exist; hover-revealed controls appear after hover intent and leave with the pointer.
- J2 (phone) No popover in compact width (a sheet instead); a large title collapses on scroll when used; `inputmode` matches the data (numeric, email, URL).
