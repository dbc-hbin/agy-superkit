import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const aliases = new Map([
  ['슈퍼스택', 'superstack'], ['문샷', 'moonshot'], ['코드모드', 'code-mode'],
  ['슈퍼플랜', 'super-plan'], ['슈퍼런', 'super-run'],
  ['슈퍼리서치', 'super-research'], ['슈퍼그래프', 'super-graph'],
]);

// Only recognize a leading, explicit method request. Leave mentions, questions,
// quoted instructions and open-ended interpretation to the native turn rule.
function selection(input) {
  const text = input.trim().toLowerCase();
  if (!text || /[\r\n?？]/.test(text)) return;
  const english = /^(?:please +)?(use|apply|skip|do not use|don['’]t use) +(?:the +)?([a-z][a-z0-9-]*)(?: +skill)?(.*)$/.exec(text);
  if (english) {
    const [, verb, name, rest] = english;
    if (!/^(?:[.!]?|[:,] +.+| +(?:to|for|on|when|and) +.+)$/.test(rest) ||
        /\b(?:but|instead|except|unless|without|not|don['’]t)\b/.test(rest)) return;
    return { name, skip: verb !== 'use' && verb !== 'apply' };
  }

  const request = text.replace(/^이번(?:에는|엔|만| +[가-힣]+에(?:만|는|서|서는)?) +/, '')
    .replace(/[.!]$/, '');
  const korean = /^([a-z][a-z0-9-]*|[가-힣]+?)(?: *스킬)?(?:(을|를|으로|로) *| +)(.+)$/.exec(request);
  if (!korean) return;
  const [, label, particle, action] = korean;
  const name = aliases.get(label) ?? label;
  if (/^(?:(?:쓰|사용하|적용하)지 *마(?:세요|라)?|빼줘|제외해 *줘)$/.test(action)) {
    return { name, skip: true };
  }
  const method = particle === '으로' || particle === '로';
  const verb = action.replace(/ *(?:줘|주세요|봐)$/, '');
  if (/^(써|사용해|적용해)$/.test(verb) ||
      (method && /^(분석해|비교해|검토해|리뷰해|조사해|진행해|작업해|고쳐)$/.test(verb))) {
    return { name, skip: false };
  }
}

function reminder(event) {
  if (event?.hookEventName !== 'PreInvocation' || event.invocationNum !== 0 ||
      typeof event.lastUserInput !== 'string' ||
      (event.rootConversationId && event.rootConversationId !== event.conversationId)) return {};

  const route = selection(event.lastUserInput);
  if (!route) return {};
  // Never interpolate prompt text or a caller-supplied path into a system step.
  const root = new URL('../skills/', import.meta.url);
  const skill = readdirSync(root, { withFileTypes: true }).find(entry =>
    entry.isDirectory() && entry.name === route.name && /^[a-z][a-z0-9-]*$/.test(entry.name));
  if (!skill) return {};

  const hint = route.skip
    ? 'Respect the opt-out for ' + skill.name + '.'
    : 'Read ' + JSON.stringify(fileURLToPath(new URL(skill.name + '/SKILL.md', root))) +
      ' for the selected method. No new permission or automatic execution.';
  const systemMessage = hint + " Follow the scope and duration of the user's instruction, not this hint.";
  return { injectSteps: [{ systemMessage: { systemMessage } }] };
}

const input = JSON.parse(readFileSync(0, 'utf8'));
process.stdout.write(JSON.stringify(reminder(input)));
