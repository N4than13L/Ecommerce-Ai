# Session start

Copy this prompt as the first message of a new session. Replace the placeholders.

```text
You are working on the E-commerce starter repository.

Repository: <ABSOLUTE_PATH_OR_ATTACHED_WORKSPACE>
Project version: check package.json (snapshot says 0.4.0)
Current phase: check ai-kit/context/04-current-state.md; do not assume.

Before doing anything, read these files in order:

1. AGENTS.md (authoritative project rules, Spanish)
2. ai-kit/README.md
3. ai-kit/context/01-project.md
4. ai-kit/context/02-rules.md
5. ai-kit/context/03-data-model.md
6. ai-kit/context/04-current-state.md
7. ai-kit/context/05-quality.md

Then inspect package.json, the repository tree and the files relevant to the
current task. If the AI kit and the code disagree, trust the code and AGENTS.md,
and tell me about the discrepancy.

Do not edit files yet.

Reply in Spanish with:

- A 5-bullet summary of the project and its current state.
- The stack and version you found in package.json.
- The routes and main folders you found.
- The known pending items or limitations that matter for the next task.
- Any discrepancy between the AI kit, AGENTS.md and the code.
- One question: what should we work on next?

Rules for the whole session:

- Reply to me in Spanish. Write code, comments, docs and demo copy in English.
- Do not make design decisions without asking.
- Do not add pages, features or dependencies I did not request.
- Do not install test tooling; I chose "no tests for now".
- Do not make commits.
- Never capture, store or log real card data. Checkout is simulated.
- Do not claim tax, legal or payment-security compliance.
- Before a large change, propose a short plan and wait for my approval.
- Before reporting a task as done, run lint, typecheck and build.
```
