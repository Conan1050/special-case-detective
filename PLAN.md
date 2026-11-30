# PLAN.md — Special Case Detective

## 1. Goal
พัฒนาเว็บเกม **Special Case Detective** (เกมสืบสวนสอบสวน 2D Pixel Art ฝึกภาษาอังกฤษ/TOEIC) และเตรียมปล่อยฟีเจอร์ **Pre-Case 2D Pixel Cutscenes** สำหรับทุกคดี (8 คดี) ขึ้น GitHub Pages เมื่อผู้ใช้ตรวจสอบและอนุญาตให้ push

## 2. Done
- **ระบบเกมหลัก & Auto-Flow:**
  - `src/components/InvestigationView.tsx`, `src/types/game.ts`: สอบปากคำ 3 เฟส, เบิกหลักฐานจาก HQ ออโต้, เลื่อนไปผู้ต้องสงสัยถัดไป/ห้องหลักฐาน/หน้าชี้ตัวอัตโนมัติ (ย้อนกลับได้)
  - `src/components/TitleScreen.tsx`, `src/components/ChiefCoachBar.tsx`, `src/components/CaseBoard.tsx`: หน้าปก 2D Pixel, Tutorial 7 ขั้น, แฟ้มคดีค้าง (`encounteredCaseIds`)
- **ระบบเสียง, แปลศัพท์ & UI:**
  - `src/utils/audio.ts`, `src/components/LiveSubtitleBox.tsx`: Web Speech API แยกเพศ/สำเนียง (US/UK/AU), ปรับความเร็ว 3 ระดับ, ซับไตเติลทีละคำ
  - `src/data/wordDictionary.ts`, `src/components/InteractiveEnglishText.tsx`: แตะคำศัพท์เพื่อแปล + โน้ตไวยากรณ์ Post-it ทุกหลักฐาน
  - `src/components/PixelIcon.tsx`, `index.html`: ไอคอน Material Symbols Sharp + รองรับมือถือ
- **ข้อมูลคดีทั้งหมด 8 คดี:**
  - `src/data/cases/casesBatch1.ts`, `casesBatch2.ts`, `casesBatch3.ts`, `src/data/cases/index.ts`
- **ฟีเจอร์ใหม่ (Pre-Case 2D Pixel Cutscenes & Feedback Skill):**
  - `src/components/CaseIntroCutscene.tsx`: Cutscene 2D Pixel 64x26 (3 เฟส + ปุ่ม Skip) ครบทั้ง 8 คดี และปรับปรุงฉาก `case-murder-01` (HOM-099) แล้ว
  - `src/App.tsx`, `src/index.css`: เชื่อม `pendingCutsceneCaseId` และแอนิเมชัน CSS
  - `AGENTS.md`, `.agents/skills/feedback-evaluator/SKILL.md`: เพิ่มบทบาท `pixel-animator` (7 Roles) และ Skill อ่านฟีดแบ็กจาก Google Sheet
- **ปรับปรุงโจทย์ตามระดับดาว (`/case-qa-review`):**
  - `src/data/cases/casesBatch2.ts`: ตัดคำใบ้เฉลย POS/Tense ล่วงหน้าใน `promptThai` สำหรับคดีระดับ 3–5 ดาว (`int1-c3`, `nar1-c1`, `mur1-c1`, `mur1-c2`) ส่วนคดี 1–2 ดาวยังคงคำใบ้ไว้สำหรับผู้เริ่มต้น
  - `src/data/cases/casesBatch3.ts`: เพิ่มรายละเอียดลวงในโจทย์ Reading `mur2-c2` (`HOM-020`) ให้ต้องอ่านจับใจความจริง
