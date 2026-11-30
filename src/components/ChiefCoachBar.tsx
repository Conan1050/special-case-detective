import React from 'react';
import { PixelAvatar } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface ChiefCoachBarProps {
  step: number;
  onNext: () => void;
  onSkip: () => void;
  onFinish: () => void;
}

const STEP_MESSAGES: Record<number, { title: string; desc: string }> = {
  0: {
    title: 'ขั้นที่ 1/7: เลือกรับคดีบนกระดาน',
    desc: 'กดปุ่ม "รับทำคดีนี้" ที่ไฮไลต์สีทอง เพื่อเปิดแฟ้มคดีและเข้าสู่ห้องสืบสวนครับ',
  },
  1: {
    title: 'ขั้นที่ 2/7: เลือกสอบปากคำผู้ต้องสงสัย',
    desc: 'คลิกการ์ดผู้ต้องสงสัยที่ไฮไลต์สีทอง เพื่อเริ่มซักถามเก็บหลักฐานเข้าแฟ้ม',
  },
  2: {
    title: 'ขั้นที่ 3/7: สอบปากคำ & เบิกไฟล์ HQ ให้ครบทุกชิ้น',
    desc: 'กด "ถาม →" กับผู้ต้องสงสัยทุกคนให้ครบ (กด "แปลคำถาม" หรือจิ้มคำศัพท์ได้) และอย่าลืมกดเบิกไฟล์ HQ ด้านล่างจนเก็บหลักฐานครบ!',
  },
  3: {
    title: 'ขั้นที่ 4/7: เก็บหลักฐานครบแล้ว! เปิดโต๊ะตรวจหลักฐาน',
    desc: 'เก็บหลักฐานครบทุกชิ้นแล้ว กดแท็บ "2. โต๊ะตรวจหลักฐาน" ที่ไฮไลต์เพื่อเริ่มจับผิดภาษาอังกฤษครับ',
  },
  4: {
    title: 'ขั้นที่ 5/7: ไขหลักฐานภาษาอังกฤษให้ครบทุกชิ้น',
    desc: 'อ่านหลักฐาน (จิ้มคำศัพท์แปลทีละคำได้) หรือฟังเสียงพร้อมซับทีละคำ แล้วเลือกคำตอบที่ถูกต้องให้ครบทุกข้อ!',
  },
  5: {
    title: 'ขั้นที่ 6/7: ไขเบาะแสครบแล้ว! ไปหน้าสรุปสำนวน',
    desc: 'ตรวจหลักฐานครบทุกชิ้นแล้ว กดแท็บ "3. สรุปสำนวน & ชี้ตัวคนร้าย" ที่ไฮไลต์เพื่อเทียบคำอ้างและปิดคดีครับ',
  },
  6: {
    title: 'ขั้นที่ 7/7: เทียบคำอ้าง & ชี้ตัวคนร้าย',
    desc: 'หน้านี้จะรวมหลักฐานที่ไขได้มาเทียบกับคำอ้างของผู้ต้องสงสัย — เก็บหลักฐานให้ครบแล้วกด "ชี้ตัว" ได้เลย!',
  },
};

export const ChiefCoachBar: React.FC<ChiefCoachBarProps> = ({ step, onNext, onSkip, onFinish }) => {
  const info = STEP_MESSAGES[step];
  if (!info) return null;
  const isLast = step === 6;

  return (
    <div className="chief-coach-bar" role="status" aria-live="polite">
      <div className="chief-coach-inner pixel-panel">
        <div className="chief-coach-avatar">
          <PixelAvatar avatarId="chief" size={56} />
        </div>
        <div className="chief-coach-text">
          <div className="chief-coach-title">
            <PixelIcon name="local_police" size={16} /> {info.title}
          </div>
          <div className="chief-coach-desc">{info.desc}</div>
        </div>
        <div className="chief-coach-actions">
          {isLast ? (
            <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-green" onClick={onFinish}>
              <PixelIcon name="check_circle" size={15} /> เข้าใจแล้ว เริ่มลุย!
            </button>
          ) : (
            <>
              <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-amber" onClick={onNext}>
                ถัดไป <PixelIcon name="arrow_forward" size={15} />
              </button>
              <button type="button" className="coach-skip-link" onClick={onSkip}>
                ข้ามการสอน
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
