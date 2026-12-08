# Review code

This prompt is for review only. Do not edit files unless the user asks.

```text
Review the following scope: <FILES, FEATURE OR BLOCKS>

Read AGENTS.md and the ai-kit context first. Inspect the code, the demo and the
docs. Do not modify anything unless I explicitly ask for fixes.

Check:

1. Correctness and regressions in the main flow.
2. TypeScript strictness: no any, no ignored errors, explicit props.
3. Money: integer minor units, no floating point, correct rounding and
   formatting.
4. Cart persistence and behaviour when localStorage is empty, invalid or
   unavailable.
5. Checkout validation, focus management and that card data is never stored,
   sent or logged.
6. Data access through src/lib/api; loading, empty and error states.
7. Accessibility: semantic HTML, labels, names, table captions and scope,
   focus visibility, keyboard order, screen-reader announcements, 44 px targets,
   contrast, reduced motion.
8. Responsive behaviour at 360, 768, 1024 and 1440 px; no horizontal scroll.
9. Blocks: typed props, dependency comment, no imports between blocks, no
   global state, unique IDs, standalone demo.
10. Console errors and warnings, console.log, dead code and unused files.
11. Docs, README, CHANGELOG and version consistency.
12. Dependency, licence and originality rules.

Report in Spanish with:

- A summary of what works.
- A findings table: severity, file and line, problem, impact, recommendation.
- Blocking issues first, then medium, then low.
- What you verified and how.
- What you did not verify or could not test.
- A short recommended order of fixes.

Be concrete. Do not praise or pad. Do not edit files.
```
