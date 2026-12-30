# /// script
# requires-python = ">=3.10"
# dependencies = []
# ///

# ─── How to run ───
# AGY run_workflow ScriptPath only. Supply Args as described in ../SKILL.md.
"""Run independent read-only briefs within one native AGY budget."""

import json


class InvalidBatch(ValueError):
    """Reject an unusable batch before creating any agent."""


def check_batch(briefs: dict[str, str], limits: dict[str, int]) -> None:
    if not isinstance(briefs, dict) or not briefs or not all(
        label.strip() and isinstance(text, str) and text.strip() for label, text in briefs.items()
    ):
        raise InvalidBatch("briefs must map nonempty labels to complete worker prompts")
    if not isinstance(limits, dict) or set(limits) != {"max_tokens", "max_agents", "max_seconds"}:
        raise InvalidBatch("limits must specify max_tokens, max_agents and max_seconds")
    if any(type(value) is not int or value <= 0 for value in limits.values()):
        raise InvalidBatch("use positive integers for all three limits")
    if len(briefs) > limits["max_agents"]:
        raise InvalidBatch("required briefs exceed the agent limit; resolve scope before dispatch")


def research(label: str):
    return agent(
        prompt=(
            "Read only. Do not delegate or request interactive input. If blocked, report "
            "BLOCKED with the missing prerequisite and evidence. Return the checked input, "
            "method, findings, locations and limitations in evidence.\n" + briefs[label]
        ),
        role=label,
        type_name="research",
        schema={
            "type": "object",
            "properties": {
                "assessment": {"type": "string", "enum": ["PASS", "ISSUES", "BLOCKED"]},
                "evidence": {"type": "string"},
            },
            "required": ["assessment", "evidence"],
        },
    )


if set(args) != {"briefs", "limits"}:
    raise InvalidBatch("expected briefs and limits")
briefs, limits = args["briefs"], args["limits"]
check_batch(briefs, limits)
labels = list(briefs)
breach = None
try:
    results = await with_budget(lambda: parallel(labels, research), **limits)
except BudgetExceeded:
    breach = 1
    raise
else:
    breach = 0
    log(json.dumps(dict(zip(labels, results, strict=True)), ensure_ascii=False))
finally:
    log(json.dumps({**tokens_used(), "budgetExceeded": breach}))
