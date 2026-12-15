import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

// AGY retains injected steps. Only remind on the initial invocation, never on
// subsequent model calls after tools. The rule also applies without this hook.
function reminder(event) {
  if (event?.hookEventName !== 'PreInvocation' || event.invocationNum !== 0 ||
      typeof event.lastUserInput !== 'string' || !event.lastUserInput.trim()) return {};

  const child = event.rootConversationId && event.conversationId &&
    event.rootConversationId !== event.conversationId;
  const scope = child
    ? 'Use only the assigned scope and supplied procedures. Return evidence and gaps to the lead.'
    : 'Recheck current scope, explicit workflow and any retained selection. A reminder never resumes work.';
  const contract = fileURLToPath(new URL('../skills/super/references/agy-contract.md', import.meta.url));
  const systemMessage = [
    scope,
    'Before deciding or delegating, apply Turn entry in', JSON.stringify(contract) + '.',
    'Before replying, check outstanding work and verification against the request.',
  ].join(' ');
  return { injectSteps: [{ systemMessage: { systemMessage } }] };
}

const input = JSON.parse(readFileSync(0, 'utf8'));
process.stdout.write(JSON.stringify(reminder(input)));
