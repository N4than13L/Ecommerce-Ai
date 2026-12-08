# Diagnose and fix a bug

```text
Bug report:
<WHAT_HAPPENS>
Expected:
<WHAT_SHOULD_HAPPEN>
Steps to reproduce:
1. <STEP>
2. <STEP>
Environment: <BROWSER, VIEWPORT, ROUTE, THEME>

Read AGENTS.md and the ai-kit context first.

Work in this order:

1. Reproduce the bug and capture the exact route, viewport and console output.
2. Identify the smallest failing area. Check recent changes and related data.
3. Explain the root cause in one or two sentences.
4. Propose the minimal fix and any regression risk.
5. Apply the fix only after explaining it. Keep the change scoped.
6. Add or update a loading, empty or error state only if the bug needs it.
7. Re-test the original steps and the nearest related flows.
8. Run `npm run lint`, `npm run typecheck` and `npm run build`.
9. Check console errors and warnings.
10. Report in Spanish: cause, fix, files changed and verification.

Do not add dependencies, rewrite unrelated code, change design or make commits.
If the fix needs a product decision, stop and ask.
```
