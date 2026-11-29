---
name: feedback-evaluator
description: >-
  Use this skill when evaluating player feedback from the Google Form / Google Sheet
  (Special Case Detective), categorizing bugs, UX friction, English difficulty, and
  prioritizing actionable improvements.
---

# Game Feedback Evaluator Workflow

Use this procedure to read, analyze, and prioritize player feedback from the game's Google Form response Sheet.

## Target Feedback Sheet

- **Spreadsheet URL:** `https://docs.google.com/spreadsheets/d/1MO-DDD8vinP0EU_Orr7WPdduwiqyXSwhYkOh4YIKINA/edit?usp=sharing`
- **Spreadsheet ID:** `1MO-DDD8vinP0EU_Orr7WPdduwiqyXSwhYkOh4YIKINA`

## Steps

1. **Fetch Latest Responses**
   - Prefer the **Google Sheets plugin (`gsheets`)** if installed and authenticated.
   - Otherwise, if the Sheet is shared as *"Anyone with the link can view"*, fetch the CSV export:
     `https://docs.google.com/spreadsheets/d/1MO-DDD8vinP0EU_Orr7WPdduwiqyXSwhYkOh4YIKINA/export?format=csv`
2. **Aggregate Quantitative Scores**
   - Compute average rating (1–5), distribution of Interrogation pace feedback, English difficulty rating, and Audio/Voice feedback.
   - Count top-voted favorite features.
3. **Categorize Qualitative Feedback**
   - Group open-ended responses into:
     - **P0 — Bugs / Blockers** (audio failure, mobile overflow, UI blocking, stuck state)
     - **P1 — UX & Learning Friction** (unclear flow, missing translations, confusing hints)
     - **P2 — Content & Feature Requests** (new case themes, everyday vocab, mini-games)
4. **Cross-Check Against Current Codebase**
   - Verify whether reported issues have already been fixed in recent commits or are still open.
5. **Produce Actionable Report (in Thai)**
   - Summarize key metrics, top 3–5 prioritized action items, and recommended next changes for `frontend-game-dev` or `case-designer`.
