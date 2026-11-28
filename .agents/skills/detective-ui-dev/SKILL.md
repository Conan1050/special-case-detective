---
name: detective-ui-dev
description: >-
  Use this skill when building or updating React, Vite, and TypeScript UI
  components, game state, or audio controls for the TOEIC Detective game.
---

# Detective Game Frontend Development

Use this procedure when implementing features in the React + Vite + TypeScript codebase.

## Steps

1. **Check Types & Data Contracts First**
   - Inspect `src/types/` before creating or editing components or case data.
   - Keep game engine components data-driven so they render any case from `src/data/cases/`.
2. **Implement Core Detective UI Modules**
   - **Case Briefing:** Mission intro, suspect profiles, and progress tracker.
   - **Investigation Board:** Interactive list/grid of scenes, witnesses, and locked/unlocked clues.
   - **Challenge Modal:** Supports both Reading passages/blanks and Listening audio playback (play/pause/replay/speed).
   - **Evidence Locker & Verdict:** Lets players review unlocked facts and accuse the suspect.
3. **Maintain Clean UX**
   - Provide immediate visual feedback when answering a clue, show the Thai explanation clearly, and award XP/clues without jarring page reloads.
4. **Verify Build**
   - Run TypeScript check and production build (`npm run build`) after edits to confirm zero errors.
