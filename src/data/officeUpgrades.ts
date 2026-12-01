import type {
  DeskItemId,
  DeskStationItem,
  DetectiveOutfit,
  DetectiveOutfitId,
  DetectiveRank,
  OfficeUpgrade,
} from '../types/game';

export const DETECTIVE_OUTFITS: DetectiveOutfit[] = [
  {
    id: 'classic',
    nameThai: 'โค้ทนักสืบคลาสสิก',
    price: 0,
    hat: '#785a3c',
    outfit: '#9a7b56',
    accent: '#d97706',
    descThai: 'ชุดประจำตัวนักสืบสีน้ำตาลอบอุ่น พร้อมหมวกเฟโดราคู่ใจ',
  },
  {
    id: 'noir',
    nameThai: 'สูทสายลับ Noir Midnight',
    price: 350,
    hat: '#0f172a',
    outfit: '#1e293b',
    accent: '#ef4444',
    descThai: 'สูทสีดำขรึมพร้อมเนคไทแดงเข้ม สไตล์นักสืบฟิล์มนัวร์',
  },
  {
    id: 'cyber',
    nameThai: 'แจ็กเก็ต Cyber Neon',
    price: 500,
    hat: '#0e7490',
    outfit: '#164e63',
    accent: '#22d3ee',
    descThai: 'ชุดสืบสวนยุคไซเบอร์สีฟ้า-นีออน เท่ล้ำสมัย',
  },
  {
    id: 'formal',
    nameThai: 'สูทกิตติมศักดิ์ผู้บัญชาการ',
    price: 750,
    hat: '#1e3a8a',
    outfit: '#1d4ed8',
    accent: '#facc15',
    descThai: 'ชุดทางการสีน้ำเงินเข้มประดับแถบทองระดับสารวัตรใหญ่',
  },
];

export const OUTFIT_MAP: Record<DetectiveOutfitId, DetectiveOutfit> = {
  classic: DETECTIVE_OUTFITS[0],
  noir: DETECTIVE_OUTFITS[1],
  cyber: DETECTIVE_OUTFITS[2],
  formal: DETECTIVE_OUTFITS[3],
};

export const DESK_STATION_ITEMS: DeskStationItem[] = [
  {
    id: 'potted_plant',
    icon: 'potted_plant',
    nameThai: 'กระบองเพชรจิ๋ว Pixel',
    price: 180,
    descThai: 'วางประดับโต๊ะนักสืบให้ดูสดชื่นสบายตา (สไตล์แต่งห้อง)',
  },
  {
    id: 'typewriter',
    icon: 'keyboard',
    nameThai: 'เครื่องพิมพ์ดีดวินเทจ',
    price: 320,
    descThai: 'สำหรับพิมพ์บันทึกสำนวนคดีบนโต๊ะทำงาน',
  },
  {
    id: 'gramophone',
    icon: 'album',
    nameThai: 'เครื่องเล่นแผ่นเสียง Lo-Fi',
    price: 450,
    descThai: 'เฟอร์นิเจอร์สุดคลาสสิก เพิ่มบรรยากาศห้องนักสืบ',
  },
  {
    id: 'globe',
    icon: 'public',
    nameThai: 'ลูกโลกจำลองคดีข้ามชาติ',
    price: 550,
    descThai: 'ลูกโลกหมุนได้ประดับโต๊ะ สำหรับวางแผนคดีระดับโลก',
  },
  {
    id: 'nongtui_plush',
    icon: 'pets',
    nameThai: 'ตุ๊กตาน้องตุ้ยคาปิบาร่า',
    price: 250,
    descThai: 'ตุ๊กตาคาปิบาร่าหน้าเบื่อโลก ของที่ระลึกจากคดีอีเวนต์ EVT-001!',
  },
];

export const DESK_ITEM_MAP: Record<DeskItemId, DeskStationItem> = {
  potted_plant: DESK_STATION_ITEMS[0],
  typewriter: DESK_STATION_ITEMS[1],
  gramophone: DESK_STATION_ITEMS[2],
  globe: DESK_STATION_ITEMS[3],
  nongtui_plush: DESK_STATION_ITEMS[4],
};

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
