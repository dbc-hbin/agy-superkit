# Execution surfaces on AGY

Choose the cheapest installed engine that can answer exactly. Run a project-local
Python or Node script through native `run_command`, routed by
[code mode](../../code-mode/SKILL.md) when the workflow exposes that tool.
Follow its actual command/output/completion schema and batch related queries in
one process. Workflow tool orchestration does not create a persistent data kernel.

## Python

Probe packages in the selected existing interpreter before choosing an engine:

```python
import importlib.util
print({name: importlib.util.find_spec(name) is not None
       for name in ("duckdb", "polars", "pyarrow", "numpy", "matplotlib")})
```

Import only what the query needs. Reuse a DuckDB connection inside the script; direct
CSV/Parquet/JSON scans avoid eager loads. `.fetchall()` returns plain values; `.pl()` needs
Polars and pyarrow. Use `.df()` only when pandas is installed and the task needs it.
Keep Polars scans lazy until collection. Save charts as artifacts and inspect the actual image;
do not assume IPython, display hooks or cross-call variable persistence.

A resident kernel may be used only if the host explicitly advertises one with an appropriate
execution contract. Do not start a persistent kernel or daemon to imitate the source runtime.

## Node

Use an installed project package through an ordinary script, not an assumed Eval loader:

```js
import { DuckDBInstance } from "@duckdb/node-api";
const db = await DuckDBInstance.create(":memory:");
const conn = await db.connect();
const reader = await conn.runAndReadAll(
  "SELECT category, SUM(v) AS total FROM 'data.csv' GROUP BY 1"
);
console.log(reader.getRowObjects());
```

Confirm package resolution and cleanup APIs in its installed version. COUNT/SUM may return
BigInt; serialize as an exact string or a range-checked number. Node Polars does not guarantee
Python API parity. For small exact tasks, Python csv/json/statistics may avoid a dependency.

## Isolation and dependencies

Use an existing isolated environment for heavy or crash-prone work and the
[bundled CLI](../SKILL.md#cli-fallback) only when its prerequisites exist. Do not automatically
install packages, mutate an interpreter or download uv. If an engine is missing, complete
independent inspection and name the prerequisite. A missing engine does not justify an
approximate or invented result.
