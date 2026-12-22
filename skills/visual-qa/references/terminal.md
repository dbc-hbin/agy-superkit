# TUI

1. Capture the running TUI in a real terminal via the [native capture route](browser-setup.md#native-or-unsupported-browser), with actual PTY input, resize and true-color/CJK glyphs. An existing real xterm.js browser renderer can instead use the [advertised browser route](browser-setup.md#native-browser-prerequisite). The upstream repository-only web-terminal capture script is not present and is not required here; do not copy or invent that command. Save the rendered screenshot plus terminal columns/rows, font, DPR, locale, input/state, source revision and cleanup receipt. Raw ANSI/plain text may supplement but never replace rendered TUI proof. If no real terminal renderer can be captured, mark this a capability blocker. Window chrome is acceptable only in native terminal evidence, clearly distinguished from page-only web evidence.

2. Run the width check on the produced text and keep the JSON:

```
node "$SKILL_DIR/scripts/visual-qa.mjs" tui-check doc/evidence/<slug>/terminal.txt --cols <N>
```

Key fields: `maxWidth`, `expectedColumns`, `overflowLines[]`, `borderMisaligned`, `wideCharColumns[]`, `hasAnsi`.

This JSON is REFERENCE evidence to aim the reviewers. It is not the verdict by itself.

Illustrative output (locked field names):

```json
{
  "command": "tui-check",
  "expectedColumns": 80,
  "lineCount": 24,
  "lineWidths": [80, 80, 82, 80],
  "maxWidth": 82,
  "overflowLines": [ { "line": 3, "width": 82 } ],
  "borderMisaligned": true,
  "wideCharColumns": [12, 13],
  "hasAnsi": false,
  "summary": "Line 3 overflows 80 cols by 2; borders misaligned at wide-char columns 12-13."
}
```
