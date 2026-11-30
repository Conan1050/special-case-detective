import type { EnglishSkillFocus } from '../types/game';

export interface TutoringDrill {
  id: string;
  sentenceEn: string;
  promptThai: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanationThai: string;
}

export interface SkillTutorModule {
  skill: EnglishSkillFocus;
  cheatSheetTitleThai: string;
  cheatSheetBulletsThai: string[];
  drills: TutoringDrill[];
}

export const TUTORING_MODULES: Record<EnglishSkillFocus, SkillTutorModule> = {
  part_of_speech: {
    skill: 'part_of_speech',
    cheatSheetTitleThai: 'สูตรลัด Part of Speech (ชนิดของคำ)',
    cheatSheetBulletsThai: [
      'หน้า Noun / หลัง Verb to be มักเป็น Adjective (เช่น financial, careful)',
      'ขยาย Verb หรือวางหน้า Adjective มักเป็น Adverb ลงท้าย -ly (เช่น immediately, chemically)',
      'หลัง a / an / the / your / คำบุพบท (upon, of) ต้องเป็น Noun (เช่น receipt, irregularities)',
    ],
    drills: [
      {
        id: 'tut-pos-1',
        sentenceEn: 'The detective checked the security footage [ ________ ] before making an arrest.',
        promptThai: 'คำใดวางหลังกรรมเพื่อขยายกริยา "checked"?',
        options: ['careful', 'carefully', 'carefulness', 'care'],
        correctIndex: 1,
        explanationThai: 'ใช้ Adverb "carefully" (อย่างระมัดระวัง) เพื่อขยายกริยา checked',
      },
      {
        id: 'tut-pos-2',
        sentenceEn: 'All confidential files require official [ ________ ] from the police chief.',
        promptThai: 'หลัง Adjective "official" ต้องตามด้วยคำนามข้อใด?',
        options: ['approve', 'approved', 'approval', 'approvingly'],
        correctIndex: 2,
        explanationThai: 'approval (n.) แปลว่า การอนุมัติ วางหลังคำคุณศัพท์ official',
      },
    ],
  },
  grammar: {
    skill: 'grammar',
    cheatSheetTitleThai: 'สูตรลัด Grammar & Tense (ไวยากรณ์)',
    cheatSheetBulletsThai: [
      'มีคำบอกเวลาในอดีตชัดเจน (yesterday, at 8:00 AM, last night) → ใช้ Past Simple (V.2)',
      'เหตุการณ์เกิดจบก่อนอีกเหตุการณ์ในอดีต (By the time + V.2) → ใช้ Past Perfect (had + V.3)',
      'จำสำนวนบุพบทคู่: Regardless of, responsible for, at + บ้านเลขที่',
    ],
    drills: [
      {
        id: 'tut-gram-1',
        sentenceEn: 'By the time the guards reached the vault, the thief [ ________ ] through the roof.',
        promptThai: 'เหตุการณ์ "โจรหนีไปแล้วก่อนที่ยามจะมาถึง" ใช้ข้อใด?',
        options: ['escapes', 'had already escaped', 'is escaping', 'will escape'],
        correctIndex: 1,
        explanationThai: 'ใช้ Past Perfect (had + V.3) เพื่อบอกเหตุการณ์ที่เกิดเสร็จสิ้นก่อนอีกเหตุการณ์ในอดีต (reached)',
      },
      {
        id: 'tut-gram-2',
        sentenceEn: 'The suspect left his hotel room [ ________ ] 11:30 PM last night.',
        promptThai: 'หน้าเวลาที่เจาะจง (11:30 PM) ใช้คำบุพบทใด?',
        options: ['in', 'on', 'at', 'between'],
        correctIndex: 2,
        explanationThai: 'ใช้ "at" นำหน้าเวลาเจาะจง (at 11:30 PM) และบ้านเลขที่เสมอ',
      },
    ],
  },
  vocabulary: {
    skill: 'vocabulary',
    cheatSheetTitleThai: 'สูตรลัด Vocabulary (คำศัพท์สืบสวน & TOEIC)',
    cheatSheetBulletsThai: [
      'แยกคำหมวดเอกสาร/การเงิน: invoice (ใบแจ้งหนี้), receipt (ใบเสร็จ/การได้รับ), exempt (ได้รับการยกเว้น)',
      'แยกคำหมวดอาชญากรรม/ไซเบอร์: erase (ลบ), culprit (คนร้าย), confiscate (ยึดของกลาง)',
      'ดูบริบทรอบช่องว่างว่าความหมายเชิงบวกหรือเชิงลบก่อนเลือกคำ',
    ],
    drills: [
      {
        id: 'tut-voc-1',
        sentenceEn: 'Customs officers decided to [ ________ ] the undeclared antique statues at the airport.',
        promptThai: 'คำใดแปลว่า "ยึดของกลาง" ได้ตรงบริบทศุลกากร?',
        options: ['confiscate', 'decorate', 'celebrate', 'entertain'],
        correctIndex: 0,
        explanationThai: 'confiscate (v.) แปลว่า ยึดทรัพย์/ยึดของกลางที่ผิดกฎหมาย',
      },
      {
        id: 'tut-voc-2',
        sentenceEn: 'Please keep your computer [ ________ ] secret and do not share it with strangers.',
        promptThai: 'คำใดแปลว่า "รหัสผ่าน" เพื่อความปลอดภัย?',
        options: ['receipt', 'password', 'package', 'schedule'],
        correctIndex: 1,
        explanationThai: 'password (n.) แปลว่า รหัสผ่าน',
      },
    ],
  },
  listening_accent: {
    skill: 'listening_accent',
    cheatSheetTitleThai: 'สูตรลัด Listening & Accents (ฟังจับสำเนียง)',
    cheatSheetBulletsThai: [
      'จับ "ใคร - ทำอะไร - ที่ไหน - กี่โมง" (Wh-questions) ในประโยคแรกๆ ของคลิป',
      'ระวังตัวเลขเวลา (เช่น eleven fifteen = 11:15, nine fifty = 9:50) และสถานที่ (Zone C, House 24)',
      'ลองปรับความเร็ว 0.85x หรือ 0.75x แล้วอ่านตามซับไตเติลทีละคำเพื่อฝึกหูให้ชินกับสำเนียง US/UK/AU',
    ],
    drills: [
      {
        id: 'tut-lis-1',
        sentenceEn: 'Transcript: "The delivery van arrived at Pier 9 at ten forty-five PM, not midnight."',
        promptThai: 'จากข้อความ รถตู้ส่งของมาถึงท่าเรือเวลาใด?',
        options: ['22:00 น.', '22:45 น.', '23:15 น.', '00:00 น.'],
        correctIndex: 1,
        explanationThai: '"ten forty-five PM" คือ 10:45 PM หรือ 22:45 น. ส่วน midnight (เที่ยงคืน) เป็นข้อมูลหลอก',
      },
      {
        id: 'tut-lis-2',
        sentenceEn: 'Transcript: "Keep the wooden crate in Zone B until the manager signs the form."',
        promptThai: 'ผู้พูดสั่งให้เก็บลังไม้ไว้ที่ไหน?',
        options: ['โซน A', 'โซน B', 'โซน C', 'หน้าประตูทางออก'],
        correctIndex: 1,
        explanationThai: 'ประโยคระบุชัดเจนว่า "in Zone B"',
      },
    ],
  },
  reading: {
    skill: 'reading',
    cheatSheetTitleThai: 'สูตรลัด Reading Comprehension (อ่านจับใจความ)',
    cheatSheetBulletsThai: [
      'ระวังคำปฏิเสธในประโยค! เช่น did not, never, instead of (มักเป็นตัวหลอกในช้อยส์)',
      'อ่านชื่อผู้ส่ง-ผู้รับ และเงื่อนไข (unless, until, because) ให้จบประโยคก่อนตอบ',
      'จับคำสำคัญ (Keywords) เช่น intact = สภาพสมบูรณ์ไม่ถูกเปิด, culprit = คนร้าย',
    ],
    drills: [
      {
        id: 'tut-read-1',
        sentenceEn: 'Memo: "I did not open the safe or take any cash. I only borrowed the backup key for Room 12."',
        promptThai: 'จากบันทึก ผู้เขียนยอมรับว่าทำอะไร?',
        options: ['เปิดตู้เซฟ', 'หยิบเงินสดไป', 'ยืมกุญแจสำรองห้อง 12', 'เปลี่ยนรหัสตู้เซฟ'],
        correctIndex: 2,
        explanationThai: 'ผู้เขียนปฏิเสธการเปิดตู้เซฟและหยิบเงิน (did not...) แต่ยอมรับว่ายืมกุญแจสำรองห้อง 12 (only borrowed...)',
      },
      {
        id: 'tut-read-2',
        sentenceEn: 'Security Log: "Do not break the lab seal; keep the container intact until inspection."',
        promptThai: 'คำว่า "intact" ในบันทึกรักษาความปลอดภัยหมายความว่าอย่างไร?',
        options: ['เปิดออกตรวจสอบทันที', 'คงสภาพสมบูรณ์ไม่ถูกเปิดแกะ', 'ทิ้งลงถังขยะ', 'ส่งกลับโรงงาน'],
        correctIndex: 1,
        explanationThai: 'intact (adj.) แปลว่า คงสภาพเดิม ไม่บุบสลาย ไม่ถูกเปิดแกะ',
      },
    ],
  },
};
