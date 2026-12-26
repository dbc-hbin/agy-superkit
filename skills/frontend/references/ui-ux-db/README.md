# Local UI/UX research database

AGY Superkit bundles the [UI/UX Pro Max database](../../ATTRIBUTION.md#3-uiux-pro-max--design-intelligence-skill-next-level-builder--ui-ux-db) ready to search. No build or source checkout is required. The search scripts use only the Python standard library. The frontend skill owns design decisions. Check each result against the project's identity, domain, and platform.

Resolve `DB_DIR` to this directory.

```bash
python3 -B "$DB_DIR/scripts/search.py" "wellness calm typography" --domain typography
python3 -B "$DB_DIR/scripts/search.py" "keyboard focus" --stack swiftui
python3 -B "$DB_DIR/scripts/search.py" "analytics dashboard" --design-system -p "Project"
```

Use one dominant intent, 2-5 meaningful terms, and a relevant constraint. New product direction may use `--design-system`; targeted fixes use `--domain`; known stacks use `--stack`. Check `search.py --help` for supported domains and stacks. Use native stack searches only when the project uses that stack. Empty or mismatched results warrant one focused rewrite or direct platform research. [Native workflow](../native/workflow.md) owns native implementation.

A missing or unreadable required data file makes the CLI exit nonzero. Check stderr and the `error` field in JSON mode before using results.

Master-plus-overrides persistence is optional explicit project output, not an automatic write to the skill installation. Inherit existing MASTER/page overrides and DESIGN.md; persist only when requested or needed in the authorized project. Project and page names now retain Unicode letters and combining marks. Before saving, check for earlier files under `default` or a shortened name. The tool does not move them automatically.

Search output is research, not a replacement for token extraction, real rendering or accessibility verification. The generated [quick reference](references/quick-reference.md) provides supporting guidance. Use the native toolkit's units and conventions when they differ.
