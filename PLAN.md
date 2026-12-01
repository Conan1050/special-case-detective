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
- **โทรศัพท์สายด่วนคดีอีเวนต์ (Event Hotline — เตรียมพร้อมสำหรับคดี C2++):**
  - `src/components/PixelSceneBanner.tsx`, `src/App.tsx`, `src/index.css`: เพิ่มโทรศัพท์สีแดงสไตล์เรโทรบนโต๊ะทำงาน + ปุ่ม `"สายด่วน HQ"` เปิด Modal สายด่วนจากผู้กำกับ (รองรับสถานะ `hasEventCall` สั่น/กะพริบเมื่อมีคดีอีเวนต์)
- **Event Case #01 (`EVT-001: The Vanished Flash Drive`) — สร้างเสร็จแล้ว (ยังไม่ push):**
  - `src/types/game.ts`, `src/components/PixelAvatar.tsx`, `src/data/officeUpgrades.ts`, `src/components/PixelSceneBanner.tsx`: เพิ่ม 6 ตัวละครพิเศษ (`shiroko`, `nongtui`, `rita`, `conan`, `ton`, `frame`) + ของรางวัล `nongtui_plush` วางบนโต๊ะ Station
  - `src/utils/audio.ts`: เพิ่มเสียงน้องตุ้ย (`playCapybaraWhine`, `playCapybaraAnnoyed` พ่นน้ำลาย `*PTUI!*`)
  - `src/data/cases/eventCase01.ts`, `src/components/CrimeSceneSearch.tsx`, `src/components/NongTuiSpitCutscene.tsx`: คดีอีเวนต์ 3 Chapters, สำรวจที่เกิดเหตุ 2D Pixel, มินิเกม 3 แบบ (จูน CCTV / สแกน USB โคนัน / ล็อกไทม์ไลน์), Guided Chapter Flow (Checklist + ล็อกปุ่มชี้ตัวจนถึง Ch.3), 5 โจทย์ C2++, และคัตซีนน้องตุ้ยพ่นน้ำลาย
  - `src/components/CaseIntroCutscene.tsx`, `src/components/CaseArrestCutscene.tsx`, `src/components/InvestigationView.tsx`, `src/App.tsx`: คัตซีนเปิดคดี, ระบบ **Forced Twist 3 โอกาส** (ชี้ตัวผิดได้ 2 ครั้ง ก่อนครั้งที่ 3 จะตัดเข้าคัตซีนเดินเหยียบอึน้องตุ้ยเจอแฟลชไดร์ฟ! ปรับจังหวะคัตซีนตอนจบช้าลง 3.2s/6.8s + ปุ่มฉากถัดไป), และเชื่อมสายด่วน `hasEventCall`
  - `src/components/NongTuiJoinCutscene.tsx`, `src/components/CaseWarningCutscene.tsx`, `src/components/PixelSceneBanner.tsx`: จบคดีแล้วขึ้นคัตซีน **น้องตุ้ยแอบนอนท้ายรถ → แต่งตั้งเป็นคาปิบาร่าประจำ สน.** (มาเดินในออฟฟิศ + บัฟพิเศษช่วยตัดช้อยส์ผิดทันทีเมื่อตอบผิดครบ 3 ครั้ง!)
- **Build & QA ล่าสุด:**
  - `npm.cmd run build` ผ่าน (56 modules, 0 errors)
  - แก้ไข Dev Check 1–4: ปรับเสียงเฟรม `pitch 0.72` (เสียงชาย), ซิงค์ซับไตเติลตามความยาวคำ+จังหวะวรรคตอนใน `onstart`, กระจายเฉลย `EVT-001` (`C/B/D/A/C`), และอัปเกรดฉากคัตซีนอีเวนต์ให้ยิ่งใหญ่ (แชนเดอเลียร์, พรมแดง, สปอตไลต์, เวทีรวมตัว 6 คน)
  - รอเสนอไอเดียข้อ 5: มินิคัตซีนหลังสอบปากคำเสร็จ
  - Headless QA Audit (Vite SSR + Node): 8 คดี, 24 โจทย์, 5 ของแต่ง, Daily Board (Day 1–15), และ Cutscene 8 คดี **ผ่าน 0 P0 bugs**; พบ P1 Dictionary coverage `82.4%` (ขาดคำพื้นฐานเช่น `hq`, `pm`, `play`, `yes`, `voicemail`, `app`)
  - วิเคราะห์ฟีดแบ็ก Google Sheet 10 รายการแล้ว (เฉลี่ย 4.5/5.0)

## 3. Next Steps — แผนงานสร้าง Event Case #01 (`EVT-001: The Vanished Flash Drive`)
*(Batch A & B ถูก push ขึ้น `main` แล้วที่ `7d126a8`; ล่าสุดเพิ่มโทรศัพท์สายด่วนบนโต๊ะแล้ว)*

สิ่งที่เหลือต้องทำสำหรับ **Event Case (`EVT-001` — 3 Chapters, C2++)**:
1. **Types & Character Assets (`src/types/game.ts`, `src/components/PixelAvatar.tsx`):**
   - เพิ่ม `PixelAvatarId` ใหม่ 6 ตัว: `'shiroko' | 'nongtui' | 'rita' | 'conan' | 'ton' | 'frame'` (อิงจากภาพ `event-characters-preview.jpg` ที่อนุมัติแล้ว)
   - เพิ่ม field รองรับ Event/Chapter ใน `DetectiveCase` (`isEventCase?`, `chapters?`, `forcedTwistEnding?`) และ `crimeSceneHotspots` (จุดคลิกสำรวจในที่เกิดเหตุ)
   - เพิ่ม `DeskItemId` รางวัลพิเศษ `'nongtui_plush'` (ตุ๊กตาน้องตุ้ยคาปิบาร่า) ใน `officeUpgrades.ts` & `PixelSceneBanner.tsx`
