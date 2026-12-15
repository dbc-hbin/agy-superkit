# Sequence work into verifiable units

In native workflows, use separate awaits or `pipeline` for dependencies. Reserve `parallel` for independent work. Check the upstream outcome before releasing a dependent unit. A submitted background task is not a completed prerequisite.

Respect the user's explicit order. Reproduce failure before fixing, remove obsolete structure before reshaping it and measure baseline before treatment.

For each unit, define the observable result, start from known state and make one coherent change. Check it before dependent work, even for automated edits. If another role owns verification, hand off and wait for its result before relying on it. In an authorized commit or PR stack, keep each landed unit independently usable and checkable.

[Source and license](../../ATTRIBUTION.md).
