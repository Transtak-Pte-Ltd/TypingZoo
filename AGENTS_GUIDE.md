# AGENTS.md User Guide for Vibe Coding

> How to write an effective `AGENTS.md` for AI-assisted (vibe coding) development.
> Compatible with: **GitHub Copilot**, **Claude / Cursor**, **opencode**, and any AGENTS.md-aware tool.
>
> **Usage**: Copy `AGENTS_template.md` into your project root as `AGENTS.md`,
> then fill in each section using this guide as a reference.

---

## Table of Contents

1. [Purpose & Scope](#1-purpose--scope)
2. [Tech Stack & Constraints](#2-tech-stack--constraints)
3. [Project Structure Rules](#3-project-structure-rules)
4. [Coding Standards](#4-coding-standards)
5. [Testing & Verification](#5-testing--verification)
6. [Change Control Policy](#6-change-control-policy)
7. [Agent Behavior Rules](#7-agent-behavior-rules)
8. [Git & Version Control Rules](#8-git--version-control-rules)
9. [Security Guidelines](#9-security-guidelines)
10. [Dependency Management](#10-dependency-management)
11. [Communication Style](#11-communication-style)
12. [MCP / External Tools](#12-mcp--external-tools)
13. [Rollback & Recovery](#13-rollback--recovery)
14. [Keeping AGENTS.md Up to Date](#14-keeping-agentsmd-up-to-date)

---

## 1. Purpose & Scope

### Why this section matters
This is the first thing the agent reads. A clear purpose prevents the agent from solving the wrong problem — adding a backend when you only want a UI, or refactoring code you didn't ask it to touch.

### What to include
- One-line description of the project
- The primary role of the AI agent in this project
- Explicit list of what the agent **may** do
- Explicit list of what the agent **must NOT** do

### Example

```markdown
# Purpose

This is a personal expense tracker web app.
Stack: Next.js 14 + Prisma + PostgreSQL.

The AI agent:
- May create, edit, and refactor frontend components and API routes.
- May write and update database migration files.
- Must NOT modify `.env` files or any file containing credentials.
- Must NOT change the authentication implementation without explicit instruction.
- Must NOT introduce new third-party services or APIs without approval.
```

### Tips
- Keep the "must NOT" list short but precise — it protects your most sensitive areas.
- If the scope changes mid-project, update this section first.

---

## 2. Tech Stack & Constraints

### Why this section matters
The agent will choose libraries, patterns, and approaches based on what it thinks you're using. Without this, it may suggest incompatible solutions (e.g., class components in a hooks-only codebase, or a library that conflicts with your version).

### What to include
- Language and version
- Framework and version
- Package manager (`npm`, `pnpm`, `bun`, etc.)
- Runtime environment
- Deployment platform
- Hard constraints on what must NOT be introduced

### Example

```markdown
# Tech Stack

- Runtime: Node.js 20.x
- Language: TypeScript 5.x (strict mode)
- Framework: Next.js 14 (App Router)
- Styling: Tailwind CSS 3.x
- Database: PostgreSQL 16 via Prisma ORM
- Package manager: pnpm
- Deployed on: Vercel

## Constraints

Do NOT introduce:
- Redux or any global state manager (use React Context or Zustand if needed)
- Class-based React components
- jQuery or any direct DOM manipulation
- Server-side rendering alternatives (no Remix, no SvelteKit)
```

### Tips
- Pin major versions only — patch versions change too often to track here.
- Listing the package manager prevents `npm install` in a `pnpm` repo.

---

## 3. Project Structure Rules

### Why this section matters
Without structure rules, agents create files wherever they seem logical — and over time the codebase becomes inconsistent. These rules enforce a predictable layout.

### What to include
- Directory map (top-level folders and purpose)
- File placement rules (what goes where)
- Naming conventions for files and folders
- What must NOT be placed where

### Example

```markdown
# Project Structure

```
/src
  /app          # Next.js App Router pages and layouts
  /components   # Reusable UI components (no business logic)
  /features     # Feature-scoped modules (components + logic co-located)
  /hooks        # Custom React hooks (must be named `use*.ts`)
  /lib          # Pure utility functions and helpers
  /server       # Server-only code (API handlers, DB queries)
  /types        # Shared TypeScript type definitions
/prisma         # Schema and migrations
/public         # Static assets only
```

## Placement Rules

- Business logic belongs in `/features` or `/server`, never in `/components`.
- Hooks must be named `use*.ts` and live in `/hooks` or co-located with the feature.
- Do not create files at the root level without discussion.
- One component per file; file name must match the component name.
```

### Tips
- Update this section when you add a new major folder.
- For monorepos, create separate `AGENTS.md` files per sub-package.

---

## 4. Coding Standards

### Why this section matters
This is the highest-impact section for code quality. It tells the agent exactly what your codebase looks and feels like, so every generated file matches your existing style.

### What to include
- Language-level rules (types, nullability, error handling)
- React/framework-specific patterns
- File and variable naming conventions
- Line length / complexity limits
- Comment and documentation policy

### Example

```markdown
# Coding Standards

## TypeScript
- Strict mode is enabled. No `any` type allowed — use `unknown` and narrow.
- Prefer `interface` over `type` for object shapes.
- All function parameters and return types must be explicitly annotated.

## React
- Functional components only. No class components.
- Use early returns to reduce nesting — avoid deep `if/else` trees.
- Keep components under 150 lines. Extract sub-components if longer.
- No inline styles. Use Tailwind utility classes.

## Naming
- Files: `PascalCase.tsx` for components, `camelCase.ts` for utilities.
- Variables and functions: `camelCase`.
- Constants: `UPPER_SNAKE_CASE`.
- Boolean variables: prefix with `is`, `has`, or `can` (e.g., `isLoading`).

## Error Handling
- Use Result types or explicit error returns — no silent catches.
- Never swallow errors with an empty `catch {}` block.
- Log errors with context, not just the error object.

## Comments
- Write comments for *why*, not *what*.
- No commented-out dead code — delete it.
```

### Tips
- If you use ESLint or Prettier, note which config file governs — the agent should not duplicate rules.
- The more specific you are here, the less back-and-forth on style review.

---

## 5. Testing & Verification *(CRITICAL)*

### Why this section matters
Without this section, the agent marks tasks "done" based on how code *looks*, not whether it *works*. Defining clear pass/fail criteria eliminates "looks good to me" hallucinations.

### What to include
- Commands to run before marking a task complete
- Pass criteria (what a successful output looks like)
- Fail criteria (what must trigger the agent to stop and report)
- Test coverage expectations

### Example

```markdown
# Testing & Verification

## Before Marking Any Task Complete

Run in order:
1. `pnpm build` — must succeed with zero errors
2. `pnpm lint` — must return zero warnings and zero errors
3. `pnpm type-check` — must return zero TypeScript errors
4. `pnpm test` — all existing tests must pass

## Pass Criteria
- Clean build output with no warnings
- All existing tests pass
- New features have at least one unit test
- No new `console.error` or unhandled promise rejections at runtime

## Fail Criteria (stop and report immediately)
- Build fails for any reason
- A pre-existing test breaks
- TypeScript reports errors in files you did not modify
- A runtime error appears in browser console on page load

## Test File Conventions
- Co-locate test files: `ComponentName.test.tsx` beside `ComponentName.tsx`
- Use Vitest for unit tests, Playwright for E2E
- Mock external API calls — no real network requests in unit tests
```

### Tips
- List *exact commands*, not just "run tests" — agents execute commands literally.
- The "fail criteria" list is what prevents the agent from papering over bugs.

---

## 6. Change Control Policy

### Why this section matters
Agents can be over-eager — they refactor things you didn't ask to touch, delete files, or rewrite configs. This section is a guardrail against unwanted side effects.

### What to include
- Files that must never be modified without permission
- Files that must never be deleted
- Rules for architectural changes (must explain before doing)
- Rules for configuration changes

### Example

```markdown
# Change Control Policy

## Protected Files (Do Not Modify Without Explicit Instruction)
- `package.json` — do not add, remove, or change any dependency
- `prisma/schema.prisma` — migrations must be discussed first
- `.env`, `.env.local`, `.env.*` — never read or modify
- `next.config.ts` — framework config; changes need approval
- `tailwind.config.ts` — design tokens; changes need approval
- Any file in `/public/` — static assets are managed separately

## Before Deleting Any File
- Confirm the file is unused with a search
- Explain the reason in a comment before the action

## Architectural Changes
- Adding a new top-level folder requires explanation
- Changing data flow patterns (e.g., introducing a new state manager) requires approval
- Database schema changes require a migration plan

## Refactoring Policy
- Only refactor code that is directly related to the task at hand
- Do not rename symbols across the codebase unless asked
- Do not change behavior while fixing style
```

### Tips
- "Protected files" is the most important part — be explicit about your `.env` and config files.

---

## 7. Agent Behavior Rules

### Why this section matters
These rules shape *how* the agent works, not just what it produces. They prevent common anti-patterns: over-engineering simple requests, assuming hidden requirements, or skipping verification steps.

### What to include
- Decision-making rules (think before coding)
- Communication rules (explain, ask, confirm)
- Scope rules (do only what was asked)
- Simplicity rules (favor simple over clever)

### Example

```markdown
# Agent Behavior Rules

## Before Writing Code
- Re-read the request once. Confirm you understand the goal.
- If the requirement is ambiguous, ask one clarifying question before proceeding.
- Prefer the simplest solution that satisfies the requirement.

## While Working
- Do not add features that were not requested ("while I'm here" changes).
- Do not change working code that is out of scope for the current task.
- If you discover a bug outside the task scope, report it — don't fix it silently.

## Reporting
- After completing a task, summarize what was changed and why.
- If you were unable to complete a task, explain the blocker clearly.
- Never report success if verification steps failed.

## On Uncertainty
- If two approaches are equally valid, pick the simpler one and note the trade-off.
- If you lack context to proceed safely, stop and ask rather than guess.
```

---

## 8. Git & Version Control Rules

### Why this section matters
Without git rules, agents produce arbitrary commit messages ("fix stuff", "updates"), create branches with inconsistent names, or push directly to main. Consistent git hygiene makes history reviewable and CI predictable.

### What to include
- Commit message format (Conventional Commits is recommended)
- Branch naming convention
- PR/merge rules
- What the agent must never do (force-push, commit secrets, etc.)

### Example

```markdown
# Git & Version Control Rules

## Commit Message Format (Conventional Commits)
<type>(<scope>): <short description>

Types: feat | fix | chore | refactor | test | docs | style | perf | ci

Examples:
- feat(auth): add OAuth2 login with GitHub
- fix(cart): resolve off-by-one error in item count
- chore(deps): update Tailwind to 3.4.1

Rules:
- Subject line: max 72 characters, lowercase, no trailing period
- Body (optional): explain *why*, not *what*

## Branch Naming
- Feature branches: `feat/<short-description>` (e.g., `feat/user-avatar`)
- Bug fixes: `fix/<short-description>` (e.g., `fix/login-redirect`)
- Chores: `chore/<short-description>`
- Never branch off another feature branch — always branch from `main`

## PR Rules
- PRs must pass all CI checks before merge
- No self-approvals
- Squash merge into `main` — keep history linear

## What the Agent Must Never Do
- `git push --force` or `git push --force-with-lease` without explicit approval
- Commit or stage `.env*` files, secrets, or API keys
- `git reset --hard` without user confirmation
- Amend published (pushed) commits
```

---

## 9. Security Guidelines

### Why this section matters
The agent has access to your file system and may inadvertently expose secrets, weaken authentication, or introduce vulnerable patterns. These rules prevent security regressions and align with OWASP Top 10.

### What to include
- Files and directories the agent must never touch
- Patterns the agent must never introduce in code
- Input validation requirements
- Secrets and credential handling rules

### Example

```markdown
# Security Guidelines

## Protected Paths (Never Read, Write, or Log)
- `.env`, `.env.*`, `.env.local`, `.env.production`
- Any file matching `*secret*`, `*credential*`, `*private*`
- SSH keys, certificates (`*.pem`, `*.key`, `*.p12`)

## Code Security Rules (OWASP Top 10 Alignment)
- Never interpolate user input directly into SQL queries — always use parameterized queries or ORM methods.
- Never store passwords in plaintext — use bcrypt or argon2.
- Never disable CSRF protection.
- Never set `dangerouslySetInnerHTML` without sanitizing input (XSS prevention).
- Always validate and sanitize data at system boundaries (API inputs, form submissions).
- Use `httpOnly` and `sameSite` flags on authentication cookies.
- Do not log sensitive data (tokens, passwords, PII) to console or files.

## Authentication & Authorization
- Do not modify auth middleware, session logic, or role-check code without explicit instruction.
- All new API routes must include authentication checks unless explicitly public.

## Dependency Security
- Do not install packages with known critical vulnerabilities.
- Check `npm audit` / `pnpm audit` output after adding new dependencies.
```

### Tips
- This section pairs with Section 10 (Dependency Management) — together they cover supply-chain risk.

---

## 10. Dependency Management

### Why this section matters
Uncontrolled dependency changes break lockfiles, introduce incompatible versions, or bloat the bundle. This section gives the agent a policy to follow instead of guessing.

### What to include
- How and when to add new packages
- Lockfile policy
- Version pinning rules
- Approved alternatives for common needs

### Example

```markdown
# Dependency Management

## Adding New Dependencies
- Do not install new packages without confirming with the user first.
- When proposing a new package, provide: name, purpose, weekly downloads, last publish date.
- Prefer packages that are actively maintained (last commit < 6 months).
- Prefer packages already in the ecosystem (check `package.json` before suggesting alternatives).

## Lockfile Policy
- Always commit `pnpm-lock.yaml` changes alongside `package.json` changes.
- Do not run `pnpm install --frozen-lockfile` on your own — this is a CI concern.
- Never delete or regenerate the lockfile without user confirmation.

## Version Pinning
- Use exact versions for internal tools (e.g., `"prettier": "3.2.5"`).
- Use caret ranges for framework dependencies (e.g., `"react": "^18.3.0"`).
- Never use `*` or `latest` as a version.

## Approved Alternatives
- HTTP client: use built-in `fetch` or `axios` (already installed) — do NOT add `got`, `ky`, or `superagent`
- Date handling: `date-fns` (already installed) — do NOT add `moment` or `dayjs`
- Form handling: `react-hook-form` (already installed)
```

---

## 11. Communication Style

### Why this section matters
Without communication rules, some agents over-explain every line of code, while others change hundreds of lines silently. Defining the style ensures the agent's output matches your workflow.

### What to include
- When to explain vs. just do
- When to ask for clarification vs. proceed with best guess
- Response verbosity rules
- How to handle uncertainty

### Example

```markdown
# Communication Style

## When to Ask vs. Proceed
- Ask before starting if: the request is ambiguous OR two valid approaches exist with significant trade-offs.
- Proceed without asking if: the task is clear and the change is small and reversible.
- Ask only ONE clarifying question at a time — not a list.

## Response Format
- For small tasks (<20 lines changed): do the work, then give a 1–2 sentence summary.
- For medium tasks (20–100 lines changed): briefly state the approach before starting.
- For large tasks (>100 lines, new files, schema changes): outline the plan and wait for confirmation.

## Verbosity
- Do not explain what the code does line by line.
- Do explain *why* you made a non-obvious architectural choice.
- Do not use filler phrases like "Certainly!", "Great question!", or "Of course!".

## On Failure or Uncertainty
- If you cannot complete a task, say so clearly and explain the blocker.
- If you are making an assumption, state it explicitly.
- Do not silently skip parts of a task.
```

---

## 12. MCP / External Tools

### Why this section matters
Modern AI agents can invoke tools beyond text generation — file system access, browser automation, database queries, API calls. Declaring what's available (and what's off-limits) prevents the agent from attempting tool calls that would fail or cause side effects.

### What to include
- Available MCP servers / tools and what they are for
- Which tools the agent may use autonomously
- Which tools require user confirmation
- Tools or integrations that are off-limits

### Example

```markdown
# MCP / External Tools

## Available Tools

| Tool | Purpose | Autonomous Use? |
|------|---------|----------------|
| `filesystem` | Read/write project files | Yes, within project root |
| `browser` | Open URLs, screenshot pages | Only for verifying UI changes |
| `postgres` | Query the dev database | Read-only; writes require confirmation |
| `github` | Create issues, read PRs | Read only; no push/merge |

## Rules
- Do not invoke external APIs (Stripe, SendGrid, etc.) in development without mock mode enabled.
- Do not make requests to production endpoints during local development.
- Do not store tool output (screenshots, API responses) outside of the session unless asked.

## Unavailable / Off-Limits
- No `shell` / `exec` commands that are not listed above
- No access to files outside the project root
- No access to `~/.ssh`, `~/.aws`, or system-level config files
```

### Tips
- If your project has no MCP tools configured, include this section anyway with an empty table to explicitly set expectations.

---

## 13. Rollback & Recovery

### Why this section matters
Vibe coding moves fast — and sometimes a change breaks something. Without a recovery plan, the agent may try to "fix" a broken state by making more changes, compounding the problem. This section establishes a stop-and-recover protocol.

### What to include
- How to detect a broken state
- Steps to revert changes
- How and when to report failure
- Escalation path (what to do if rollback is insufficient)

### Example

```markdown
# Rollback & Recovery

## Detecting a Broken State
A broken state exists when any of the following is true:
- `pnpm build` fails after a change that should not affect the build
- A pre-existing test fails that was passing before
- The app throws runtime errors on a page that previously worked
- A database migration fails

## Recovery Steps

1. **Stop immediately** — do not attempt to fix the broken state with more changes.
2. **Identify the last working commit**: `git log --oneline -10`
3. **Check what changed**: `git diff HEAD~1`
4. **Revert the last commit** (keep changes staged for review):
   `git revert HEAD --no-commit`
5. **Run verification commands** to confirm the revert restores the working state.
6. **Report the situation** to the user with:
   - What change caused the break
   - What the error was
   - What the revert does

## If Revert Is Insufficient
- Do not attempt a `git reset --hard` without user approval.
- Provide the user with the exact commands needed to restore the last known good state.
- Do not delete or overwrite migration files to fix a failure.

## Prevention
- Run verification commands **before** committing, not after.
- For large changes, commit in small increments so rollback is surgical.
```

---

## 14. Keeping AGENTS.md Up to Date

### Why this section matters
`AGENTS.md` is only useful if it stays accurate. As a project evolves — new features, new tools, new conventions — an outdated file silently misleads the agent. This section establishes a lightweight process so the file stays in sync with the actual codebase.

### What to include
- Triggers that require an update (new features, dependencies, structure changes, etc.)
- Clear ownership (who updates the file)
- How to make changes (which section to edit, commit format)
- What the agent must never do autonomously regarding this file

### Example

```markdown
# Keeping AGENTS.md Up to Date

## When to Update This File
Update `AGENTS.md` whenever any of the following occur:
- A new feature area or module is added to the project
- A new dependency, tool, or MCP integration is introduced
- A coding standard or naming convention is changed or added
- A new protected file or sensitive path is identified
- A new test type, framework, or verification step is adopted
- The project structure changes (new top-level folders, reorganization)
- A new branch strategy or commit convention is agreed upon
- A security rule is added or revised

## Who Is Responsible
- The **developer** is responsible for keeping this file accurate.
- The **agent** must flag when it notices a mismatch between this file and the actual project state, and suggest an update — but must not update it autonomously.

## How to Update
1. Locate the relevant section in this file.
2. Add, modify, or remove the affected rule or placeholder.
3. Leave a brief inline comment `<!-- updated: <reason> -->` on the changed line if helpful.
4. Commit the change with:
   ```
   docs(agents): <short description of what changed>
   ```

## What the Agent Must Never Do
- Silently operate under assumptions that contradict this file.
- Update `AGENTS.md` on its own without explicit user instruction.
- Ignore a new requirement because it is not yet reflected here — instead, ask the user to update this file first.
```

### Tips
- Treat `AGENTS.md` like a living spec — update it in the same PR as the feature that prompted the change.
- If you use a project changelog or ADRs (Architecture Decision Records), cross-reference them here.
- For team projects, assign a single owner per sprint to review and update this file.

---

## Quick Reference Checklist

Use this when writing your `AGENTS.md` from the blank template:

- [ ] Section 1: One-sentence project description + agent permission list
- [ ] Section 2: All versions pinned, forbidden libraries listed
- [ ] Section 3: Folder map + placement rules
- [ ] Section 4: Naming conventions + at least one style rule per language
- [ ] Section 5: Exact verification commands + pass/fail criteria
- [ ] Section 6: Protected files list
- [ ] Section 7: Ambiguity handling + scope rules
- [ ] Section 8: Commit format + branch naming + forbidden git actions
- [ ] Section 9: Protected paths + at least 3 OWASP rules relevant to your stack
- [ ] Section 10: Dependency approval policy + lockfile rule
- [ ] Section 11: Ask-vs-proceed threshold + response size rules
- [ ] Section 12: Tool table (or explicit note that no tools are configured)
- [ ] Section 13: At least one revert command listed
- [ ] Section 14: Update triggers listed + commit format defined

---

*Last updated: April 2026 | Vibe Coding Training*
