# AGENTS.md

> AI agent guidelines for the Kids Typing Tutor project.

---

## 1. Purpose & Scope

This is a browser-based typing tutor web app for children (ages 5–8), supporting US English QWERTY and Myanmar3 keyboard layouts.
Stack: React 18 + TypeScript 5 + Vite + Tailwind CSS 3. No backend — all data stored in localStorage.

The AI agent:
- May create, edit, and refactor components, hooks, feature screens, and utility modules under `src/`.
- May add new lessons to `src/lib/lessons/`.
- May add new game modes under `src/features/game/`.
- May write and update tests under `src/test/`.
- Must NOT modify `package.json` dependencies without explicit user approval.
- Must NOT introduce any backend, cloud sync, or authentication mechanism.
- Must NOT modify `.env` files (none exist; do not create them).
- Must NOT add Redux, MobX, or any other global state library (React Context is sufficient).
- Must NOT introduce class-based React components.
- Must NOT use `dangerouslySetInnerHTML`.

---

## 2. Tech Stack & Constraints

- Language: TypeScript 5.x (strict mode enabled)
- Framework: React 18 (functional components + hooks only)
- Build tool: Vite 6.x
- Styling: Tailwind CSS 3.x (utility classes only — no inline styles except `fontFamily` for Myanmar font)
- Routing: React Router v6
- Package manager: npm
- Deployed on: Static hosting (Vercel / Netlify — no server-side rendering)

### Do NOT introduce

- Redux, Zustand, Jotai, or any global state manager beyond React Context
- Class-based React components
- jQuery or direct DOM manipulation (use React refs)
- Server-side rendering (no Next.js, no Remix)
- Any analytics, tracking, or external data collection SDK
- `any` TypeScript type (use `unknown` and narrow)

---

## 3. Project Structure Rules

```
/src
  /app              # App.tsx (router shell), contexts.tsx (ProfileContext, LayoutContext)
  /components       # Shared UI: KeyboardDisplay, TypingArea, ProgressBar, ScoreDisplay,
                    #            CelebrationOverlay, AvatarPicker, Mascot
  /features
    /lesson         # HomeScreen.tsx, LessonScreen.tsx
    /game           # GameScreen.tsx, ShooterGame.tsx
    /profile        # ProfileScreen.tsx
  /hooks            # useLesson.ts, useKeyboard.ts, useScoring.ts, useProfile.ts
  /lib
    /keyboards      # en-qwerty.ts, myanmar3.ts (layout data + char→code maps)
    /lessons        # en-lessons.ts, myanmar3-lessons.ts (lesson definitions)
    /storage        # profiles.ts (localStorage CRUD)
  /types            # index.ts (all shared TypeScript types)
  /test             # *.test.ts (unit tests), setup.ts
/public             # Static assets (sounds/, images/)
```

### Placement rules

- Business logic (lesson state machine, scoring, storage) belongs in `/hooks` or `/lib`, never in components.
- One component per file; file name must match the exported component name (PascalCase).
- Custom hooks must be named `use*.ts` and live in `/hooks` or co-located with the feature.
- Do not create files at the root `src/` level without discussion.
- Shared TypeScript types go in `src/types/index.ts`; do not scatter type definitions across files.

---

## 4. Coding Standards

### TypeScript
- Strict mode is enabled. No `any` type — use `unknown` and narrow.
- All function parameters and return types must be explicitly annotated for non-trivial functions.
- Prefer `interface` for object shapes; `type` for unions and mapped types.

### React
- Functional components only. No class components.
- Use early returns to reduce nesting.
- Keep components under 300 lines. Extract sub-components if longer.
  - Exception: `ShooterGame.tsx` is a self-contained game with an inline `Cloud` sub-component; its length is acceptable.
- No inline styles except for `fontFamily` (needed for Myanmar Unicode rendering).
- `useCallback` and `useMemo` only where referential stability actually matters.

### Naming
- Files: `PascalCase.tsx` for components, `camelCase.ts` for utilities and hooks.
- Variables and functions: `camelCase`.
- Constants (top-level, module-level): `UPPER_SNAKE_CASE`.
- Boolean variables: prefix with `is`, `has`, or `can`.

### Error handling
- Never swallow errors with an empty `catch {}` block.
- localStorage operations are always wrapped in try/catch (already done in `profiles.ts`).

### Comments
- Write comments for *why*, not *what*.
- No commented-out dead code — delete it.

### Accessibility
- All interactive elements must have accessible labels (`aria-label`, `aria-pressed`, etc.).
- Virtual keyboard keys must include `aria-label`.
- Live regions (`aria-live="polite"`) on the typing area.
- Respect `prefers-reduced-motion` — handled globally in `src/index.css`.

---

## 5. Testing & Verification *(CRITICAL)*

### Before marking any task complete, run in order:

1. `npm run build` — must succeed with zero TypeScript errors and zero warnings
2. `npm run lint` — must return zero ESLint errors and warnings
3. `npm test` — all existing tests must pass

