import type { DetectiveCase } from '../../types/game';

export const CASES_BATCH_1: DetectiveCase[] = [
  {
    id: 'case-cyber-01',
    caseNumber: 'CYB-014',
    titleThai: 'คดีอีเมลฟิชชิ่งห้องเซิร์ฟเวอร์',
    titleEnglish: 'The Phishing Server Breach',
    category: 'cyber',
    difficulty: 1,
    rewardCash: 1200,
    rewardXp: 150,
    clientDepartment: 'กองบังคับการปราบปรามอาชญากรรมไซเบอร์',
    sceneLocation: 'ห้องควบคุมเซิร์ฟเวอร์ ชั้น 12 บริษัท NexaCore',
    briefingThai:
      'ข้อมูลลูกค้าของบริษัท NexaCore ถูกดูดออกไปเมื่อคืนเวลา 23:15 น. ตำรวจพบว่ามีคนส่งอีเมลปลอมหลอกขอรหัสผ่านจากพนักงาน แต่ผู้ต้องสงสัยทั้ง 3 คนต่างอ้างว่าไม่ใช่ฝีมือตัวเอง จงใช้ทักษะภาษาอังกฤษจับผิดหลักฐาน!',
    suspects: [
      {
        id: 's-mina',
        name: 'Mina Park',
        role: 'Junior SysAdmin',
        avatarId: 'hacker',
        alibiThai: 'อ้างว่ากลับบ้านตั้งแต่ 19:00 น. และไม่ได้แตะระบบอีเมลเลย',
        alibiEnglish: 'I left the office at 7 PM and never touched the mail server.',
      },
      {
        id: 's-victor',
        name: 'Victor Vance',
        role: 'External IT Auditor',
        avatarId: 'executive',
        alibiThai: 'อ้างว่ากำลังตรวจระบบความปลอดภัยจากโรงแรม',
        alibiEnglish: 'I was conducting a routine security check from my hotel room.',
      },
      {
        id: 's-ken',
        name: 'Kenji Sato',
        role: 'Night Security Guard',
        avatarId: 'guard',
        alibiThai: 'อ้างว่าเดินตรวจตราอยู่ชั้นล่างตลอดคืน',
        alibiEnglish: 'I patrolled the ground floor lobby all night long.',
      },
    ],
    challenges: [
      {
        id: 'cyb1-c1',
        titleThai: 'หลักฐาน #1: อีเมลแจ้งเตือนปลอม',
        evidenceType: 'email',
        skillFocus: 'part_of_speech',
        toeicPart: 5,
        evidenceText:
          'Subject: URGENT ACCOUNT UPDATE\n"Please verify your login credentials [ ________ ] to avoid account suspension."',
        promptThai: 'แฮกเกอร์เขียนอีเมลปลอมตกหล่นคำวิเศษณ์ (Adverb) เพื่อขยายกริยา "verify" ควรเติมคำใดให้ถูกต้องตามหลัก Part of Speech?',
        options: ['immediate', 'immediately', 'immediacy', 'immediateness'],
        correctIndex: 1,
        thaiExplanation:
          'ตอบ immediately (adv.) เพราะวางไว้หลังกรรม (your login credentials) เพื่อขยายกริยา "verify" ว่าให้ยืนยัน "อย่างเร่งด่วนทันที" ส่วน immediate เป็น adjective และ immediacy เป็น noun',
        vocabNotes: [
          { word: 'credentials', pos: 'n.', meaningThai: 'ข้อมูลยืนยันตัวตน / รหัสผ่าน' },
          { word: 'suspension', pos: 'n.', meaningThai: 'การระงับชั่วคราว' },
          { word: 'immediately', pos: 'adv.', meaningThai: 'ทันทีทันใด' },
        ],
        clueUnlockedThai:
          'IP ต้นทางของอีเมลถูกส่งมาจาก Proxy ในโรงแรม Grand Metro ซึ่งตรงกับที่พักของ Victor Vance!',
      },
      {
        id: 'cyb1-c2',
        titleThai: 'หลักฐาน #2: ข้อความเสียงจากห้องเซิร์ฟเวอร์',
        evidenceType: 'voicemail',
        skillFocus: 'listening_accent',
        toeicPart: 4,
        accent: 'US',
        audioScript:
          'Hey, this is an automated log alert. An unauthorized external auditor accessed the main database at eleven fifteen PM using a temporary hotel VPN.',
        evidenceText: '🔊 กดปุ่ม Play เพื่อฟังบันทึกเสียงระบบแจ้งเตือนอัตโนมัติ (สำเนียง US)',
        promptThai: 'จากไฟล์เสียง ระบบตรวจพบว่าใครเป็นผู้เข้าถึงฐานข้อมูลหลักในเวลา 23:15 น.?',
        options: [
          'พนักงานรักษาความปลอดภัยกะดึก',
          'ผู้ตรวจสอบระบบภายนอก (External Auditor)',
          'ผู้ดูแลระบบรุ่นน้อง (Junior SysAdmin)',
          'ผู้จัดการฝ่ายการเงิน',
        ],
        correctIndex: 1,
        thaiExplanation:
          'ในเสียงพูดว่า "An unauthorized external auditor accessed the main database at 11:15 PM using a temporary hotel VPN." ซึ่งหมายถึงผู้ตรวจสอบภายนอกที่เข้าใช้ผ่าน VPN ของโรงแรม',
        vocabNotes: [
          { word: 'unauthorized', pos: 'adj.', meaningThai: 'ที่ไม่ได้รับอนุญาต' },
          { word: 'auditor', pos: 'n.', meaningThai: 'ผู้ตรวจสอบบัญชี/ระบบ' },
        ],
        clueUnlockedThai:
          'ยืนยันชัดว่าเวลา 23:15 น. มีการเชื่อมต่อจาก VPN โรงแรมด้วยสิทธิ์ Auditor',
      },
      {
        id: 'cyb1-c3',
        titleThai: 'หลักฐาน #3: บันทึกแชทที่ถูกลบ',
        evidenceType: 'chat_log',
        skillFocus: 'vocabulary',
        toeicPart: 5,
        evidenceText:
          'Unknown User: "Don\'t worry, I will [ ________ ] all the server access logs before midnight so nobody can trace me."',
        promptThai: 'คำศัพท์ใดแปลว่า "ลบ / ทำให้หายไป" ได้ตรงบริบทของคนร้ายมากที่สุด?',
        options: ['install', 'erase', 'approve', 'deliver'],
        correctIndex: 1,
        thaiExplanation:
          'erase (v.) แปลว่า ลบออก/ลบล้าง เหมาะกับบริบทการลบบันทึก (access logs) เพื่อไม่ให้ตามรอยได้ ส่วน install (ติดตั้ง), approve (อนุมัติ), deliver (ส่งมอบ) ไม่ตรงความหมาย',
        vocabNotes: [
          { word: 'erase', pos: 'v.', meaningThai: 'ลบออก, ลบล้าง' },
          { word: 'trace', pos: 'v.', meaningThai: 'แกะรอย, ติดตาม' },
        ],
        clueUnlockedThai:
          'บัญชีที่พยายามรันคำสั่งลบ Log คือบัญชีชั่วคราวของ Victor Vance!',
      },
    ],
    culpritId: 's-victor',
    verdictSummaryThai:
      'Victor Vance ผู้ตรวจสอบระบบภายนอกใช้สิทธิ์เข้าถึงจากโรงแรม Grand Metro ส่งอีเมลฟิชชิ่งและแอบดูดข้อมูลลูกค้าเวลา 23:15 น. ก่อนพยายามลบ Log ทิ้ง!',
  },
  {
    id: 'case-finance-01',
    caseNumber: 'FIN-029',
    titleThai: 'คดีใบแจ้งหนี้ล่องหน',
    titleEnglish: 'The Phantom Invoice',
    category: 'financial',
    difficulty: 2,
    rewardCash: 1800,
    rewardXp: 220,
    clientDepartment: 'แผนกอาชญากรรมทางเศรษฐกิจ',
    sceneLocation: 'ฝ่ายบัญชี อาคาร BlueWater Tower',
    briefingThai:
      'เงินบริษัทหายไป $45,000 ผ่านการโอนจ่ายใบแจ้งหนี้บริษัทผี (Shell Company) ที่ไม่มีอยู่จริง มีพนักงาน 3 คนที่มีสิทธิ์อนุมัติการจ่ายเงิน จงตรวจเอกสารการเงินเพื่อหาตัวคนโกง!',
    suspects: [
      {
        id: 's-claire',
        name: 'Claire Bennett',
        role: 'Senior Accountant',
        avatarId: 'accountant',
        alibiThai: 'อ้างว่าเธอลาพักร้อนไปต่างจังหวัดตั้งแต่สัปดาห์ก่อนแล้ว',
        alibiEnglish: 'I have been on vacation out of town since last Monday.',
      },
      {
        id: 's-arthur',
        name: 'Arthur Lin',
        role: 'Procurement Lead',
        avatarId: 'executive',
        alibiThai: 'อ้างว่าเซ็นรับเฉพาะของที่มีใบส่งสินค้าจริงเท่านั้น',
        alibiEnglish: 'I only sign off on orders with verified delivery receipts.',
      },
      {
        id: 's-derek',
        name: 'Derek Cole',
        role: 'Junior Clerk',
        avatarId: 'butler',
        alibiThai: 'อ้างว่าไม่มีรหัสผ่านอนุมัติยอดเกิน $5,000',
        alibiEnglish: 'I do not have clearance to approve transfers over $5,000.',
      },
    ],
    challenges: [
      {
        id: 'fin1-c1',
        titleThai: 'หลักฐาน #1: บันทึกข้อความอนุมัติโอนเงิน',
        evidenceType: 'document',
        skillFocus: 'grammar',
        toeicPart: 5,
        evidenceText:
          'Memo Date: Yesterday, 14:30\n"The senior accountant [ ________ ] the wire transfer of $45,000 yesterday afternoon."',
        promptThai: 'สังเกตคำบอกเวลา "yesterday afternoon" ควรเลือกกริยา Tense ใดให้ถูกต้อง?',
        options: ['approves', 'approved', 'will approve', 'has been approving'],
        correctIndex: 1,
        thaiExplanation:
          'มีคำระบุเวลาในอดีตชัดเจนคือ "yesterday afternoon" จึงต้องใช้ Past Simple Tense (approved) เพื่อระบุเหตุการณ์ที่เกิดขึ้นและจบลงแล้วเมื่อวานนี้',
        vocabNotes: [
          { word: 'wire transfer', pos: 'n.', meaningThai: 'การโอนเงินทางอิเล็กทรอนิกส์' },
          { word: 'approve', pos: 'v.', meaningThai: 'อนุมัติ' },
        ],
        clueUnlockedThai:
          'บันทึกการโอนเงินระบุว่า "Senior Accountant" เป็นคนอนุมัติเมื่อวาน ทั้งที่ Claire อ้างว่าลาพักร้อนตั้งแต่สัปดาห์ก่อน!',
      },
      {
        id: 'fin1-c2',
        titleThai: 'หลักฐาน #2: ใบแจ้งหนี้ปลอม',
        evidenceType: 'document',
        skillFocus: 'part_of_speech',
        toeicPart: 6,
        evidenceText:
          'Invoice #9921 — Apex Supplies Ltd.\n"All consulting services must be paid in full upon [ ________ ] of this invoice."',
        promptThai: 'หลังคำบุพบท "upon" ต้องตามด้วยคำนาม (Noun) ข้อใดคือคำนามที่ถูกต้อง?',
        options: ['receive', 'received', 'receipt', 'receptive'],
        correctIndex: 2,
        thaiExplanation:
          'upon (prep.) แปลว่า "เมื่อ..." ต้องตามด้วยคำนามเสมอ คำว่า receipt (n.) แปลว่า "การได้รับ" (upon receipt of = เมื่อได้รับเอกสารนี้)',
        vocabNotes: [
          { word: 'upon receipt of', pos: 'phrase', meaningThai: 'เมื่อได้รับ...' },
          { word: 'in full', pos: 'adv.', meaningThai: 'เต็มจำนวน' },
        ],
        clueUnlockedThai:
          'พบลายน้ำดิจิทัลบนใบแจ้งหนี้ปลอมว่าถูกสร้างจากเครื่องแล็ปท็อปส่วนตัวของ Claire Bennett!',
      },
      {
        id: 'fin1-c3',
        titleThai: 'หลักฐาน #3: ข้อความเสียงจากธนาคาร',
        evidenceType: 'voicemail',
        skillFocus: 'listening_accent',
        toeicPart: 3,
        accent: 'US',
        audioScript:
          'Hello, this is Metro Bank fraud desk. The forty-five thousand dollar transfer was routed to a personal offshore account registered under C. Bennett.',
        evidenceText: '🔊 กดปุ่ม Play เพื่อฟังรายงานจากฝ่ายป้องกันทุจริตของธนาคาร (สำเนียง US)',
        promptThai: 'ธนาคารแจ้งว่าเงิน $45,000 ถูกโอนไปยังบัญชีปลายทางแบบใด?',
        options: [
          'บัญชีบริษัทซัพพลายเออร์ที่ถูกต้อง',
          'บัญชีส่วนตัวในต่างประเทศในชื่อ C. Bennett',
          'บัญชีเงินเดือนของพนักงานฝ่ายจัดซื้อ',
          'บัญชีบริจาคการกุศล',
        ],
        correctIndex: 1,
        thaiExplanation:
          'ในเสียงระบุว่า "routed to a personal offshore account registered under C. Bennett" ซึ่งแปลว่าถูกส่งไปยังบัญชีส่วนตัวในต่างประเทศที่จดทะเบียนในชื่อ C. Bennett',
        vocabNotes: [
          { word: 'offshore account', pos: 'n.', meaningThai: 'บัญชีในต่างประเทศ' },
          { word: 'fraud', pos: 'n.', meaningThai: 'การฉ้อโกง' },
        ],
        clueUnlockedThai:
          'หลักฐานมัดตัวแน่นหนาว่า Claire Bennett โกหกเรื่องลาพักร้อนและโอนเงินเข้าบัญชีตัวเอง',
      },
    ],
    culpritId: 's-claire',
    verdictSummaryThai:
      'Claire Bennett สร้างใบแจ้งหนี้ปลอมและอนุมัติโอนเงิน $45,000 เข้าบัญชีต่างประเทศของตัวเอง โดยอ้างว่าลาพักร้อนเพื่อสร้างหลักฐานเท็จ!',
  },
];
