# Verify at the real consumer

For [native workflows](../../../code-mode/SKILL.md), inspect terminal status and the actual logged or returned evidence. Check the resulting artifact or service independently. Neither a child report nor a successful workflow with a failed inner command proves success.

Choose an observation that directly answers the claim. Inspect a diff to verify an edit exists, run a feature to verify its behavior, and read a saved value through the consumer that will use it. File modification times, cached output, self-reports or a clean compile cannot establish runtime behavior.

If a check fails, first confirm that the observation method measures the intended path. Script a deterministic comparison when it makes the result reproducible, and keep the evidence available to the reviewer. Retain a durable audit trail when the work calls for one. Identify any consumer or outcome that could not be checked. Use [Review work](../../../review-work/SKILL.md) for a requested completed-work gate.

[Source and license](../../ATTRIBUTION.md).
