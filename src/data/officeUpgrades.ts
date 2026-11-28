import type { DetectiveRank, OfficeUpgrade } from '../types/game';

export const OFFICE_UPGRADES: OfficeUpgrade[] = [
  {
    id: 'coffee_machine',
    icon: 'coffee_maker',
    nameThai: 'เครื่องชงกาแฟ Pixel Espresso',
    price: 400,
    perkThai: 'กันพลาดฟรี 1 ครั้ง/วัน เมื่อตอบผิดครั้งแรกโดยไม่เสียโบนัส First-Try',
  },
  {
    id: 'brass_lamp',
    icon: 'lightbulb',
    nameThai: 'โคมไฟตั้งโต๊ะทองเหลือง',
    price: 600,
    perkThai: 'เพิ่ม EXP ที่ได้รับ +10% จากทุกคดีที่ปิดสำเร็จ',
  },
  {
    id: 'big_board',
    icon: 'dashboard_customize',
    nameThai: 'กระดานคดีขนาดใหญ่',
    price: 850,
    perkThai: 'เพิ่มจำนวนคดีสุ่มบนกระดานประจำวันจาก 3 เป็น 4 คดี',
  },
  {
    id: 'office_cat',
    icon: 'pets',
    nameThai: 'แมวนักสืบ (Tuxedo Cat)',
    price: 1200,
    perkThai: 'คาบคำใบ้ฟรี (ตัดตัวเลือกผิด 1 ข้อ) ทุกๆ 2 วัน',
  },
  {
    id: 'bookshelf',
    icon: 'menu_book',
    nameThai: 'ชั้นหนังสืออ้างอิง TOEIC',
    price: 1500,
    perkThai: 'ปลดล็อกปุ่ม "คู่มือไวยากรณ์ย่อ" ไว้เปิดดูระหว่างทำคดีได้ตลอด',
  },
];

export const DETECTIVE_RANKS: DetectiveRank[] = [
  {
    level: 1,
    title: 'Rookie Private Eye',
    titleThai: 'นักสืบฝึกหัด',
    minXp: 0,
    maxDifficulty: 2,
    cashBonusPercent: 0,
  },
  {
    level: 2,
    title: 'Junior Detective',
    titleThai: 'นักสืบชั้นต้น',
    minXp: 200,
    maxDifficulty: 3,
    cashBonusPercent: 5,
  },
  {
    level: 3,
    title: 'Senior Investigator',
    titleThai: 'สารวัตรสืบสวนอาวุโส',
    minXp: 450,
    maxDifficulty: 4,
    cashBonusPercent: 15,
  },
  {
    level: 4,
    title: 'Chief Special Agent',
    titleThai: 'หัวหน้าหน่วยคดีพิเศษ',
    minXp: 900,
    maxDifficulty: 5,
    cashBonusPercent: 25,
  },
];

export function getRankInfo(xp: number): {
  current: DetectiveRank;
  next: DetectiveRank | null;
} {
  let current = DETECTIVE_RANKS[0];
  for (const rank of DETECTIVE_RANKS) {
    if (xp >= rank.minXp) {
      current = rank;
    }
  }
  const next = DETECTIVE_RANKS.find((r) => r.minXp > current.minXp) ?? null;
  return { current, next };
}

export function getSkillLevelInfo(skillXp: number): {
  level: number;
  xpInLevel: number;
  xpForNext: number;
} {
  const xpPerLevel = 100;
  const level = Math.floor(skillXp / xpPerLevel) + 1;
  const xpInLevel = skillXp % xpPerLevel;
  return { level, xpInLevel, xpForNext: xpPerLevel };
}
