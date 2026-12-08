# AI kit

Portable context and prompts for working on this repository with an AI agent.
It is a snapshot, not a second source of truth: the code and `AGENTS.md` always
win. If the kit and the repository disagree, inspect the code and tell the user.

- Snapshot date: 2026-12-07
- Project version: 0.4.0
- Current phase: 4 complete (modular blocks); no phase 5 has been requested
- Language: this kit is in English, like the rest of the project documentation

## What is inside

```text
ai-kit/
  README.md
  context/
    01-project.md          Product, stack, routes, structure and commands
    02-rules.md            Working rules (English snapshot of AGENTS.md)
    03-data-model.md       Types, money, cart, checkout, API and sample data
    04-current-state.md    Phase status, decisions, pending work and limits
    05-quality.md          Definition of done and verification checklist
  prompts/
    00-session-start.md    Start a session and load context without editing
    01-plan-phase.md       Ask for a plan before implementation
    02-implement.md        Implement an approved, scoped task
    03-review.md           Review code, accessibility and responsive behaviour
    04-fix-bug.md          Reproduce, diagnose and fix a bug
    05-handoff.md          Produce a handoff summary for another agent
  templates/
    change-plan.md
    review-report.md
    handoff.md
```

## Quick start

1. Open the repository in the agent's workspace.
2. Paste `prompts/00-session-start.md` as the first message and fill in the
   repository path.
3. The agent reads, in order: `AGENTS.md`, `ai-kit/README.md`,
   `ai-kit/context/01-project.md`, `02-rules.md`, `03-data-model.md`,
   `04-current-state.md` and `05-quality.md`.
4. Use `prompts/01-plan-phase.md` for anything larger than a tiny fix. Do not
   let the agent edit before you approve the plan.
5. Use `prompts/02-implement.md` or `prompts/04-fix-bug.md` for the approved
   work.
6. Use `prompts/03-review.md` to audit the result.
7. Use `prompts/05-handoff.md` at the end of a session.

## Language policy

- Reply to the user in Spanish.
- Write code, comments, README, CHANGELOG, docs and demo copy in English.
- Keep placeholder copy in brackets, for example `[BRAND]`, `[FOTO: product]`
  and `[HEADLINE]`. Do not invent final brand copy, logos or images.

## Guardrails to repeat in every prompt

- Do not commit. The user commits.
- Do not add dependencies without naming the package, version and licence and
  waiting for approval.
- Do not install test tooling: the user chose "no tests for now". Ask first.
- Do not make design decisions, add pages, add features or start a new phase
  without an explicit request.
- Never capture, store or log real card data. Checkout is simulated.
- Do not claim tax, legal or payment-security compliance.
- Keep the admin panel private: it has no authentication.
- Verify with lint, typecheck and build before reporting a task as done.
- Test at 360, 768, 1024 and 1440 px, with keyboard and a screen reader when
  relevant.

## Maintenance

- Update `context/04-current-state.md` at the end of every phase or significant
  decision.
- Update `context/03-data-model.md` when types, money rules or API signatures
  change.
- Update `context/05-quality.md` when scripts or acceptance criteria change.
- Bump the project version and CHANGELOG together.
- Keep the kit free of secrets, environment files, customer data and real card
  numbers.
- If `AGENTS.md` changes, update `context/02-rules.md` in the same change.
