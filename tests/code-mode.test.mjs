import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const script = fileURLToPath(new URL('../skills/code-mode/scripts/review.py', import.meta.url));

// Native globals are fakes; this checks the shipped script, not live AGY support.
const harness = String.raw`
import ast, asyncio, json, pathlib, sys
case = json.load(sys.stdin)
calls, events, logs, phases = [], [], [], []

async def agent(prompt, **options):
    index = len(calls)
    calls.append({"prompt": prompt, "options": options})
    events.append(["start", index])
    if case.get("failAt") == index:
        raise PermissionError("native permission denied")
    await asyncio.sleep(0)
    events.append(["finish", index])
    return {
        "status": "blocked" if case.get("blockedAt") == index else "reviewed",
        "summary": "review " + str(index),
        "findings": [],
        "evidence": ["source " + str(index)],
    }

async def parallel(items, fn):
    return await asyncio.gather(*(fn(item) for item in items))

async def pipeline(items, fn):
    return [await fn(item) for item in items]

async def main():
    scope = {
        "args": case["args"], "agent": agent, "parallel": parallel,
        "pipeline": pipeline, "phase": phases.append, "log": logs.append,
    }
    result = {}
    try:
        code = compile(pathlib.Path(sys.argv[1]).read_text(), sys.argv[1],
                       "exec", flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT)
        await eval(code, scope)
    except Exception as error:
        result["error"] = {"type": type(error).__name__, "message": str(error)}
    result.update(calls=calls, events=events, phases=phases,
                  logs=[json.loads(entry) for entry in logs])
    print(json.dumps(result))

asyncio.run(main())
`;

function run(args, options = {}) {
  const result = spawnSync('python3', ['-c', harness, script], {
    input: JSON.stringify({ args, ...options }), encoding: 'utf8', timeout: 10_000,
  });
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

test('native review script preserves scope, ordering and observable failure', () => {
  const args = { task: 'Review cancellation handling', items: ['src/한글 file.py', 'src/worker.py'] };
  const concurrent = run(args, { blockedAt: 1 });
  assert.equal(concurrent.error, undefined);
  assert.deepEqual(concurrent.phases, ['Review']);
  assert.deepEqual(concurrent.events, [['start', 0], ['start', 1], ['finish', 0], ['finish', 1]]);
  assert.deepEqual(concurrent.logs.map(({ target }) => target), args.items);
  assert.deepEqual(concurrent.logs.map(({ report }) => report.status), ['reviewed', 'blocked']);
  for (const call of concurrent.calls) {
    assert.deepEqual(Object.keys(call.options).sort(), ['role', 'schema', 'type_name']);
    assert.equal(call.options.type_name, 'research');
    assert.deepEqual(call.options.schema.required, ['status', 'summary', 'findings', 'evidence']);
    assert.equal(call.options.schema.additionalProperties, false);
    assert.match(call.prompt, /read-only review/);
    assert.match(call.prompt, /Review cancellation handling/);
  }
  assert.ok(concurrent.calls[0].prompt.includes(JSON.stringify(args.items[0])));

  const sequential = run({ ...args, mode: 'pipeline' });
  assert.deepEqual(sequential.events, [['start', 0], ['finish', 0], ['start', 1], ['finish', 1]]);
  assert.deepEqual(sequential.logs.map(({ target }) => target), args.items);

  for (const invalid of [
    { ...args, task: ' ' }, { ...args, items: [] },
    { ...args, items: [' '] }, { ...args, items: ['ok', 7] },
    { ...args, items: Array(33).fill('target') }, { ...args, mode: 'eval' },
  ]) {
    const rejected = run(invalid);
    assert.equal(rejected.error.type, 'ValueError');
    assert.deepEqual(rejected.calls, []);
  }

  const denied = run({ ...args, mode: 'pipeline' }, { failAt: 0 });
  assert.deepEqual(denied.error, { type: 'PermissionError', message: 'native permission denied' });
  assert.equal(denied.calls.length, 1);
  assert.deepEqual(denied.logs, []);
});