2. **Character Voice Profiles (`src/utils/audio.ts`):**
   - เพิ่มโปรไฟล์เสียงเฉพาะตัวละคร (`voiceProfile`): ชิโระโกะ (2 โทน US Female #1), ริต้า (US Female #2 สดใส), โคนัน (UK Scouse), ต้น (UK Brummie จริงจัง), เฟรม (`th-TH` Google Translate Thaiglish)
   - เพิ่ม Web Audio SFX ของน้องตุ้ย: `playCapybaraWhine()` (งอแง) และ `playCapybaraAnnoyed()` (รำคาญ + พ่นน้ำลาย `*PTUI!*`)
3. **Event Case Data (`src/data/cases/eventCase01.ts`):**
   - เขียนข้อมูลคดี `EVT-001` แบ่ง **3 Chapters** (Day 1: ห้อง VIP สตูดิโอ, Day 2: มุมเบาะน้องตุ้ย & เซิร์ฟเวอร์, Day 3: วันตัดสิน)
   - ตัวละคร 6 คน + คำให้การ + ไอเทมจากน้องตุ้ย/โคนัน + **5 โจทย์ภาษาอังกฤษระดับ C2++** + จุดสำรวจ 2D Pixel ในที่เกิดเหตุ
   - เพิ่มศัพท์ C2++ เข้า `wordDictionary.ts`
4. **Crime Scene Inspection & Chapter Flow (`src/components/CrimeSceneSearch.tsx`, `src/components/InvestigationView.tsx`):**
   - สร้างฉากสำรวจที่เกิดเหตุ 2D Pixel ให้ผู้เล่นคลิกตรวจจุดต้องสงสัยเพื่อปลดล็อกหลักฐานเข้าแฟ้ม
   - รองรับการเล่นทีละ Chapter (1 → 2 → 3) และ **Forced Twist** ใน Chapter 3 (กดชี้ตัวใครก็ผิด → ตัดเข้าคัตซีนพิเศษทันที)
5. **Event Intro, Nong Tui Spit, & Twist Cutscenes (`src/components/CaseIntroCutscene.tsx`, `src/components/CaseArrestCutscene.tsx`):**
   - Pre-Case Cutscene สำหรับ `EVT-001` (ไฟสตูดิโอดับพรึ่บ + เงากลมๆ เดินผ่านโต๊ะ)
   - **Funny Nong Tui Spit Cutscene (จุดขาย!):** นักสืบยื่นหน้าเข้าไปส่องแว่นขยาย → น้องตุ้ยทำหน้าเบื่อโลก `- _ -` แล้วพ่นน้ำลาย `*PTUI!!*` เต็มหน้านักสืบ (พร้อมเสียง `playCapybaraAnnoyed`) ก่อนคายหลักฐานออกมา!
   - Special Ending Cutscene: นักสืบเดินวนในห้อง → **เหยียบอึน้องตุ้ย (`SQUISH!`)** → แสงทองแฟลชไดร์ฟโผล่ → ล้างเปิดดูเจอข้อมูลครบ ทุกคนมองน้องตุ้ย แต่น้องตุ้ยเคี้ยวหญ้าหน้าเบื่อโลก!
6. **Hotline Integration & QA (`src/App.tsx`, `npm.cmd run build`):**
   - เปิด `hasEventCall={true}` บนโทรศัพท์สีแดงเมื่อยังไม่ปิด `EVT-001` กดรับสายแล้วเข้าคดีอีเวนต์ได้ทันที + แจกรางวัลใหญ่ (`$3,500 + 600 XP + ตุ๊กตาน้องตุ้ย`)
   - ทดสอบ `npm.cmd run build` + เล่นทดสอบบน Localhost ก่อน push

- **Batch C (ค้างไว้หลัง Event):** คดีฆาตกรรมโหดๆ C1–C2 เพิ่มเติม + เติมคำพื้นฐานที่ขาดใน `wordDictionary.ts`

## 4. Constraints / Notes
- **อัปเดต `PLAN.md` ทุกครั้ง:** หลังจบงานหรือเปลี่ยนสถานะสำคัญ ให้บันทึกความคืบหน้าลงใน `PLAN.md` เสมอเพื่อประหยัดโทเค่น
- **ห้าม `git push` โดยไม่แจ้ง/ขออนุญาต** ในงานฟีเจอร์ใหม่ที่ยังไม่ได้ทดสอบ
- **Windows PowerShell:** ใช้ `npm.cmd` แทน `npm`, ห้ามใช้ `&&`, ใช้ `Select-String` แทน `rg`
- **Build Gate:** ต้องรัน `npm.cmd run build` (`tsc -b && vite build`) ให้ผ่านหลังแก้โค้ดทุกครั้ง
- **Google Sheet Feedback:** อ่านข้อมูลฟีดแบ็กด้วยคำสั่ง `gsheets readonly read-all 1MO-DDD8vinP0EU_Orr7WPdduwiqyXSwhYkOh4YIKINA`
- **Live URL:** `https://conan1050.github.io/special-case-detective/` (auto-deploy ผ่าน `.github/workflows/deploy.yml`)
