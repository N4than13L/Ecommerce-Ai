# Implement an approved task

Use this only after the plan is approved.

```text
Implement the approved task below. Read AGENTS.md and the ai-kit context first.

Approved plan:
<PASTE_THE_PLAN>

Task:
<DESCRIBE_THE_TASK>

Rules:

- Stay inside the approved scope. If you find a blocker or a decision that
  changes the plan, stop and ask.
- Make small, reviewable changes. Match the existing structure, naming and
  style.
- Do not add dependencies.
- Do not make commits.
- Do not make design decisions or invent final copy, images or logos.
- Keep sample content as placeholders such as [BRAND] and [FOTO: product].
- Keep money as integers in minor units.
- Keep the checkout simulated and never store or log card data.
- Keep loading, empty and error states.
- Do not add console.log or leave dead code.
- Do not start another phase or add unrequested features.

Before finishing:

1. Run `npm run lint`, `npm run typecheck` and `npm run build`.
2. Test the affected flow in the browser.
3. Check 360, 768, 1024 and 1440 px; no horizontal scroll.
4. Check console errors and warnings.
5. Update README, docs and CHANGELOG if behaviour or structure changed.
6. Report in Spanish: what changed, why, results, risks and what you did not do.

If a command fails, fix the cause and rerun it. Do not hide the failure.
```