- **ฟีเจอร์ใหม่ (Pre-Case & Arrest Cutscenes — 8 คดี ฉากไม่ซ้ำกัน):**
  - `src/components/CaseIntroCutscene.tsx`: ปรับฉาก Pre-Case ให้มีโทนแสง, องค์ประกอบ, และการเคลื่อนไหวเฉพาะตัวทั้ง 8 คดี (เช่น รถส่งของวิ่ง, ตู้เย็นเปิดไฟ, ลำแสงสแกนเนอร์, ห้องตึกสูง)
  - `src/components/CaseArrestCutscene.tsx`, `src/components/PixelAvatar.tsx`: Export `PixelCharacterSprite` เพื่อให้นักสืบ/ผู้กำกับ/คนร้ายหน้าตาตรงกับตอนสอบปากคำ 100%, พร้อมฉากจับกุมและตอนจบเฟส 3 ที่แตกต่างกันทุกคดี, ป้ายฟอนต์ Pixel (`Silkscreen`), และใช้ `PixelIcon` (Material Symbols Sharp) แทนอิโมจิทั้งหมด
  - `src/components/InvestigationView.tsx`, `src/index.css`: เชื่อม `showArrestCutscene` สำหรับทุกคดีเมื่อชี้ตัวคนร้ายถูกต้อง + แอนิเมชันไซเรน/ตราประทับ
- **โครงสร้างทีม Agent:** อัปเดต `AGENTS.md` เป็น **6 Departments / 8 Roles** และสร้าง Skill `.agents/skills/player-experience-analyst/SKILL.md` (เรียกผ่าน `/player-experience-analyst` ได้แล้ว)
- **อัปเกรด UX (ตามข้อ 4.1 จาก `/player-experience-analyst`):**
  - `src/components/InvestigationView.tsx`, `src/index.css`: เพิ่มป้าย `✓ ถูกต้อง!` / `✗ ยังไม่ถูก` + แอนิเมชัน `optionPop` / `optionShake` และขยายเวลา auto-advance ข้อสุดท้ายเป็น 3.5s พร้อมปุ่มกดไปหน้าชี้ตัวทันที
  - `src/App.tsx`, `src/index.css`: ปุ่ม `? วิธีเล่น` เปิด Modal คู่มือการเล่น 4 ขั้นตอน (และกดเปิดแถบโค้ชชี้จุดต่อได้)
  - *(ยกเลิกป้าย CEFR ตามความเห็นผู้ใช้ — คงระบบดาว ★–★★★★★ ไว้ตามเดิม)*
- **อัปเกรด Batch A (จากฟีดแบ็กหลังไมค์ 30/11):**
  - `src/components/ChiefCoachBar.tsx`, `src/App.tsx`, `src/index.css`: เพิ่มปุ่มหลัก `"ถัดไป →"` สีทองเด่นชัด และลดความเด่น `"ข้ามการสอน"` เป็นลิงก์รองสีจาง
  - `src/components/InvestigationView.tsx`, `src/index.css`: จัดหน้าต่าง `.feedback-correct` ใหม่ (`.thai-explain-card` + ชิปศัพท์โทนสบายตา) ไม่ลายตา
  - `src/utils/audio.ts`, `src/App.tsx`: อัปเกรด SFX ตอบถูก/ผิดให้ชัดขึ้น และเพิ่มเพลง BGM สไตล์ Lo-Fi/Noir Detective เบาๆ ผ่าน Web Audio API พร้อมปุ่ม `BGM ON/OFF`
- **อัปเกรด Batch B (ยังไม่ push ตามคำสั่งผู้ใช้):**
  - `src/components/CaseWarningCutscene.tsx`, `src/components/InvestigationView.tsx`: ฉากพิเศษ `"3 STRIKES!"` ผู้กำกับตบโต๊ะเตือนเมื่อตอบผิดครบ 3 ครั้งใน 1 คดี
  - `src/components/SkillTutoringModal.tsx`, `src/data/tutoringDrills.ts`, `src/components/SkillProfilePanel.tsx`: ระบบติวพิเศษจุดอ่อน (Weakness Tutor) แนะนำสายที่ Skill EXP ต่ำสุด + สูตรลัด + แบบฝึกหัดรับ +15 EXP/ข้อ
  - `src/components/OfficeShopPanel.tsx`, `src/components/PixelSceneBanner.tsx`, `src/components/PixelAvatar.tsx`, `src/data/officeUpgrades.ts`, `src/types/game.ts`: ร้านแต่งโต๊ะ Station 3 จุด (ซ้าย/กลาง/ขวา) แบบวางเฟอร์นิเจอร์จริง + ตู้เสื้อผ้าซื้อ/เปลี่ยนชุดนักสืบ 4 ชุด
