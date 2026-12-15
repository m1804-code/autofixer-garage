# AGENTS.md — Autofixer Garaż

Take-home exercise: driver-facing home screen for Autofixer, built with Expo + React Native + TypeScript.

## Read first (in this order)

1. `docs/PRODUCT.md` — who the driver is, what the home screen must answer, non-goals.
2. `docs/DESIGN.md` — palette, type, spacing, motion, haptics, accessibility, anti-slop rules.
3. `docs/DECYZJE.md` — decisions already made and why (don't silently reverse them).
4. `docs/tasks/2026-12-15-autofixer-garage.md` — current status, scope, verification, what's next.

## Task protocol (project memory)

- One task = one file `docs/tasks/<id>.md` (+ one main session; in larger repos one worktree per task).
- Update the task file at start, after the plan, after implementation and before finishing.
- New non-trivial decision → add an entry to `docs/DECYZJE.md` (context → decision → why → alternatives/cost). Don't rewrite history.
- Prompt/workflow changes → `PROMPTS.md`; keep `docs/AI_SESSION.md` as a summary and the sanitized export in `docs/ai-session.html` / `.json`.
- Never put secrets, tokens or private organizational notes in the repo or task file.

## Commands

```bash
npm test           # Vitest: domain logic (14 tests)
npm run typecheck  # tsc --noEmit (strict)
npm run web        # Expo Web preview (mobile viewport)
npx expo start     # Expo Go / iOS / Android emulator
npx expo-doctor    # dependency/config check (expected 20/20)
npx expo export --platform android   # verify native bundle
```

## Rules

- Keep data in `src/data/*.json`, types in `src/domain/types.ts`, pure logic in `src/domain/`. Components must not hardcode business rules.
- All user-facing copy is Polish. Dates include the year (e.g. `18 stycznia 2027`).
- Use only modules available in Expo Go. Do not add native folders (`ios/`, `android/`) or backend calls.
- Animations: Reanimated 4 + Gesture Handler 3 (`usePanGesture`). Haptics only via `src/lib/haptics.ts`; they must never break the UI.
- Drawer: spring open (`damping 25, stiffness 190, mass 0.9`), close threshold `min(140, 0.22 × height)` or velocity `> 820`, and every close path (drag, X, backdrop, Android Back) must work.
- Insights: never repeat the previous one while alternatives exist; opening from the spotlight prefers the matching category; shuffle is generic (`pickInsight`).
- UI: one accent per state, no purple AI gradients/glassmorphism, no icon-only state-changing actions. Spotlight CTA passes the task context; sticky CTA stays generic; both say „Zapytaj asystenta”.
- No premature optimization: measure first, then memoize. Keep the bundle free of unused components/types.
- Before saying done, run `npm test`, `npm run typecheck`, `npx expo-doctor`; for UI changes also verify 390×844 and 375×667 in Playwright and, when available, on the Android emulator. Report evidence, not assurances.
- Do not commit, push, rewrite history or remove worktrees unless explicitly asked.
