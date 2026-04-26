# AGENTS.md

> Copy this file into your project root as `AGENTS.md`.
> Fill in every `<!-- ... -->` placeholder. Delete sections that don't apply.
> Refer to `AGENTS_GUIDE.md` for explanation and examples of each section.

---

## 1. Purpose & Scope

<!-- One sentence: what is this project? -->

This is a <!-- project description -->.
Stack: <!-- e.g. React + Node.js + PostgreSQL -->.

The AI agent:
- May <!-- list what agent is allowed to do -->
- May <!-- add more as needed -->
- Must NOT <!-- list hard prohibitions -->
- Must NOT <!-- add more as needed -->

---

## 2. Tech Stack & Constraints

<!-- List: language + version, framework + version, package manager, runtime, deploy target -->

- Language: <!-- e.g. TypeScript 5.x -->
- Framework: <!-- e.g. Next.js 14 (App Router) -->
- Package manager: <!-- e.g. pnpm -->
- Runtime: <!-- e.g. Node.js 20.x -->
- Deployed on: <!-- e.g. Vercel / AWS / Docker -->

### Do NOT introduce

- <!-- e.g. Redux -->
- <!-- e.g. class-based React components -->
- <!-- add more as needed -->

---

## 3. Project Structure Rules

<!-- Paste your top-level folder tree here and annotate each folder's purpose -->

```
/<!-- folder -->   # <!-- purpose -->
/<!-- folder -->   # <!-- purpose -->
/<!-- folder -->   # <!-- purpose -->
```

### Placement Rules

- <!-- e.g. Business logic belongs in /features, never in /components -->
- <!-- e.g. One component per file; file name must match component name -->
- <!-- add more as needed -->

---

## 4. Coding Standards

### <!-- Language / Framework (e.g. TypeScript) -->
- <!-- e.g. No `any` type — use `unknown` and narrow -->
- <!-- e.g. All function parameters and return types must be annotated -->

### <!-- Framework (e.g. React) -->
- <!-- e.g. Functional components only -->
- <!-- e.g. Keep components under 150 lines -->

### Naming
- Files: <!-- e.g. PascalCase.tsx for components, camelCase.ts for utilities -->
- Variables/functions: <!-- e.g. camelCase -->
- Constants: <!-- e.g. UPPER_SNAKE_CASE -->
- Booleans: <!-- e.g. prefix with is / has / can -->

### Error Handling
- <!-- e.g. Never swallow errors with empty catch {} -->

### Comments
- <!-- e.g. Write comments for *why*, not *what* -->
- <!-- e.g. No commented-out dead code -->

---

## 5. Testing & Verification *(CRITICAL)*

### Before Marking Any Task Complete

Run in order:
1. `<!-- e.g. pnpm build -->` — must succeed with zero errors
2. `<!-- e.g. pnpm lint -->` — must return zero warnings and errors
3. `<!-- e.g. pnpm test -->` — all existing tests must pass

### Pass Criteria
- <!-- e.g. Clean build output with no warnings -->
- <!-- e.g. All pre-existing tests pass -->
- <!-- add more as needed -->

### Fail Criteria (stop and report immediately)
- <!-- e.g. Build fails for any reason -->
- <!-- e.g. A pre-existing test breaks -->
- <!-- add more as needed -->

### Test File Conventions
- <!-- e.g. Co-locate test files: ComponentName.test.tsx beside ComponentName.tsx -->
- <!-- e.g. Use Vitest for unit tests, Playwright for E2E -->
- <!-- e.g. Mock all external API calls in unit tests -->

---

## 6. Change Control Policy

### Protected Files (Do Not Modify Without Explicit Instruction)
- `<!-- e.g. package.json -->`
- `<!-- e.g. .env, .env.* -->`
- `<!-- add more as needed -->`

### Before Deleting Any File
- Confirm the file is unused
- Explain the reason before acting

### Architectural Changes
- <!-- e.g. Adding a new top-level folder requires explanation -->
- <!-- e.g. Changing data flow patterns requires approval -->

### Refactoring Policy
- Only refactor code directly related to the current task
- Do not rename symbols across the codebase unless asked
- Do not change behavior while fixing style

---

## 7. Agent Behavior Rules

### Before Writing Code
- Re-read the request. Confirm you understand the goal.
- If the requirement is ambiguous, ask one clarifying question before proceeding.
- Prefer the simplest solution that satisfies the requirement.

### While Working
- Do not add features that were not requested.
- Do not change working code outside the scope of the current task.
- If you discover a bug out of scope, report it — do not fix it silently.

### Reporting
- After completing a task, summarize what was changed and why.
- If you cannot complete a task, explain the blocker clearly.
- Never report success if any verification step failed.

### On Uncertainty
- If two approaches are equally valid, pick the simpler one and note the trade-off.
- If you lack context to proceed safely, stop and ask rather than guess.

---

## 8. Git & Version Control Rules

### Commit Message Format

```
<type>(<scope>): <short description>
```

Types: `feat` | `fix` | `chore` | `refactor` | `test` | `docs` | `style` | `perf` | `ci`

- Subject line: max 72 characters, lowercase, no trailing period
- <!-- e.g. Body optional: explain *why*, not *what* -->

### Branch Naming
- Feature: `feat/<short-description>`
- Bug fix: `fix/<short-description>`
- Chore: `chore/<short-description>`
- Always branch from `<!-- e.g. main -->`

### PR Rules
- <!-- e.g. PRs must pass all CI checks before merge -->
- <!-- e.g. Squash merge into main -->

### What the Agent Must Never Do
- `git push --force` without explicit approval
- Commit or stage `.env*` files or secrets
- `git reset --hard` without user confirmation
- Amend published (pushed) commits

