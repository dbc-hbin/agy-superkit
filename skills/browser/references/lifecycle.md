# Connection, ownership and setup

Inspect the advertised browser schema and returned page identity before acting. An AGY session
may have native browser tools, a configured MCP browser, or neither. This plugin supplies none
of those transports. A missing capability is a prerequisite, not permission to install one.

## Managed and explicitly spawned browsers

Prefer a task-owned page for public work. Record the actual backend and whether the profile is
isolated; a new page name does not prove a fresh profile. Use an existing project test browser
only within its authorized launch and cleanup contract. Never restart a user's browser with
debugging flags or clear a live profile to obtain isolation.

## Owned WebKit (ABKit)

ABKit was an upstream implementation detail and is not a dependency of this plugin. If an
advertised integration uses WebKit or another engine, verify its capture, emulation, frame and
network limits from that integration's live schema. A visible page does not establish login
state, browser equivalence or wire-response coverage.

## Existing CDP pages

CDP attachment is available only if the installed, authorized browser tool advertises it.
Use its supported discovery operation, select the exact observed page identity, and preserve
navigation while attaching. Keep unrelated tabs and debugging endpoints private. Do not guess
target IDs or enable remote debugging on the user's browser. An endpoint's existence is not
permission to attach.

## User Chrome through the relay

A browser relay is not bundled or assumed. When the user's chosen integration supports an
existing Chrome session, use its exact authorized profile and tab. Tab-bound state may require
the original page even when cookies are shared. Inspect page identity before acting and omit
navigation unless the task requires it. Actions in that session are attributed to the user.

## Relay setup when actually required

Follow the chosen integration's current setup documentation only when setup is in scope.
Extension installation, profile changes, browser restarts and default-routing changes are
separate effects. A task requiring one session does not authorize routing future tasks into it.
Verify the connection on the actual authorized page; a badge or installed extension is not proof.

## Tern and cmux

Tern and cmux integrations are not supplied by this plugin. If the host explicitly advertises
one and the user authorizes it, follow its own live contract. Do not translate another browser's
selectors or claim equivalent emulation without evidence.

## Remote access

Use only an advertised authorized remote transport. Keep connection credentials and debugging
endpoints on their intended private routes. Do not expose an unauthenticated debugging port or
replace required remote account state with a local public page.

## Reuse and cleanup

Re-observe after a timeout or reconnect before replaying an input that may already have landed.
Serialize dependent actions on the same page. Stop only captures and processes this task owns.
Follow the actual tool's release semantics: closing a handle may close a page, so never assume
upstream borrowed-tab behavior. Preserve user pages and requested deliverables. Remove a
task-owned profile only after its owned process stops; never use global close or kill-by-name.
