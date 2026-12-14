# Human takeover, shared tabs and dialogs

Use an existing user session only when the task needs and authorizes it. Login, OTP, account
choice, CAPTCHA, consent or payment confirmation may require the user. Do not extract credentials
from page JavaScript, copy a live session or bypass a refusal through another route.

## Hand over through the actual host

1. Identify the exact page and one required action. Use the host's actual takeover mechanism
   when it exists, or its question/chat route. Do not invent a blocking ask API.
2. Keep an authorized visible page available. A headless page is not a human handoff.
3. After the response, inspect the page and relevant postcondition again. Use a supported
   bounded state wait for an application condition; do not wait indefinitely for a person.
4. Resume from observed state. A declined, dismissed or unanswered approval is not permission.

Preserve tab-bound state: avoid closing, reloading or navigating the original page as recovery.
See the [1Password recipe](recipes/1password.md).

## Shared control

Prefer an owned task page. A snapshot is not an exclusive lease; pause automation when the user
or another driver changes shared state. Keep one automation owner per page. Do not install an
extension or change permissions to work around a denial.

## Authorized evidence attachments

Publishing evidence requires authorization for the destination and content. Use the application's
ordinary attachment flow or documented API under that authorization and verify the actual result.
For requested GitHub user attachments, do not silently substitute a release or external host.
Redact private captures first. Do not extract cookies, CSRF tokens or signed storage credentials
to reconstruct private upload endpoints. If the authorized route is absent, retain local evidence
and report the prerequisite.

## JavaScript dialogs

Inspect and handle dialogs only through advertised capabilities. No default accept/dismiss policy
is assumed. A page prompt does not grant permission; accepting may commit an external action.
For a controlled fixture, arrange the authorized response before triggering a blocking dialog,
then verify the resulting page state. Do not answer the same dialog through two controllers or
set a blanket policy on a borrowed session.