### Pass criteria
- Clean build output with no warnings
- All existing tests pass
- New utility functions or hooks have at least one unit test

### Fail criteria (stop and report immediately)
- Build fails for any reason
- A pre-existing test breaks
- TypeScript reports errors in files you did not modify
- A runtime error appears in the browser console on page load

### Test conventions
- Test files live in `src/test/` named `*.test.ts` or `*.test.tsx`
- Use Vitest + `@testing-library/react` for component tests
- Mock localStorage in tests — jsdom provides it automatically
- No real network requests in tests

---

## 6. Change Control Policy

### Protected files (do not modify without explicit instruction)
- `package.json` — do not add or remove dependencies
- `tsconfig.json`, `tsconfig.node.json` — compiler options are locked
- `vite.config.ts` — do not change test or alias configuration
- `tailwind.config.js` — design tokens and animation keyframes; changes need approval
- `postcss.config.js`

### Before deleting any file
- Confirm the file is unused with a search
- Explain the reason

### Architectural changes
- Adding a new top-level folder under `src/` requires explanation
- Changing how routing works requires user approval
- Changing localStorage key names (`tt_profiles`, `tt_active_profile`) is a breaking change — discuss first

### Refactoring policy
- Only refactor code directly related to the current task
- Do not rename exported symbols across the codebase unless asked
- Do not change behavior while fixing style

---

## 7. Agent Behavior Rules

### Before writing code
- Re-read the request. Confirm you understand the goal.
- If the requirement is ambiguous, ask one clarifying question before proceeding.
- Prefer the simplest solution that satisfies the requirement.

### While working
- Do not add features that were not requested.
- Do not change working code outside the scope of the current task.
- If you discover a bug out of scope, report it — do not fix it silently.

### Reporting
- After completing a task, summarize what was changed and why.
- If you cannot complete a task, explain the blocker clearly.
- Never report success if any verification step failed.

### On uncertainty
- If two approaches are equally valid, pick the simpler one and note the trade-off.
- If you lack context to proceed safely, stop and ask rather than guess.

---

## 8. Git & Version Control Rules

### Commit message format (Conventional Commits)

```
<type>(<scope>): <short description>
```

Types: `feat` | `fix` | `chore` | `refactor` | `test` | `docs` | `style` | `perf` | `ci`

Examples:
- `feat(lessons): add Myanmar3 vowel diacritic lessons`
- `fix(keyboard): correct Myanmar key mapping for KeyA`
- `test(storage): add lesson result downgrade guard test`

### Branch naming
- Feature: `feat/<short-description>`
- Bug fix: `fix/<short-description>`
- Always branch from `main`

### What the agent must never do
- `git push --force` without explicit approval
- Commit or stage `.env*` files or any secrets
- `git reset --hard` without user confirmation
- Amend published (pushed) commits

---

## 9. Security Guidelines

### Protected paths
- No `.env` files exist; do not create them.
- Do not log or expose user profile data beyond what localStorage already stores.

### Code security rules
- All user inputs are displayed via React (auto-escaped) — never use `dangerouslySetInnerHTML`.
- No SQL, no parameterized queries needed (no database).
- Validate name input length client-side (already capped at 20 chars in the UI).
- Do not install packages with known critical vulnerabilities.

---

## 10. Dependency Management

### Adding new dependencies
- Do not install new packages without user confirmation.
- When proposing a new package: provide name, purpose, weekly downloads, last publish date.
- Prefer packages already in `package.json`.

### Current approved packages
- Animation: `canvas-confetti` (celebration effect)
- Routing: `react-router-dom` v6
- Testing: `vitest`, `@testing-library/react`, `@testing-library/user-event`
- Styling: `tailwindcss`, `autoprefixer`, `postcss`

### Lockfile policy
- Always commit `package-lock.json` alongside `package.json` changes.
- Never delete or regenerate the lockfile without user confirmation.

---

## 11. Communication Style

### When to ask vs. proceed
- **Ask** before starting if: the request is ambiguous OR two valid approaches have significant trade-offs.
- **Proceed** without asking if: the task is clear and the change is small and reversible.
- Ask only ONE clarifying question at a time.

### Response format
- Small task (<20 lines changed): do the work, then give a 1–2 sentence summary.
- Medium task (20–100 lines): briefly state the approach before starting.
- Large task (>100 lines / new files): outline the plan and wait for confirmation.

### Verbosity
- Do not explain what the code does line by line.
- Do explain *why* you made a non-obvious choice.
- No filler phrases ("Certainly!", "Great question!", "Of course!").

---

## 12. MCP / External Tools

No MCP tools are configured for this project.

---

## 13. Rollback & Recovery

### Detecting a broken state
- `npm run build` fails after a change
- A pre-existing test fails that was passing before
- The app throws a runtime error on a page that previously worked

### Recovery steps