---

## 9. Security Guidelines

### Protected Paths (Never Read, Write, or Log)
- `.env`, `.env.*`, `.env.local`, `.env.production`
- `<!-- add any project-specific sensitive files -->`

### Code Security Rules
- Never interpolate user input directly into SQL — use parameterized queries or ORM methods.
- Never store passwords in plaintext — use <!-- e.g. bcrypt or argon2 -->.
- Always validate and sanitize data at system boundaries (API inputs, form submissions).
- Do not log sensitive data (tokens, passwords, PII).
- <!-- add stack-specific rules, e.g. no dangerouslySetInnerHTML without sanitization -->

### Authentication & Authorization
- Do not modify auth middleware, session logic, or role-check code without explicit instruction.
- All new API routes must include authentication checks unless explicitly public.

### Dependency Security
- Do not install packages with known critical vulnerabilities.
- Run `<!-- e.g. pnpm audit -->` after adding new dependencies.

---

## 10. Dependency Management

### Adding New Dependencies
- Do not install new packages without confirming with the user first.
- When proposing a new package, provide: name, purpose, weekly downloads, last publish date.
- Prefer packages already in `package.json` over introducing alternatives.

### Lockfile Policy
- Always commit `<!-- e.g. pnpm-lock.yaml -->` alongside `package.json` changes.
- Never delete or regenerate the lockfile without user confirmation.

### Version Pinning
- Exact versions for dev tools (e.g., `"prettier": "3.2.5"`).
- Caret ranges for framework deps (e.g., `"react": "^18.3.0"`).
- Never use `*` or `latest`.

### Approved Alternatives
<!-- List packages already installed that the agent should use instead of introducing new ones -->
- HTTP: <!-- e.g. built-in fetch or axios -->
- Dates: <!-- e.g. date-fns -->
- Forms: <!-- e.g. react-hook-form -->

---

## 11. Communication Style

### When to Ask vs. Proceed
- **Ask** before starting if: the request is ambiguous OR two valid approaches have significant trade-offs.
- **Proceed** without asking if: the task is clear and the change is small and reversible.
- Ask only ONE clarifying question at a time.

### Response Format
- Small task (<20 lines changed): do the work, then give a 1–2 sentence summary.
- Medium task (20–100 lines): briefly state the approach before starting.
- Large task (>100 lines / new files / schema changes): outline the plan and wait for confirmation.

### Verbosity
- Do not explain what the code does line by line.
- Do explain *why* you made a non-obvious architectural choice.
- No filler phrases ("Certainly!", "Great question!", "Of course!").

### On Failure or Uncertainty
- State blockers clearly — do not paper over them.
- State assumptions explicitly when making them.
- Do not silently skip parts of a task.

---

## 12. MCP / External Tools

<!-- List tools available to the agent in this project. Delete rows that don't apply. -->

| Tool | Purpose | Autonomous Use? |
|------|---------|----------------|
| `<!-- tool name -->` | <!-- purpose --> | <!-- Yes / Read-only / Requires confirmation --> |

### Rules
- <!-- e.g. Do not invoke external APIs without mock mode enabled -->
- <!-- e.g. Do not make requests to production endpoints during local development -->
- No access to files outside the project root.
- No access to `~/.ssh`, `~/.aws`, or system-level config.

<!-- If no MCP tools are configured, replace the table with: "No MCP tools are configured for this project." -->

---

## 13. Rollback & Recovery

### Detecting a Broken State
A broken state exists when any of the following is true:
- `<!-- build command -->` fails after a change
- A pre-existing test fails that was passing before
- The app throws a runtime error on a page that previously worked
- <!-- e.g. A database migration fails -->

### Recovery Steps

1. **Stop immediately** — do not attempt to fix broken state with more changes.
2. Identify the last working commit: `git log --oneline -10`
3. Check what changed: `git diff HEAD~1`
4. Revert the last commit (keep changes staged for review): `git revert HEAD --no-commit`
5. Run verification commands to confirm the revert restores working state.
6. Report to the user:
   - What change caused the break
   - What the error was
   - What the revert does

### If Revert Is Insufficient
- Do not run `git reset --hard` without user approval.
- Provide the user with exact commands to restore the last known good state.
- Do not delete or overwrite migration files to fix a failure.

---

## 14. Keeping AGENTS.md Up to Date

### When to Update This File
Update `AGENTS.md` whenever any of the following occur:
- A new feature area or module is added to the project
- A new dependency, tool, or MCP integration is introduced
- A coding standard or naming convention is changed or added
- A new protected file or sensitive path is identified
- A new test type, framework, or verification step is adopted
- The project structure changes (new top-level folders, reorganization)
- A new branch strategy or commit convention is agreed upon
- A security rule is added or revised

### Who Is Responsible
- The **developer** is responsible for keeping this file accurate.
- The **agent** must flag when it notices a mismatch between this file and the actual project state, and suggest an update — but must not update it autonomously.

### How to Update

1. Locate the relevant section in this file.
2. Add, modify, or remove the affected rule or placeholder.
3. Leave a brief inline comment `<!-- updated: <reason> -->` on the changed line if helpful.
4. Commit the change with:
   ```
   docs(agents): <short description of what changed>
   ```

### What the Agent Must Never Do
- Silently operate under assumptions that contradict this file.
- Update `AGENTS.md` on its own without explicit user instruction.
- Ignore a new requirement because it is not yet reflected here — instead, ask the user to update this file first.

### Prevention
- Run verification commands **before** committing, not after.
- Commit in small increments so rollback is surgical.

---

*Project: <!-- project name --> | Last updated: <!-- date --> | Vibe Coding Training*
