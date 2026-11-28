import type { DetectiveCase } from '../../types/game';

export const CASES_BATCH_2: DetectiveCase[] = [
  {
    id: 'case-intl-01',
    caseNumber: 'INT-042',
    titleThai: 'คดีตู้คอนเทนเนอร์ข้ามแดน',
    titleEnglish: 'The Diplomatic Manifest',
    category: 'international',
    difficulty: 3,
    rewardCash: 2500,
    rewardXp: 300,
    clientDepartment: 'หน่วยประสานงานศุลกากรระหว่างประเทศ',
    sceneLocation: 'ท่าอากาศยานนานาชาติ คลังสินค้าโซน C',
    briefingThai:
      'มีการลักลอบนำเข้าวัตถุโบราณผิดกฎหมายโดยสวมรอยเป็น "อุปกรณ์การแพทย์ฉุกเฉิน" ในเอกสารศุลกากร ตรวจสอบใบสำแดงสินค้าและเสียงสนทนาเพื่อหาคนร้ายตัวจริง!',
    suspects: [
      {
        id: 's-julian',
        name: 'Julian Sterling',
        role: 'Trade Attaché',
        avatarId: 'diplomat',
        alibiThai: 'อ้างว่าไม่ได้เกี่ยวข้องกับการจัดส่งสินค้าโซน C เลย',
        alibiEnglish: 'I have no involvement with any cargo shipments in Zone C.',
      },
      {
        id: 's-nina',
        name: 'Nina Alvarez',
        role: 'Customs Broker',
        avatarId: 'accountant',
        alibiThai: 'อ้างว่าตรวจสอบเอกสารตามขั้นตอนปกติทุกอย่าง',
        alibiEnglish: 'I processed the declaration forms strictly by the book.',
      },
      {
        id: 's-omar',
        name: 'Omar Farooq',
        role: 'Cargo Supervisor',
        avatarId: 'smuggler',
        alibiThai: 'อ้างว่าแค่สั่งคนยกตู้ไปเก็บตามคำสั่งหัวหน้า',
        alibiEnglish: 'I merely instructed the crew to store the crate as ordered.',
      },
    ],
    challenges: [
      {
        id: 'int1-c1',
        titleThai: 'หลักฐาน #1: ใบสำแดงสินค้าศุลกากร',
        evidenceType: 'customs_form',
        skillFocus: 'vocabulary',
        toeicPart: 5,
        evidenceText:
          'Customs Declaration Form #88B:\n"All diplomatic cargo is [ ________ ] from standard X-ray inspection under Treaty 12."',
        promptThai: 'คำใดแปลว่า "ได้รับการยกเว้น" จากการตรวจค้นตามปกติ?',
        options: ['exempt', 'exposed', 'exhausted', 'expected'],
        correctIndex: 0,
        thaiExplanation:
          'be exempt from (adj.) แปลว่า "ได้รับการยกเว้นจาก..." เป็นคำศัพท์ยอดฮิตในเอกสารราชการและข้อสอบ TOEIC ส่วน exposed (เปิดเผย), exhausted (เหนื่อยล้า), expected (คาดหวัง)',
        vocabNotes: [
          { word: 'exempt', pos: 'adj.', meaningThai: 'ได้รับการยกเว้น' },
          { word: 'cargo', pos: 'n.', meaningThai: 'สินค้าที่ขนส่งทางเรือ/เครื่องบิน' },
          { word: 'inspection', pos: 'n.', meaningThai: 'การตรวจสอบ' },
        ],
        clueUnlockedThai:
          'คนร้ายใช้สิทธิ์ "Diplomatic Exemption" (เอกสิทธิ์ทางการทูต) เพื่อเลี่ยงเครื่องสแกน X-ray!',
      },
      {
        id: 'int1-c2',
        titleThai: 'หลักฐาน #2: ดักฟังการสนทนา (สำเนียง UK)',
        evidenceType: 'voicemail',
        skillFocus: 'listening_accent',
        toeicPart: 3,
        accent: 'UK',
        audioScript:
          'Listen carefully. Keep that crate in Zone C until Friday. As a trade attaché, I can clear the customs paperwork without any trouble.',
        evidenceText: '🔊 กดปุ่ม Play เพื่อฟังเทปดักฟังจากคลังสินค้า (สำเนียง UK)',
        promptThai: 'ผู้พูดในเทปดักฟังมีตำแหน่งอะไร และสั่งให้ทำอะไร?',
        options: [
          'เจ้าหน้าที่ศุลกากร สั่งให้เปิดกล่องตรวจทันที',
          'ทูตพาณิชย์ (Trade Attaché) สั่งให้เก็บกล่องไว้ที่โซน C จนถึงวันศุกร์',
          'หัวหน้าคลังสินค้า สั่งให้ส่งกล่องกลับประเทศต้นทาง',
          'กัปตันเครื่องบิน สั่งให้ย้ายกล่องไปโซน A',
        ],
        correctIndex: 1,
        thaiExplanation:
          'ในเสียงสำเนียงอังกฤษพูดว่า "Keep that crate in Zone C until Friday. As a trade attaché, I can clear the customs paperwork..." ตรงกับตำแหน่งของ Julian Sterling',
        vocabNotes: [
          { word: 'crate', pos: 'n.', meaningThai: 'ลังไม้ขนาดใหญ่' },
          { word: 'paperwork', pos: 'n.', meaningThai: 'งานเอกสาร' },
        ],
        clueUnlockedThai:
          'เสียงในเทปยืนยันว่า Julian Sterling เป็นคนสั่งกักเก็บลังสินค้าไว้ที่โซน C เอง',
      },
      {
        id: 'int1-c3',
        titleThai: 'หลักฐาน #3: กฎการขนส่งระหว่างประเทศ',
        evidenceType: 'document',
        skillFocus: 'grammar',
        toeicPart: 6,
        evidenceText:
          'Regulation 4.2:\n"Regardless [ ________ ] diplomatic status, undeclared antiques will be confiscated immediately."',
        promptThai: 'คำบุพบทใดใช้คู่กับ "Regardless" เพื่อแปลว่า "โดยไม่คำนึงถึง"?',
        options: ['for', 'of', 'with', 'to'],
        correctIndex: 1,
        thaiExplanation:
          'สำนวนตายตัวคือ "Regardless of + คำนาม" แปลว่า "โดยไม่คำนึงถึง..." จึงต้องใช้ of เสมอ',
        vocabNotes: [
          { word: 'regardless of', pos: 'prep.', meaningThai: 'โดยไม่คำนึงถึง' },
          { word: 'confiscate', pos: 'v.', meaningThai: 'ยึดทรัพย์/ยึดของกลาง' },
        ],
        clueUnlockedThai:
          'ตำรวจสามารถยึดลังสินค้าและออกหมายจับ Julian Sterling ได้ทันทีตามกฎ 4.2!',
      },
    ],
    culpritId: 's-julian',
    verdictSummaryThai:
      'Julian Sterling ใช้ตำแหน่งทูตพาณิชย์และเอกสิทธิ์ทางการทูตลักลอบนำเข้าวัตถุโบราณ โดยสั่งเก็บลังไว้ที่โซน C เพื่อเลี่ยงการตรวจค้น!',
  },
  {
    id: 'case-narcotics-01',
    caseNumber: 'NAR-077',
    titleThai: 'คดีรหัสลับท่าเรือมืด',
    titleEnglish: 'Midnight Harbor Shipment',
    category: 'narcotics',
    difficulty: 4,
    rewardCash: 3200,
    rewardXp: 400,
    clientDepartment: 'หน่วยปราบปรามยาเสพติดพิเศษ',
    sceneLocation: 'โกดังหมายเลข 9 ท่าเรือตะวันออก',
    briefingThai:
      'สายลับรายงานว่ามีการซุกซ่อนสารเสพติดปะปนมากับสินค้าส่งออกกาแฟออร์แกนิก คืนนี้เรือกำลังจะออกจากท่า จงถอดรหัสแชทและฟังเสียงสายลับเพื่อจับตัวการใหญ่!',
    suspects: [
      {
        id: 's-rico',
        name: 'Rico Mendez',
        role: 'Harbor Logistics Manager',
        avatarId: 'smuggler',
        alibiThai: 'อ้างว่าดูแลเฉพาะตารางเดินเรือ ไม่เคยเปิดดูสินค้าข้างใน',
        alibiEnglish: 'I only manage shipping schedules and never inspect the containers.',
      },
      {
        id: 's-helena',
        name: 'Dr. Helena Wu',
        role: 'Lab Quality Inspector',
        avatarId: 'chemist',
        alibiThai: 'อ้างว่าตรวจสารเคมีในกาแฟตามตัวอย่างที่ส่งมาเท่านั้น',
        alibiEnglish: 'I only test coffee samples sent to the laboratory.',
      },
      {
        id: 's-brock',
        name: 'Brock Vance',
        role: 'Dock Foreman',
        avatarId: 'guard',
        alibiThai: 'อ้างว่าอยู่เวรประตูทางเข้า ไม่ได้เข้าไปในโกดัง 9',
        alibiEnglish: 'I stayed at the main gate all evening.',
      },
    ],
    challenges: [
      {
        id: 'nar1-c1',
        titleThai: 'หลักฐาน #1: รายงานห้องแล็บลับ',
        evidenceType: 'forensic_note',
        skillFocus: 'part_of_speech',
        toeicPart: 5,
        evidenceText:
          'Lab Note:\n"The white powder hidden inside the coffee sacks was [ ________ ] identical to synthetic narcotics."',
        promptThai: 'คำใดวางหน้าคำคุณศัพท์ "identical" เพื่อขยายความว่า "เหมือนกันในทางเคมี"?',
        options: ['chemistry', 'chemical', 'chemically', 'chemist'],
        correctIndex: 2,
        thaiExplanation:
          'identical เป็น adjective จึงต้องใช้ adverb คือ chemically (adv.) มาขยายด้านหน้า (chemically identical = เหมือนกันในทางเคมี)',
        vocabNotes: [
          { word: 'identical', pos: 'adj.', meaningThai: 'เหมือนกันทุกประการ' },
          { word: 'synthetic', pos: 'adj.', meaningThai: 'สังเคราะห์' },
        ],
        clueUnlockedThai:
          'สารที่พบเป็นยาเสพติดสังเคราะห์ที่ต้องใช้ผู้เชี่ยวชาญด้านเคมีในการผสมเพื่อหลอกสุนัขดมกลิ่น!',
      },
      {
        id: 'nar1-c2',
        titleThai: 'หลักฐาน #2: เสียงแจ้งเบาะแสจากสายลับ (สำเนียง AU)',
        evidenceType: 'voicemail',
        skillFocus: 'listening_accent',
        toeicPart: 4,
        accent: 'AU',
        audioScript:
          'Mate, listen up. The lab inspector signed off on twenty sealed crates labeled organic roast, but she swapped the manifests after midnight.',
        evidenceText: '🔊 กดปุ่ม Play เพื่อฟังเสียงสายลับจากท่าเรือ (สำเนียง AU)',
        promptThai: 'สายลับแจ้งว่าใครเป็นคนสลับใบรายการสินค้า (Manifests) หลังเที่ยงคืน?',
        options: [
          'ผู้จัดการโลจิสติกส์ท่าเรือ',
          'ผู้ตรวจสอบคุณภาพห้องแล็บ (Lab Inspector)',
          'หัวหน้าคนงานท่าเรือ',
          'กัปตันเรือสินค้า',
        ],
        correctIndex: 1,
        thaiExplanation:
          'สายลับพูดว่า "The lab inspector signed off on twenty sealed crates... but she swapped the manifests after midnight." ซึ่งตรงกับ Dr. Helena Wu',
        vocabNotes: [
          { word: 'swap', pos: 'v.', meaningThai: 'สับเปลี่ยน' },
          { word: 'manifest', pos: 'n.', meaningThai: 'บัญชีรายการสินค้า' },
        ],
        clueUnlockedThai:
          'ยืนยันว่า Dr. Helena Wu ใช้ตำแหน่งห้องแล็บปลอมแปลงเอกสารและสับเปลี่ยนลังสินค้า!',
      },
      {
        id: 'nar1-c3',
        titleThai: 'หลักฐาน #3: ข้อความเข้ารหัสในสมุดโน้ต',
        evidenceType: 'chat_log',
        skillFocus: 'reading',
        toeicPart: 7,
        evidenceText:
          'Encrypted Note:\n"Batch #404 will depart on Pier 9. Make sure the lab seal remains intact until the buyer confirms payment."',
        promptThai: 'คำว่า "intact" ในข้อความนี้หมายความว่าอย่างไร?',
        options: [
          'ถูกฉีกขาดเสียหาย',
          'ยังคงสภาพสมบูรณ์ไม่ถูกเปิดออก',
          'ถูกส่งคืนผู้ผลิต',
          'หมดอายุการใช้งาน',
        ],
        correctIndex: 1,
        thaiExplanation:
          'intact (adj.) แปลว่า "สมบูรณ์ ไม่บุบสลาย ไม่ถูกเปิดแกะ" เพื่อไม่ให้เจ้าหน้าที่สงสัยก่อนถึงมือผู้ซื้อ',
        vocabNotes: [
          { word: 'intact', pos: 'adj.', meaningThai: 'คงสภาพเดิม, ไม่เสียหาย' },
          { word: 'seal', pos: 'n.', meaningThai: 'ตราประทับ/ซีลปิดผนึก' },
        ],
        clueUnlockedThai:
          'ตำรวจบุกยึด Batch #404 ที่ท่าเรือ 9 พร้อมตราประทับห้องแล็บของ Dr. Helena Wu ได้ทันเวลา!',
      },
    ],
    culpritId: 's-helena',
    verdictSummaryThai:
      'Dr. Helena Wu ใช้ตำแหน่งนักเคมีห้องแล็บสังเคราะห์ยาเสพติดซ่อนในกระสอบกาแฟและสับเปลี่ยนใบรายการสินค้าหลังเที่ยงคืน!',
  },
  {
    id: 'case-murder-01',
    caseNumber: 'HOM-099',
    titleThai: 'คดีฆาตกรรมในคฤหาสน์เรดวูด',
    titleEnglish: 'Murder at Redwood Manor',
    category: 'murder',
    difficulty: 5,
    rewardCash: 4500,
    rewardXp: 550,
    clientDepartment: 'กองปราบปรามคดีอุกฉกรรจ์ (Homicide)',
    sceneLocation: 'ห้องสมุดคฤหาสน์ Redwood ยามค่ำคืน',
    briefingThai:
      'มหาเศรษฐี Lord Redwood ถูกพบเป็นศพในห้องสมุดที่ล็อกจากด้านในเวลา 22:00 น. มีผู้ต้องสงสัย 3 คนที่อยู่ในคฤหาสน์คืนนั้น จงจับพิรุธทางไวยากรณ์ เวลา และคำให้การเพื่อเปิดโปงฆาตกร!',
    suspects: [
      {
        id: 's-sebastian',
        name: 'Sebastian Graves',
        role: 'Head Butler',
        avatarId: 'butler',
        alibiThai: 'อ้างว่าชงชาอยู่ในห้องครัวตอน 21:45 น. และไม่ได้ขึ้นไปห้องสมุดอีกเลย',
        alibiEnglish: 'I was preparing evening tea in the kitchen at 9:45 PM.',
      },
      {
        id: 's-evelyn',
        name: 'Evelyn Redwood',
        role: 'Business Partner',
        avatarId: 'executive',
        alibiThai: 'อ้างว่าคุยโทรศัพท์ธุรกิจกับสาขาลอนดอนจนถึง 22:15 น.',
        alibiEnglish: 'I was on a business call with London until 10:15 PM.',
      },
      {
        id: 's-marcus',
        name: 'Dr. Marcus Hale',
        role: 'Family Physician',
        avatarId: 'chemist',
        alibiThai: 'อ้างว่ากำลังจัดกระเป๋ายาอยู่ในห้องรับรองแขก',
        alibiEnglish: 'I was organizing my medical bag in the guest lounge.',
      },
    ],
    challenges: [
      {
        id: 'mur1-c1',
        titleThai: 'หลักฐาน #1: รายงานนิติเวชและลำดับเวลา',
        evidenceType: 'forensic_note',
        skillFocus: 'grammar',
        toeicPart: 5,
        evidenceText:
          'Forensic Report:\n"By the time the police arrived at 10:00 PM, the culprit [ ________ ] the secret passage."',
        promptThai: 'เหตุการณ์ "คนร้ายหนีไปก่อนที่ตำรวจจะมาถึง" ต้องใช้ Past Perfect Tense ข้อใดถูกต้อง?',
        options: ['escapes', 'had already escaped', 'is escaping', 'will have escaped'],
        correctIndex: 1,
        thaiExplanation:
          'โครงสร้าง "By the time + Past Simple (arrived), Past Perfect (had + V3)" ใช้บอกว่าเหตุการณ์หนึ่ง (had already escaped) เกิดขึ้นเสร็จสิ้นก่อนอีกเหตุการณ์ในอดีต (arrived)',
        vocabNotes: [
          { word: 'culprit', pos: 'n.', meaningThai: 'ผู้กระทำความผิด/คนร้าย' },
          { word: 'passage', pos: 'n.', meaningThai: 'ทางเดินลับ/ช่องทาง' },
        ],
        clueUnlockedThai:
          'ห้องสมุดไม่ได้ล็อกตาย! ฆาตกรรู้ทางลับหลังชั้นหนังสือและหนีออกไปก่อน 22:00 น.',
      },
      {
        id: 'mur1-c2',
        titleThai: 'หลักฐาน #2: จดหมายข่มขู่บนโต๊ะทำงาน',
        evidenceType: 'document',
        skillFocus: 'part_of_speech',
        toeicPart: 6,
        evidenceText:
          'Torn Letter:\n"Unless you sign the revised will, I will make your financial [ ________ ] public."',
        promptThai: 'หลังคำคุณศัพท์ "financial" ต้องตามด้วยคำนาม (Noun) คำใดแปลว่า "การฉ้อฉล/ความผิดปกติ"?',
        options: ['irregular', 'irregularly', 'irregularities', 'irregularitying'],
        correctIndex: 2,
        thaiExplanation:
          'financial (adj.) ต้องขยายคำนาม (Noun) คำว่า irregularities (n. พหูพจน์) แปลว่า ความไม่ชอบมาพากล/ความผิดปกติทางการเงิน',
        vocabNotes: [
          { word: 'will', pos: 'n.', meaningThai: 'พินัยกรรม' },
          { word: 'irregularities', pos: 'n.', meaningThai: 'ความผิดปกติ, ความไม่ชอบมาพากล' },
        ],
        clueUnlockedThai:
          'Lord Redwood กำลังจะเปิดโปงการยักยอกเงินของคนใกล้ชิด ซึ่งคนที่รู้เรื่องพินัยกรรมมีไม่กี่คน!',
      },
      {
        id: 'mur1-c3',
        titleThai: 'หลักฐาน #3: บันทึกเสียงกล้องวงจรปิดโถงทางเดิน',
        evidenceType: 'voicemail',
        skillFocus: 'listening_accent',
        toeicPart: 4,
        accent: 'UK',
        audioScript:
          'At nine fifty PM, footsteps hurried down the butler pantry stairs, followed by a quiet clink of a silver tea tray and a master key.',
        evidenceText: '🔊 กดปุ่ม Play เพื่อฟังเสียงจากไมโครโฟนโถงทางเดินเวลา 21:50 น. (สำเนียง UK)',
        promptThai: 'เสียงเวลา 21:50 น. บ่งชี้ถึงสิ่งของของใครที่ถูกใช้ใกล้ทางลับ?',
        options: [
          'กระเป๋ายาของหมอประจำตัว',
          'ถาดน้ำชาเงินและกุญแจมาสเตอร์ของหัวหน้าพ่อบ้าน',
          'โทรศัพท์มือถือของหุ้นส่วนธุรกิจ',
          'ร่มของคนขับรถ',
        ],
        correctIndex: 1,
        thaiExplanation:
          'เสียงพูดว่า "down the butler pantry stairs, followed by a quiet clink of a silver tea tray and a master key" ชี้ชัดไปที่ Sebastian Graves หัวหน้าพ่อบ้าน!',
        vocabNotes: [
          { word: 'pantry', pos: 'n.', meaningThai: 'ห้องเตรียมอาหาร/เครื่องดื่ม' },
          { word: 'clink', pos: 'n.', meaningThai: 'เสียงกระทบกันเบาๆ ของโลหะ/แก้ว' },
        ],
        clueUnlockedThai:
          'พบรอยนิ้วมือของ Sebastian Graves บนกุญแจมาสเตอร์ทางลับหลังชั้นหนังสือ!',
      },
    ],
    culpritId: 's-sebastian',
    verdictSummaryThai:
      'Sebastian Graves หัวหน้าพ่อบ้านใช้กุญแจมาสเตอร์และทางลับหลังห้องสมุดลงมือสังหาร Lord Redwood เพื่อปิดบังการยักยอกเงินก่อนพินัยกรรมใหม่จะมีผล!',
  },
];
