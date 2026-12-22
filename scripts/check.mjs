import { existsSync, readFileSync, readdirSync, realpathSync, statSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = realpathSync(resolve(dirname(fileURLToPath(import.meta.url)), '..'));
const errors = [];
const linkedMarkdown = new Set();
const checkedMarkdown = new Set();
const skills = `
  super superstack super-plan super-run super-research super-graph
  assess-change-impact audit-agent-guidance check-and-diagram-formal-models
  compare-approaches cross-review-code-changes debugging design-code-architecture
  eval-integrity hillclimb moonshot perf-issue programming refactor
  remove-redundant-code-comments review-work test-first-bug-fix trace-forensics
  verify-pull-requests create-formal-verification-skill create-personal-workflow-skill
  create-verification-skill maintain-formal-verification-skill maintain-verification-skill
  review-session-for-skill-improvements skill-authoring prevent-recurring-mistakes
  explain-design-rationale explain-how-code-works explain-last-reply-simply
  improve-task-prompt reframe-with-domain-terms restate-user-intent teach-system-concepts
  technical-writing unslop arena run-parallel-work-batch solve-open-ended-tasks
  log-work-decisions recap-current-session recap-session-video reconstruct-prior-work
  browser frontend data-scientist reflect-on-mnemopi-memory visual-qa visualize
  build-bot-webhook-ui code-mode agent-evals upstream-sync
`.trim().split(/\s+/);
const principles = `
  attack-the-premise validate-system-boundaries build-rerunnable-tools enforce-recurring-rules
  exhaust-the-design-space experience-first justify-measurements fix-root-causes
  design-core-structure-first guard-the-context-window prefer-smallest-complete-change
  make-operations-idempotent migrate-callers-then-delete-legacy-apis minimize-reader-load
  model-the-domain use-reversible-defaults converge-on-verified-target verify-at-real-consumer
  redesign-from-first-principles separate-before-serializing-shared-state
  sequence-verifiable-units subtract-before-you-add test-behavior-not-implementation
  type-system-discipline
`.trim().split(/\s+/).map((name) => `${name}.md`);

function fail(file, message, line) {
  errors.push(`${file}${line ? `:${line}` : ''}: ${message}`);
}

function inside(path) {
  const name = relative(root, path);
  return name !== '..' && !name.startsWith(`..${sep}`) && !isAbsolute(name);
}

function inventory(path, expected, select) {
  const actual = readdirSync(join(root, path), { withFileTypes: true }).filter(select).map((entry) => entry.name);
  for (const name of expected) if (!actual.includes(name)) fail(path, `missing ${name}`);
  for (const name of actual) if (!expected.includes(name)) fail(path, `unexpected ${name}`);
}

function visibleLines(text) {
  let fence;
  const lines = [];
  for (const [index, textLine] of text.split(/\r?\n/).entries()) {
    const marker = /^\s*(?:>\s*)*(?:(?:[-+*]|\d+[.)])\s+)?(`{3,}|~{3,})(.*)$/.exec(textLine);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length && !marker[2].trim()) fence = undefined;
    } else if (marker && (marker[1][0] !== '`' || !marker[2].includes('`'))) {
      fence = marker[1];
    } else {
      lines.push([index + 1, textLine]);
    }
  }
  return lines;
}

function checkDecisionTable(file, text) {
  // Preserve physical gaps: a fence or blank line ends the Markdown table.
  const lines = [];
  for (const [number, line] of visibleLines(text)) lines[number - 1] = line;
  const visible = lines.join('\n').replace(/<!--[\s\S]*?(?:-->|$)/g, comment => comment.replace(/[^\n]/g, ''));
  const section = visible.split(/^## Decision principles[ \t]*$/m)[1]?.split(/^#{1,6} /m)[0];
  const table = section?.split(/^\|\s*Reference\s*\|[^|\n]+\|[ \t]*\n\|[ \t]*:?-+:?[ \t]*\|[ \t]*:?-+:?[ \t]*\|[ \t]*\n/m)[1];
  if (!table) return fail(file, 'missing two-column table under Decision principles');

  const missing = new Set(principles);
  for (const row of table.split('\n')) {
    if (!row.startsWith('|')) break;
    const cells = /^\|\s*\[([^\]]+)\]\(principles\/([\w-]+\.md)\)[^|]*\|([^|]*)\|\s*$/.exec(row);
    if (!cells || !cells[1].trim() || !cells[3].trim()) {
      fail(file, 'each decision row needs a principle link and a nonempty criterion');
    } else if (!missing.delete(cells[2])) {
      fail(file, 'unknown or duplicate principle: ' + cells[2]);
    }
  }
  if (missing.size) fail(file, 'missing decision rows: ' + [...missing].join(', '));
}

function destination(text) {
  text = text.trimStart();
  if (text.startsWith('<')) return text.slice(1, text.indexOf('>'));
  let depth = 0;
  let index = 0;
  for (; index < text.length; index++) {
    const char = text[index];
    if (char === '\\') { index++; continue; }
    if (/\s/.test(char) && depth === 0) break;
    if (char === '(') depth++;
    if (char === ')' && depth-- === 0) break;
  }
  return text.slice(0, index);
}

function checkLink(file, line, raw) {
  if (!raw || raw.startsWith('#') || raw.startsWith('//')) return;
  const fileUrl = /^file:/i.test(raw);
  if (!fileUrl && /^[a-z][a-z\d+.-]*:/i.test(raw)) return;
  const target = decodeURIComponent(raw.split(/[?#]/, 1)[0]).replace(/\\([\\()[\]<> ])/g, '$1');
  // Explicit template variables and path/to examples are not package assets.
  if (/<[^<>]+>|\$\{[^}]+\}|\{\{[^}]+\}\}|(?:^|\/)path\/to(?:\/|$)/.test(target)) return;
  const path = fileUrl ? fileURLToPath(raw) : resolve(dirname(join(root, file)), target);
  if (!inside(path)) return fail(file, `local link escapes the package: ${raw}`, line);
  if (!existsSync(path)) return fail(file, `local link does not exist: ${raw}`, line);
  if (!inside(realpathSync(path))) return fail(file, `local link resolves outside the package: ${raw}`, line);
  if (statSync(path).isFile() && /\.md$/i.test(path)) linkedMarkdown.add(relative(root, path));
}

function checkMarkdown(file) {
  checkedMarkdown.add(file);
  const text = readFileSync(join(root, file), 'utf8');
  if (!file.endsWith('/ATTRIBUTION.md')) {
    // Procedures can put tool instructions inside fenced examples too.
    for (const match of text.matchAll(/\b(?:skill|help|local|agent|proc|history|session|cfg|omp):\/\/[^\s\x60"'<>()[\]{}]*/gi)) {
      const uri = match[0].replace(/[.,;:!?]$/, '');
      if (file !== 'skills/moonshot/references/omp-lane.md' || uri !== 'skill://moonshot') {
        fail(file, `unsupported active URI ${match[0]}`, text.slice(0, match.index).split('\n').length);
      }
    }
  }
  for (const [line, value] of visibleLines(text)) {
    const prose = value.replace(/(`+).*?\1/g, '');
    for (const match of prose.matchAll(/!?\[[^\]\n]*\]\(/g)) {
      checkLink(file, line, destination(prose.slice(match.index + match[0].length)));
    }
    const reference = /^\s{0,3}\[[^\]]+\]:\s*(.*)$/.exec(prose);
    if (reference) checkLink(file, line, destination(reference[1]));
  }
  return text;
}

