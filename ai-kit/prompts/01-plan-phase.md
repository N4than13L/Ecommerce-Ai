# Plan a task or phase

Use this before any change larger than a tiny fix. The agent must not edit yet.

```text
Read AGENTS.md and the ai-kit context files before planning.

Task: <DESCRIBE_THE_TASK_OR_PHASE>
Goal: <WHAT_SHOULD_BE_TRUE_WHEN_DONE>
Constraints: <DEADLINE, SCOPE LIMITS, THINGS_NOT_TO_TOUCH>

Produce a short plan with:

1. Objective and expected outcome.
2. In scope and explicitly out of scope.
3. Files or folders likely to change, with a one-line reason for each.
4. Step-by-step implementation order, small enough to review.
5. Data, type or API changes, if any. Confirm money stays in minor units.
6. Accessibility, responsive and performance considerations.
7. Risks, edge cases and assumptions.
8. Verification: lint, typecheck, build, browser checks at 360/768/1024/1440,
   console, Lighthouse if relevant.
9. Documentation and CHANGELOG updates.
10. Up to 3 questions for me, only if something is ambiguous.

Do not edit any file. Do not install dependencies. Wait for my approval.
Reply in Spanish.
```
