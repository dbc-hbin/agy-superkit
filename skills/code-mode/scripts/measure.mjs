import { readFileSync } from 'node:fs';

const counts = [
  'routed', 'direct', 'batches', 'calls', 'rawBytes', 'projectedBytes',
  'turns', 'failures', 'retries',
];
const tokenParts = ['input_tokens', 'output_tokens', 'cache_read_tokens'];
const countsWithUsage = [...counts, ...tokenParts, 'total_tokens', 'budgetExceeded'];

class EvidenceError extends Error {}

function parseTask(line, number, seen) {
  function reject(reason) {
    throw new EvidenceError(`Line ${number}: ${reason}`);
  }

  let row;
  try {
    row = JSON.parse(line);
  } catch (error) {
    if (error instanceof SyntaxError) reject('invalid JSON');
    throw error;
  }
  // JSON.parse overwrites duplicate keys and can round fractions to integers.
  // This flat schema has no colons in strings and uses decimal integer literals.
  if (!row || typeof row !== 'object' || Array.isArray(row)) reject('expected a task object');
  const hasUsage = Object.hasOwn(row, 'total_tokens');
  const fields = hasUsage ? countsWithUsage : counts;
  if (Object.keys(row).length !== fields.length + 2 ||
      line.split(':').length - 1 !== fields.length + 2) {
    reject('expected exactly the documented fields, once each');
  }
  if (/:\s*(?:-|\d+[.eE])/.test(line)) reject('use unsigned decimal integers for counts and task IDs');
  if (!Number.isSafeInteger(row.task) || row.task < 1 || seen.has(row.task)) {
    reject('task must be a unique positive safe integer');
  }
  if (!['verified', 'failed', 'incomplete'].includes(row.outcome)) {
    reject('expected verified, failed or incomplete outcome');
  }
  for (const field of fields) {
    const value = row[field];
    if (value !== null && (!Number.isSafeInteger(value) || value < 0)) {
      reject(`${field} must be a nonnegative safe integer or null`);
    }
  }
  if (hasUsage) {
    if (row.budgetExceeded > 1) reject('budgetExceeded must be 0, 1 or null');
    const parts = tokenParts.map(field => row[field]);
    const known = sum(parts.filter(value => value !== null));
    if (row.batches === 0 && (known > 0 || row.total_tokens > 0 || row.budgetExceeded === 1)) {
      reject('workflow tokens and budget breaches require a workflow batch');
    }
    if (row.total_tokens !== null &&
        (known > row.total_tokens || (!parts.includes(null) && known !== row.total_tokens))) {
      reject('total_tokens must include input, output and cache reads');
    }
  }
  const { routed, direct, calls, batches, rawBytes, projectedBytes, failures, retries } = row;
  if (calls !== null && routed !== null && routed > calls) reject('routed exceeds calls');
  if (batches === 0 && calls > 0) reject('calls require a workflow batch');
  if ((batches === 0 || calls === 0) && (routed > 0 || rawBytes > 0 || projectedBytes > 0)) {
    reject('routed operations and payloads require workflow calls');
  }
  if (failures !== null && retries > failures) reject('retries exceed failures');
  if (batches !== null && direct !== null && (batches === 0 || calls !== null)) {
    const toolAttempts = direct + (batches === 0 ? 0 : calls);
    // A workflow submission and its first tool call are both initial attempts.
    const maxRetries = Math.max(0, batches - 1) + Math.max(0, toolAttempts - 1);
    if (failures > batches + toolAttempts || retries > maxRetries) {
      reject('failures or retries inconsistent with observed attempts');
    }
  }
  seen.add(row.task);
  return row;
}

function sum(values) {
  const total = values.reduce((a, b) => b === null ? a : a + b, 0);
  if (!Number.isSafeInteger(total)) throw new EvidenceError('Count total exceeds safe integer range');
  return values.includes(null) ? null : total;
}

function compare(row) {
  const eligible = sum([row.routed, row.direct]);
  const byteReduction = row.rawBytes === null || row.projectedBytes === null
    ? null : row.rawBytes - row.projectedBytes;
  return {
    ...row,
    eligible,
    routedShare: eligible ? row.routed / eligible : null,
    callsPerBatch: row.batches && row.calls !== null ? row.calls / row.batches : null,
    byteReduction,
    byteReductionShare: row.rawBytes && byteReduction !== null ? byteReduction / row.rawBytes : null,
  };
}

function summarize(text) {
  const seen = new Set();
  const lines = text.split(/\r?\n/);
  if (lines.at(-1) === '') lines.pop();
  if (!lines.length) throw new EvidenceError('Expected at least one task');
  const tasks = lines.map((line, i) => parseTask(line, i + 1, seen));
  const hasUsage = tasks.some(row => Object.hasOwn(row, 'total_tokens'));
  const fields = hasUsage ? countsWithUsage : counts;
  const totals = Object.fromEntries(fields.map(field => [field, sum(tasks.map(row => row[field] ?? null))]));
  const verified = tasks.filter(row => row.outcome === 'verified').length;
  return {
    attempts: tasks.length,
    verified,
    successRate: verified / tasks.length,
    ...(hasUsage && {
      budgetExceededRate: totals.budgetExceeded === null ? null : totals.budgetExceeded / tasks.length,
      tokensPerVerifiedSuccess: verified && totals.total_tokens !== null ? totals.total_tokens / verified : null,
    }),
    totals: compare(totals),
    tasks: tasks.map(compare),
  };
}

try {
  const [, , input] = process.argv;
  if (process.argv.length !== 3) {
    throw new EvidenceError('Usage: node skills/code-mode/scripts/measure.mjs <evidence.jsonl|->');
  }
  const text = readFileSync(input === '-' ? 0 : input, 'utf8');
  console.log(JSON.stringify(summarize(text), null, 2));
} catch (error) {
  console.error(error instanceof EvidenceError ? error.message : 'Could not process evidence');
  process.exitCode = 1;
}
