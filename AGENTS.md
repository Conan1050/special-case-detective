# Special Case Detective — English Learning 2D Pixel Game

This workspace is for developing a **2D Pixel Art English-Learning Detective Mystery Web Game**.

## Core Concept & Setting

- **Player Role:** A **Private Detective** contracted by the Police Department as a **Special Case Detective**.
- **Daily Case Board:** Each in-game day generates/offers randomized cases of varying difficulty (★ to ★★★★★) for the player to accept from the Police Dispatch Board.
- **Case Categories:**
  - `cyber` (คดีทางไซเบอร์ — phishing emails, server logs, ransom notes)
  - `financial` (คดีการเงิน — forged invoices, embezzlement memos, wire transfers)
  - `international` (คดีระหว่างประเทศ — customs declarations, diplomatic cables, travel itineraries)
  - `murder` (คดีฆาตกรรม — witness alibis, autopsy/forensic notes, threatening letters)
  - `narcotics` (คดียาเสพติด — coded chats, shipping manifests, informant voicemails)

## English Learning Mechanics (TOEIC & General English)

Players uncover anomalies and contradictions using real English skills (not strictly limited to TOEIC format, though TOEIC-aligned where helpful):
- **Part of Speech & Word Form:** Spot forged documents or suspicious messages where a noun/verb/adjective/adverb is misused.
- **Grammar & Tense:** Catch timeline lies in alibis or formal notices (tense mismatch, conditionals, prepositions).
- **Vocabulary & Collocations:** Decode domain vocabulary (cyber, finance, law, travel) and spot unnatural phrasing.
- **Listening & Accents:** Listen to witness statements, wiretaps, and voicemails across **US / UK / AU** accents (`speechSynthesis` + adjustable speed) to catch spoken slips.
- **Reading & Deduction:** Cross-reference chats, receipts, and reports to accuse the true culprit.

## Visual & Art Style

- **2D Pixel Art (Larger Scale than Stardew Valley):**
  - Crisp pixel-art aesthetic (`image-rendering: pixelated`), chunky pixel borders, warm/noir-meets-cozy detective office & police bulletin board atmosphere.
  - Larger-scale pixel portraits and scene illustrations (e.g. 64x64 / 96x96+ base pixel grids scaled cleanly) so character expressions, clue details, and UI feel rich and readable.

## Tech Stack & Architecture

- **Framework:** React + Vite + TypeScript (strict mode)
- **Audio:** Browser Web Speech API (`speechSynthesis`) with US/UK/AU accent selection + Web Audio API retro pixel SFX
- **State Persistence:** `localStorage` for current day, accepted/solved cases, detective rank/XP, money/reputation, and vocabulary notebook

## Agent Team Structure (6 Departments / 8 Roles)

1. **Design (`case-designer`)**: Designs multi-genre cases (cyber, financial, international, murder, narcotics), difficulty tiers, and daily dispatch balance.
2. **Content (`toeic-content-writer`)**: Authors English anomaly challenges (Part of Speech, Grammar, Vocab, Accent/Listening, Reading) with clear Thai explanations.
3. **Engineering (`frontend-game-dev`)**: Implements React/TS components, Daily Case Board, Day cycle, Investigation UI, and Pixel Art SVG/Canvas assets.
4. **Audio & Media (`audio-media-specialist`)**: Builds multi-accent Listening player, retro pixel SFX, and large-scale 2D pixel art sprites/portraits.
5. **Animation (`pixel-animator`)**: Directs short 2D Pixel Art pre-case crime cutscenes (silhouette suspects, CSS/SVG frame motion, SFX sync, and Skip controls).
6. **Language QA (`language-pedagogy-qa`)**: Reviews English accuracy, distractor fairness, and Thai explanation clarity.
7. **Technical QA (`playtest-tech-qa`)**: Runs `npm run build`, verifies case solvability, day-cycle progression, and `localStorage` persistence.
8. **Analytics & Player Insights (`player-experience-analyst`)**: Holistic reviewer with the persona of an **actual gamer + English-savvy learner** — combines Google Sheet player feedback, game flow/pacing/fun factor, and English pedagogy effectiveness to synthesize top-priority improvements across Design, Content, and Engineering.

## Coding & Content Conventions

- Keep all TypeScript types explicit in `src/types/`.
- Store cases modularly in `src/data/cases/` with category, difficulty (1–5), reward, and challenge list.
- Every English challenge must include `skillFocus` (`part_of_speech` | `grammar` | `vocabulary` | `listening_accent` | `reading`), `prompt`, `options`, `correctIndex`, `thaiExplanation`, and `clueReward`.
- Use English for authentic case evidence/dialogues and friendly Thai for game UI and explanations.
