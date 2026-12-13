[גרסה בעברית](./README.md)

# `.weva/` — Team Workflow & AI Mentoring Guide

Welcome to a **Weva** project repository (*It's about people — We are the people, We are the value*).

This directory is your team's operating compass. Its purpose is to provide every team member—regardless of experience level—with structured engineering mentorship, clear feature specifications, and thorough code reviews, without depending on a full-time senior developer for every question or paying for expensive subscriptions.

The workflow follows a **BYOAI (Bring Your Own AI)** model: each developer uses their preferred AI tool (free web chat tiers or an IDE assistant), while the files in this folder define how the AI teaches, reviews, and safeguards code quality.

---

## Getting Started (Choose Your Preferred Workflow)

No complex setup or paid API keys are required. Pick whichever workflow fits your environment:

### Option A: Working via Web Chat (Gemini, Claude, ChatGPT — Free or Paid Tiers)
Ideal if you write code in a standard editor (like VS Code) and keep your AI assistant in a browser tab:
1. Open a new chat in your preferred AI tool (or open the direct **Weva Gem** link shared by your Team Lead).
2. Drag and drop (or paste) the relevant role file from `.weva/roles/` together with your experience profile from `.weva/profiles/`.
3. Paste your task ticket, the file you are working on, or your `git diff`—and start building.

### Option B: Working with an IDE Agent (Antigravity, VS Code, Cursor, Claude Code)
Because `AGENTS.md` and `CLAUDE.md` sit in the repository root, **your IDE agent automatically discovers `.weva/`** as soon as you open the project folder.
* You do not need to memorize special commands. Simply state your role and experience level in plain language in the IDE chat, for example:
  > *"I'm a Junior developer on this team. Let's start working on the user profile task following the Weva playbooks."*
* The agent will automatically load the matching files from `.weva/roles/` and `.weva/profiles/` and follow their rules. (If you prefer explicit control, you can also tag them directly, such as `@.weva/roles/solo-senior.md`).

---

## The Three Core Roles (`.weva/roles/`)

Team collaboration is organized into three clear hats. Activate the role that matches your current stage of work:

### 1. Feature Specification & Task Splitting — `roles/pm-spec.md`
* **When to use:** At the start of a sprint or when turning an idea into a concrete feature.
* **What it does:** Prevents scope creep by breaking features into thin, shippable layers. It defines clear API/state contracts, lists required edge cases, and assigns **strict file ownership** across team members so two developers never collide on the same file in Git.

### 2. Your Personal Engineering Mentor — `roles/solo-senior.md`
* **When to use:** While designing and writing code.
* **How it works (and why you will never face a blank-page block):** Weva is built so you understand every line of code you ship and gain genuine independence. Therefore, the mentor never dumps copy-paste solutions. Instead, it adapts dynamically between two modes:
  * **Practice Mode:** Used when you already know the core stack. The mentor provides a clean file skeleton with `// TODO:` markers and logical hints, you write the implementation manually, and the mentor then runs a **strict Code Review** covering security, edge cases, and cleanliness.
  * **Learning Mode:** Used when working with a new library or a topic you feel rusty on. The mentor first explains the intuition ("why it exists") and relevant documentation, then offers two structured paths:
    1. A **working generic example from an unrelated domain** (e.g., library loans or warehouse inventory) demonstrating the exact pattern, followed by a `// TODO:` skeleton for your real project file.
    2. **AI Reverse Engineering:** The mentor writes a clean, minimal implementation, explains it step-by-step, and assigns 1–2 targeted manual modifications so you verify mastery.
  * **On-the-Fly Override:** Even mid-task in Practice Mode, if you hit an unfamiliar concept, just say *"I don't know this"* or *"I'm rusty on this"*—and the mentor immediately switches to Learning Mode for that specific concept before resuming.

### 3. Peer Code Reviewer — `roles/pr-reviewer.md`
* **When to use:** Whenever a teammate opens a Pull Request and you need to review it before merge.
* **How it works:** Even if you are early in your career and unsure how to review someone else's code, this playbook gives you a structured process. Paste the `git diff`, and the reviewer agent outputs:
  1. **A categorized Code Audit** separating merge blockers (`Blocker`), non-blocking improvements (`Suggestion`), and strengths (`Highlight`).
  2. **A 3-step local verification checklist** for you to run on your own machine (checking out the branch, testing the happy path, and testing invalid input) to verify the code actually runs.
  3. **One genuine technical question** you can post on GitHub to spark constructive team discussion.

---

## Experience-Level Profiles (`.weva/profiles/`)

To ensure the AI communicates at the right altitude—neither lecturing an experienced developer on basic syntax nor skipping fundamentals for a beginner—combine your role file with your matching profile in `.weva/profiles/`:

* **`junior.md`:** Defaults to Learning Mode, provides intuition and API documentation before code, enforces small single-file steps, and blocks full copy-paste solution dumps.
* **`mid.md`:** Defaults to Practice Mode with focus on clean separation of concerns, async error handling, query efficiency, and edge-case coverage.
* **`senior.md`:** Switches to AgentOps orchestrator mode—presenting 2–3 architectural trade-offs (Speed vs. Scale vs. Security) and performing adversarial security and performance reviews.

---

## Closing a Task & Opening a Pull Request

Every Pull Request in this repository automatically loads `.github/pull_request_template.md`. This template serves as your **Proof of Work** and ensures human accountability before code merges into `main`:
1. **Plain-language summary (max 3 lines):** Explain what you built and how it solves the task.
2. **Local edge-case test:** Document one invalid input or boundary scenario you tested locally and its actual result.
3. **Comprehension note:** Pick one function or design choice in your diff and briefly explain why you structured it that way.
4. **Peer Reviewer sign-off:** The teammate reviewing your PR confirms they ran the 3-step local verification check and left at least one comment or question.

---

## Free & Safe AI Usage (Zero Unexpected Costs)

* **No Paid Subscription Required:** All playbooks in this folder work effectively on free web tiers of Gemini, Claude, and ChatGPT.
* **Do Not Connect Pay-As-You-Go API Keys:** Team members should NOT plug personal billed API keys (OpenAI or Anthropic API) into autonomous IDE loop extensions that repeatedly scan the entire repository and incur unexpected charges. Use standard web chats or included IDE quotas, and keep each session focused on one file and one micro-task.
* **Protect Secrets:** Never paste `.env` contents, API keys, passwords, or database connection strings into any AI chat or commit.

---

## Adding Custom Team Roles

The `.weva/` structure is completely modular. If your team needs an additional specialized role during the project—such as `security-auditor.md`, `ui-reviewer.md`, or `qa-tester.md`—any member can add a new Markdown file under `.weva/roles/`, open a PR, and make it available to the entire team upon merge.