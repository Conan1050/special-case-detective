---
name: case-qa-review
description: >-
  Use this skill when reviewing a completed case or game build for English
  language accuracy, TOEIC alignment, solvability, and TypeScript/UI bugs.
---

# Case & Game QA Review Workflow

Use this checklist to validate both educational quality and technical stability.

## Steps

1. **Language & Pedagogy Audit**
   - Verify all English prompts, scripts, and options are grammatically natural and free of typos.
   - Confirm each TOEIC question has exactly one unambiguous correct answer.
   - Check that Thai explanations accurately match the English question and answer.
2. **Mystery Logic & Solvability Audit**
   - Trace the clue chain from start to verdict to confirm every piece of evidence needed to identify the culprit is actually reachable.
3. **Technical & Build Audit**
   - Run `npm run build` (and tests if configured) to verify zero TypeScript or bundling errors.
   - Check edge cases: replaying audio, answering incorrectly then retrying, saving/resetting progress in `localStorage`.