try {
  const cli = process.env.AGY_SUPERKIT_CLI || 'agy';
  const result = spawnSync(cli, ['plugin', 'validate', '--json', root], {
    encoding: 'utf8', timeout: 30_000, maxBuffer: 2 * 1024 * 1024,
  });
  if (result.error) throw result.error;
  const native = JSON.parse(result.stdout);
  if (result.status !== 0) fail('native validator', `exit ${result.status}${result.stderr ? `: ${result.stderr.trim()}` : ''}`);
  const expected = { agents: 0, hooks: 1, mcpServers: 0, rules: 1, sidecars: 0, skills: skills.length };
  for (const [component, count] of Object.entries(expected)) {
    if (native.components?.[component] !== count) fail('native validator', `${component}: expected ${count}, received ${native.components?.[component]}`);
  }
  if (!Array.isArray(native.findings)) throw new Error('Native validator did not return findings');
  for (const finding of native.findings) {
    // Root AGENTS.md is the documented contributor guide; runtime rules live in rules/.
    const contributorGuide = finding.severity === 'warning' && finding.file === 'AGENTS.md'
      && finding.message === 'never loaded: plugins load rules only from rules/. Move it to rules/AGENTS.md';
    if (!contributorGuide && finding.severity !== 'note') fail(finding.file || 'native validator', `${finding.severity}: ${finding.message}`);
  }

  for (const name of ['agents', 'prompts', 'src']) if (existsSync(join(root, name))) fail(name, 'must not ship in the native plugin');
  const hooks = JSON.parse(readFileSync(join(root, 'hooks.json'), 'utf8'));
  const group = hooks['superkit-turn-entry'];
  const handlers = group?.PreInvocation;
  if (Object.keys(hooks).length !== 1 || !Array.isArray(handlers) || handlers.length !== 1 ||
      Object.keys(group).length !== 1 || handlers[0]?.type !== 'command' ||
      handlers[0].command !== 'node ./scripts/turn-entry.mjs' || !Number.isInteger(handlers[0].timeout) ||
      handlers[0].timeout <= 0 || !statSync(join(root, 'scripts/turn-entry.mjs')).isFile()) {
    fail('hooks.json', 'expected only the bounded native PreInvocation turn reminder');
  }
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
  for (const field of ['dependencies', 'devDependencies', 'optionalDependencies', 'peerDependencies']) {
    for (const name of Object.keys(pkg[field] || {})) {
      if (/^(?:@oh-my-pi\/|@mariozechner\/pi-|omp-superkit$|oh-my-pi$)/.test(name)) fail('package.json', `OMP dependency ${name}`);
    }
  }
  if ('omp' in pkg) fail('package.json', 'OMP extension configuration must not ship');

  inventory('skills', skills, (entry) => entry.isDirectory() || entry.isSymbolicLink());
  inventory('skills/superstack/references/principles', principles, (entry) => entry.isFile() && entry.name.endsWith('.md'));
  const design = 'skills/frontend/references/design';
  const index = readFileSync(join(root, design, '_INDEX.md'), 'utf8');
  // The first column lists local files as code spans, not Markdown links.
  const references = ['README.md', '_INDEX.md'];
  for (const [, row] of visibleLines(index)) {
    const match = /^\|\s*`([^`/]+\.md)`\s*\|/.exec(row);
    if (match) references.push(match[1]);
  }
  inventory(design, references, (entry) => entry.isFile() && entry.name.endsWith('.md'));
  const catalog = 'skills/superstack/references/pstack-catalog.md';
  checkDecisionTable(catalog, readFileSync(join(root, catalog), 'utf8'));
  for (const name of skills) {
    const file = `skills/${name}/SKILL.md`;
    if (!existsSync(join(root, file))) { fail(file, 'missing native entry'); continue; }
    if (!statSync(join(root, file)).isFile() || !inside(realpathSync(join(root, file)))) { fail(file, 'entry must be a file inside the package'); continue; }
    const text = checkMarkdown(file);
    const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(text)?.[1] || '';
    const declaredName = /^name:\s*(['"]?)([a-z0-9-]+)\1\s*(?:#.*)?$/m.exec(frontmatter)?.[2];
    if (declaredName !== name) fail(file, `frontmatter name must be ${name}`);
    if (!/^disable-model-invocation:\s*true\s*(?:#.*)?$/m.test(frontmatter)) fail(file, 'explicit-only invocation must be preserved');
  }
  for (const file of ['rules/AGENTS.md', 'skills/super/references/agy-contract.md', 'skills/moonshot/references/omp-lane.md', 'README.md', 'README.ko.md']) checkMarkdown(file);
  for (const file of linkedMarkdown) if (!checkedMarkdown.has(file)) checkMarkdown(file);
} catch (error) {
  errors.push(error.message);
}

if (errors.length) {
  console.error(`Package check failed (${errors.length}):\n${errors.map((message) => `- ${message}`).join('\n')}`);
  process.exitCode = 1;
} else {
  console.log(`Package check passed: native AGY validation; ${skills.length} skills; ${principles.length} principles; 1 rule; 1 PreInvocation hook; no agents, MCP servers or sidecars.`);
  console.log(`Active entry names, explicit invocation and local links through ${linkedMarkdown.size} referenced Markdown files are valid. Root AGENTS.md is contributor guidance only.`);
}