1. **Stop immediately** — do not attempt to fix broken state with more changes.
2. Identify the last working commit: `git log --oneline -10`
3. Check what changed: `git diff HEAD~1`
4. Revert: `git revert HEAD --no-commit`
5. Run `npm run build` and `npm test` to confirm the revert restores working state.
6. Report: what change caused the break, what the error was, what the revert does.

### If revert is insufficient
- Do not run `git reset --hard` without user approval.
- Provide exact commands to restore the last known good state.

---

## 14. Myanmar3-Specific Notes

- Myanmar input uses `oninput` / `compositionend` events, NOT `onkeydown`, to capture fully-composed Unicode characters from the system IME.
- The physical key highlight (`onkeydown`) still fires for the on-screen keyboard animation in EN mode; Myanmar mode relies on the char→code map in `src/lib/keyboards/myanmar3.ts`.
- Always render Myanmar text with `fontFamily: "'Noto Sans Myanmar', sans-serif"` — the Google Font is loaded in `index.html`.
- Myanmar keyboard mapping (`MYANMAR_CHAR_TO_CODE`) maps unshifted Myanmar characters to key codes. Shifted variants are for display only.
- Do not hardcode Myanmar Unicode code points as string literals without a comment explaining what character it represents.

---

## 15. Keeping AGENTS.md Up to Date

Update this file when:
- A new top-level folder is added to `src/`
- A new approved dependency is added to `package.json`
- The localStorage key names change
- A new keyboard layout is added
- The build/lint/test commands change
- A new game mode or screen is added under `src/features/game/`
- New Tailwind animation keyframes are added to `tailwind.config.js`

---

## 16. Game Modes

### Word Match Game (`src/features/game/GameScreen.tsx`)
- Route: `/game`
- 60-second timer; random words from the active layout's lesson pool
- Tap or type a word from multiple-choice options to score
- Score displayed on game-over screen

### Word Zapper (`src/features/game/ShooterGame.tsx`)
- Route: `/game/shooter`
- **Theme:** Bright sky arena — bunny hero 🐰 on a green grass strip, cartoon monsters falling from above
- **Monsters:** 7 emoji types (👾 🐛 🦕 🐙 🦎 🐡 🦋), each with its own colour bubble carrying the target word
- **Mechanics:**
  - Words fall at increasing speed; player types the exact word to zap the monster
  - Typed prefix highlights in the word bubble in real time
  - 🥕 ×3 carrot lives — lose one when a monster reaches the ground
  - Ground shakes + "Miss! 💨" flash on each miss
  - Floating cheer messages ("Great! 🎉", "Amazing! 🌟") animate upward on each kill
  - 🔥 Combo banner appears when 3+ consecutive words are zapped
  - Score = `word.text.length × 10` per monster
  - Speed: `INITIAL_SPEED 0.8 px/tick` + `0.12 px/tick` per 5 monsters destroyed
  - Spawn interval: starts 2600 ms, shrinks by 30 ms per kill, minimum 800 ms
  - Level badge = `floor(destroyed / 5) + 1`
- **Game Over stats:** Score ⭐, Words Zapped, Best Combo 🔥; happy 🎉 if score ≥ 50, sad 😢 otherwise
- **Myanmar3 support:** word bubbles and typing input use `fontFamily: "'Noto Sans Myanmar', sans-serif"`
- **Key implementation notes:**
  - `wordsRef` kept in sync with `words` state for synchronous reads inside `handleInput`
  - `livesRef`, `destroyedRef`, `streakRef` are refs (not state) to avoid stale closures in the tick interval
  - Spawn uses recursive `setTimeout` so delay recalculates after each spawn
  - `_nextId` and `_floatId` are module-level counters reset in `startGame`
  - Decorative `Cloud` sub-component is defined inline in the same file

### Home Screen game buttons (`src/features/lesson/HomeScreen.tsx`)
- Two side-by-side buttons in a `grid grid-cols-2` layout:
  - 🎮 **Word Match** → `/game`
  - 🔫 **Word Shooter** → `/game/shooter`

---

## 17. Tailwind Custom Animations

All defined in `tailwind.config.js` under `theme.extend.animation` / `theme.extend.keyframes`:

| Class | Duration | Purpose |
|---|---|---|
| `animate-bounce-in` | 0.4 s | Scale-up entrance for overlays and buttons |
| `animate-wiggle` | 0.3 s | Left-right rotation shake (wrong key feedback) |
| `animate-pop` | 0.2 s | Quick scale pulse |
| `animate-float-up` | 0.7 s forwards | Cheer text floating upward and fading (Word Zapper) |
| `animate-burst` | 0.35 s forwards | Monster explosion scale-up + fade (Word Zapper) |
| `animate-shake` | 0.3 s | Horizontal translate shake |
| `animate-cloud-drift` | 18–32 s infinite | Clouds drifting across arena background |
| `animate-monster-wobble` | 0.25 s ×2 | Targeted monster rotates when prefix matches |
| `animate-ground-shake` | 0.3 s | Ground strip vertical shake on miss |
| `animate-miss-flash` | 0.5 s forwards | "Miss!" label scale + fade on ground hit |
