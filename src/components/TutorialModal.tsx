import React, { useState } from 'react';
import { playPixelSfx } from '../utils/audio';
import { PixelIcon } from './PixelIcon';

interface TutorialModalProps {
  soundEnabled: boolean;
  onClose: () => void;
}

const TUTORIAL_STEPS = [
  {
    icon: 'dashboard_customize',
    title: '1. กระดานคดี & แฟ้มคดีค้าง',
    body: 'เลือกรับคดีจากกระดานประจำวันตามระดับดาว (★) สะสม EXP เพื่อเลื่อนยศและปลดล็อกคดีระดับสูง ส่วนคดีที่ข้ามไปหรือยศยังไม่ถึงจะถูกเก็บไว้ใน "แฟ้มคดีค้าง" ให้ย้อนทำทีหลังได้ตลอด',
  },
  {
    icon: 'record_voice_over',
    title: '2. ห้องสอบสวน & จิ้มคำศัพท์แปลทีละคำ',
    body: 'คลิกผู้ต้องสงสัยเพื่อซักถามเก็บหลักฐาน และกดเบิกไฟล์จากตำรวจ (HQ) ที่สำคัญ: สามารถกดจิ้มที่ "คำศัพท์ภาษาอังกฤษคำไหนก็ได้" เพื่อดูคำแปลภาษาไทยและฟังเสียงอ่านทีละคำได้ทันที!',
  },
  {
    icon: 'gavel',
    title: '3. ตรวจหลักฐาน & ชี้ตัวคนร้าย',
    body: 'นำหลักฐานที่เก็บมาตรวจจับผิด Grammar, Part of Speech, Vocab หรือฟังเสียง US/UK/AU เพื่อปลดล็อกเบาะแส จากนั้นไปหน้าสรุปสำนวนเพื่อเทียบคำอ้างและชี้ตัวคนร้ายตัวจริง!',
  },
];

export const TutorialModal: React.FC<TutorialModalProps> = ({ soundEnabled, onClose }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const current = TUTORIAL_STEPS[stepIdx];
  const isLast = stepIdx === TUTORIAL_STEPS.length - 1;

  const handleSkip = () => {
    playPixelSfx('click', soundEnabled);
    onClose();
  };

  const handleNext = () => {
    playPixelSfx('click', soundEnabled);
    if (isLast) {
      onClose();
    } else {
      setStepIdx((prev) => prev + 1);
    }
  };

  return (
    <div className="tutorial-backdrop" role="dialog" aria-modal="true" aria-label="วิธีเล่นเกม">
      <div className="pixel-panel tutorial-modal-card">
        <div className="tutorial-top-row">
          <span className="tutorial-badge">
            <PixelIcon name="school" size={16} /> คู่มือสืบสวน ({stepIdx + 1}/{TUTORIAL_STEPS.length})
          </span>
          <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-slate" onClick={handleSkip}>
            <PixelIcon name="skip_next" size={16} /> Skip (ข้าม)
          </button>
        </div>

        <div className="tutorial-content">
          <div className="tutorial-icon-box">
            <PixelIcon name={current.icon} size={36} />
          </div>
          <h3 className="tutorial-title">{current.title}</h3>
          <p className="tutorial-body">{current.body}</p>
        </div>

        <div className="tutorial-dots">
          {TUTORIAL_STEPS.map((s, idx) => (
            <span
              key={s.title}
              className={`tutorial-dot ${idx === stepIdx ? 'tutorial-dot-active' : ''}`}
            />
          ))}
        </div>

        <div className="tutorial-footer">
          {stepIdx > 0 ? (
            <button
              type="button"
              className="pixel-btn pixel-btn-sm pixel-btn-slate"
              onClick={() => {
                playPixelSfx('click', soundEnabled);
                setStepIdx((prev) => prev - 1);
              }}
            >
              ← ย้อนกลับ
            </button>
          ) : (
            <span />
          )}

          <button type="button" className="pixel-btn pixel-btn-amber" onClick={handleNext}>
            {isLast ? 'เริ่มสืบคดีเลย!' : 'ถัดไป →'}
          </button>
        </div>
      </div>
    </div>
  );
};