- **Build & QA ล่าสุด:**
  - `npm.cmd run build` ผ่าน (52 modules, 0 errors)
  - Headless QA Audit (Vite SSR + Node): 8 คดี, 24 โจทย์, 5 ของแต่ง, Daily Board (Day 1–15), และ Cutscene 8 คดี **ผ่าน 0 P0 bugs**; พบ P1 Dictionary coverage `82.4%` (ขาดคำพื้นฐานเช่น `hq`, `pm`, `play`, `yes`, `voicemail`, `app`)
  - วิเคราะห์ฟีดแบ็ก Google Sheet 10 รายการแล้ว (เฉลี่ย 4.5/5.0)

## 3. Next Steps (จัดลำดับจากฟีดแบ็กหลังไมค์ 30/11 + Google Sheet)
- **Batch A — Quick Wins (UX, UI, Audio แก้เร็วเห็นผลทันที):**
  1. **ปุ่ม Skip vs ถัดไป (`ChiefCoachBar.tsx`):** ลดความเด่นปุ่ม "ข้าม/Skip" ให้เป็นปุ่มรองตัวเล็กสีจาง และทำให้ปุ่ม "ถัดไป/เข้าใจแล้ว" เด่นชัดแทน (แก้ปัญหาคนกดข้ามวิธีเล่นโดยไม่ตั้งใจ)
  2. **กล่องอธิบายเฉลยลายตา (`InvestigationView.tsx`, `index.css`):** จัด layout กล่อง `.feedback-correct` ให้อ่านง่าย สบายตา แบ่งสัดส่วนชัดเจน (เบาะแส → คำอธิบาย → ศัพท์)
  3. **SFX ตอบถูก/ผิด + เพลง BGM เบาๆ (`audio.ts`):** ปรับ SFX ถูก/ผิดให้ชัดขึ้น และเพิ่ม Web Audio API Lo-Fi/Noir Detective BGM เบาๆ (พร้อมปุ่มเปิด-ปิด)
- **Batch B — Gameplay & Progression Features:**
  4. **ฉากพิเศษเมื่อตอบผิดครบ 3 ครั้งใน 1 คดี:** ฉากผู้กำกับเตือน/ความกดดันเพิ่มเมื่อพลาด 3 ครั้ง
  5. **ระบบติวพิเศษตามจุดอ่อน Skill EXP:** โหมดฝึกซ้อมเฉพาะสายที่ Skill EXP ต่ำสุด (POS / Grammar / Vocab / Listening / Reading)
  6. **แต่งโต๊ะ/Station นักสืบ & ซื้อชุดนักสืบ:** ขยาย `PixelSceneBanner` และ `PixelAvatar` ให้ของตกแต่ง/เฟอร์นิเจอร์และชุดที่ซื้อจากร้านมาวาง/สวมใส่จริงบนโต๊ะและตัวละคร
- **Batch C — High-Difficulty Content & Dictionary:**
  7. **คดีฆาตกรรมโหดๆ ระดับ C1–C2:** เพิ่มคดี `murder` ความยากสูงสำหรับผู้เล่นสายแข็ง
  8. เติมคำพื้นฐานที่ขาดใน `wordDictionary.ts` (`hq`, `pm`, `play`, `yes`, `voicemail`, `app`) + แจ้งเตือน fallback เมื่อ `speechSynthesis` ใช้ไม่ได้

## 4. Constraints / Notes
- **อัปเดต `PLAN.md` ทุกครั้ง:** หลังจบงานหรือเปลี่ยนสถานะสำคัญ ให้บันทึกความคืบหน้าลงใน `PLAN.md` เสมอเพื่อประหยัดโทเค่น
- **ห้าม `git push` โดยไม่แจ้ง/ขออนุญาต** ในงานฟีเจอร์ใหม่ที่ยังไม่ได้ทดสอบ
- **Windows PowerShell:** ใช้ `npm.cmd` แทน `npm`, ห้ามใช้ `&&`, ใช้ `Select-String` แทน `rg`
- **Build Gate:** ต้องรัน `npm.cmd run build` (`tsc -b && vite build`) ให้ผ่านหลังแก้โค้ดทุกครั้ง
- **Google Sheet Feedback:** อ่านข้อมูลฟีดแบ็กด้วยคำสั่ง `gsheets readonly read-all 1MO-DDD8vinP0EU_Orr7WPdduwiqyXSwhYkOh4YIKINA`
- **Live URL:** `https://conan1050.github.io/special-case-detective/` (auto-deploy ผ่าน `.github/workflows/deploy.yml`)
