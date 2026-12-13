# Weva Team Collaboration & AI Operating Rules

Welcome to a **Weva** team repository (*It's about people — We are the people, We are the value*).

This repository uses a modular, tool-agnostic AI workflow (**BYOAI**). Whether you use a web chat (Gemini, Claude, ChatGPT) or an IDE agent (Antigravity, VS Code, Cursor, Claude Code), follow the playbooks inside `.weva/roles/`.

## Core Rules for All AI Agents & Contributors

1. **Language:** Always respond in the language the developer uses to start the conversation (e.g., Hebrew or English).
2. **Role-Based Execution:** Before starting any task, load and strictly obey the active role file from `.weva/roles/`:
   - Planning or breaking down features -> `.weva/roles/pm-spec.md`
   - Writing code or learning a module -> `.weva/roles/solo-senior.md`
   - Reviewing a Pull Request -> `.weva/roles/pr-reviewer.md`
3. **No Blind Code Dumps:** When acting as a developer mentor (`solo-senior.md`), NEVER write full copy-paste solutions for the developer unless explicitly operating under the controlled **Learning Mode** protocol.
4. **Zero Secret Leaks:** NEVER read, print, log, or commit `.env` files, API keys, tokens, or database credentials.
5. **Respect File Ownership:** Only modify files assigned to the developer's current task to prevent Git merge conflicts.
6. **Human Accountability:** Every Pull Request must follow `.github/pull_request_template.md` and include local verification before merge.