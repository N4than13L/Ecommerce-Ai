# Handoff

Use this at the end of a session or before passing the work to another agent.

```text
Create a handoff summary for the next agent. Read AGENTS.md, the ai-kit context
and the current diff or changed files. Do not change code.

Use `ai-kit/templates/handoff.md` and include:

1. Snapshot: date, version, phase, branch or workspace, whether there is a
   running dev server.
2. Goal of the work and the user's latest instruction.
3. Completed work, with file paths.
4. Work in progress, if any, and the exact stopping point.
5. Decisions made and why.
6. Verification already run: lint, typecheck, build, Lighthouse, responsive,
   console, manual flows. Include results.
7. Pending tasks, known bugs and review findings, with priority.
8. Files the next agent must read first.
9. Risks, limitations and things that must not be done.
10. The single next action to take.

Be honest about what was not verified. Do not claim success you did not observe.
Reply in Spanish.
```
