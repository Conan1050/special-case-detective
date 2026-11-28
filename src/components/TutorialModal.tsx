import React, { useState } from 'react';
import { playPixelSfx } from '../utils/audio';
import { InteractiveEnglishText } from './InteractiveEnglishText';
import { PixelAvatar } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface TutorialModalProps {
  soundEnabled: boolean;
  onClose: () => void;
}

const DEMO_OPTIONS = ['erases', 'erased', 'will erase', 'erasing'];

export const TutorialModal: React.FC<TutorialModalProps> = ({ soundEnabled, onClose }) => {
  const [stepIdx, setStepIdx] = useState(0);
  const [demoAnswer, setDemoAnswer] = useState<number | null>(null);
  const totalSteps = 4;
  const isLast = stepIdx === totalSteps - 1;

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
    <div className="tutorial-backdrop" role="dialog" aria-modal="true" aria-label="คดีฝึกหัดจากผู้กำกับ">
      <div className="pixel-panel tutorial-modal-card tutorial-wide-card">
        <div className="tutorial-top-row">
          <span className="tutorial-badge">
            <PixelIcon name="local_police" size={16} /> คดีเริ่มต้น #000: ปฐมนิเทศโดยผู้กำกับ ({stepIdx + 1}/{totalSteps})
          </span>
          <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-slate" onClick={handleSkip}>
            <PixelIcon name="skip_next" size={16} /> Skip (ข้ามสอนเล่น)
          </button>
        </div>

        {/* Chief Header Strip */}
        <div className="tutorial-chief-strip">
          <PixelAvatar avatarId="chief" size={80} />
          <div className="tutorial-chief-speech">
            <div className="tutorial-chief-name">ผู้กำกับกรมตำรวจ (Police Chief)</div>
            {stepIdx === 0 && (
              <p className="tutorial-body-left">
                &ldquo;ยินดีต้อนรับสู่หน่วยคดีพิเศษ! ในฐานะ <strong>นักสืบเอกชน</strong> คุณต้องรับงานจาก{' '}
                <strong>กระดานคดีประจำวัน</strong> เพื่อคลี่คลายคดีอาชญากรรมด้วยทักษะภาษาอังกฤษครับ&rdquo;
              </p>
            )}
            {stepIdx === 1 && (
              <p className="tutorial-body-left">
                &ldquo;ขั้นแรกเมื่อรับคดี เราต้องเข้า <strong>ห้องสอบสวน</strong> ซักถามผู้ต้องสงสัยเพื่อเก็บหลักฐาน
                และขอเบิกไฟล์จากตำรวจ (HQ) ก่อนครับ — ลองจิ้มคำศัพท์ด้านล่างดูสิ!&rdquo;
              </p>
            )}
            {stepIdx === 2 && (
              <p className="tutorial-body-left">
                &ldquo;เมื่อได้หลักฐานมาแล้ว ให้ไปที่ <strong>โต๊ะตรวจหลักฐาน</strong> เพื่อจับผิด Grammar, Word Form, Vocab
                หรือฟังเสียง (พร้อมซับทีละคำ) ลองทำโจทย์ฝึกหัดข้อนี้ดูครับ!&rdquo;
              </p>
            )}
            {stepIdx === 3 && (
              <p className="tutorial-body-left">
                &ldquo;เมื่อไขเบาะแสครบแล้ว ไปที่ <strong>หน้าสรุปสำนวน</strong> เพื่อเทียบคำอ้างและชี้ตัวคนร้าย
                เงินรางวัลและ EXP ที่ได้เอาไว้อัปเกรดสำนักงานและเลื่อนยศได้เลย!&rdquo;
              </p>
            )}
          </div>
        </div>

        {/* Interactive Step Content */}
        <div className="tutorial-step-box">
          {stepIdx === 0 && (
            <ul className="tutorial-bullet-list">
              <li>
                <strong>กระดานคดีประจำวัน:</strong> แต่ละวันมีคดีสุ่ม 3–4 คดี ความยาก ★1 ถึง ★5
              </li>
              <li>
                <strong>ระบบยศ &amp; สกิล 5 สาย:</strong> สะสม EXP เพื่อเลื่อนยศปลดล็อกคดียาก และเพิ่มเลเวลภาษาอังกฤษทั้ง 5 ด้าน
              </li>
              <li>
                <strong>แฟ้มคดีค้าง (Cold Cases):</strong> คดีจากวันก่อนที่ข้ามไว้เพราะยศยังไม่ถึง จะถูกเก็บให้ย้อนกลับมาทำได้ตลอด
              </li>
            </ul>
          )}

          {stepIdx === 1 && (
            <div className="tutorial-demo-box">
              <div className="tutorial-demo-label">
                <PixelIcon name="touch_app" size={15} /> ลองกดจิ้มคำศัพท์ภาษาอังกฤษด้านล่างเพื่อดูคำแปลทีละคำ:
              </div>
              <div className="tutorial-demo-quote">
                <InteractiveEnglishText text="I noticed a suspicious memo near the server room yesterday." />
              </div>
              <p className="tutorial-mini-note">
                * ในห้องสอบสวนจริง คุณสามารถกดปุ่ม <strong>แปลคำถาม</strong>, <strong>แปลไทย</strong> และ <strong>ฟังเสียง</strong>{' '}
                (มีซับขึ้นทีละคำ) ได้ทุกคำให้การครับ
              </p>
            </div>
          )}

          {stepIdx === 2 && (
            <div className="tutorial-demo-box">
              <div className="tutorial-demo-label">
                <PixelIcon name="biotech" size={15} /> ตัวอย่างหลักฐานฝึกหัด — สังเกตคำว่า &quot;yesterday&quot; แล้วเลือกคำตอบ:
              </div>
              <div className="tutorial-demo-quote">
                &quot;The suspect [ ________ ] the secret files yesterday.&quot;
              </div>
              <div className="tutorial-demo-options">
                {DEMO_OPTIONS.map((opt, idx) => (
                  <button
                    key={opt}
                    type="button"
                    className={`option-btn ${
                      demoAnswer === idx ? (idx === 1 ? 'opt-correct' : 'opt-wrong') : ''
                    }`}
                    onClick={() => {
                      playPixelSfx(idx === 1 ? 'correct' : 'wrong', soundEnabled);
                      setDemoAnswer(idx);
                    }}
                  >
                    <span className="opt-letter">{['A', 'B', 'C', 'D'][idx]}</span>
                    <span>{opt}</span>
                  </button>
                ))}
              </div>
              {demoAnswer === 1 && (
                <div className="feedback-banner feedback-correct" style={{ marginTop: 8 }}>
                  ถูกต้อง! มีคำว่า <strong>yesterday</strong> จึงใช้ Past Simple (<strong>erased</strong>) — เยี่ยมมากนักสืบ!
                </div>
              )}
              {demoAnswer !== null && demoAnswer !== 1 && (
                <div className="feedback-banner feedback-wrong" style={{ marginTop: 8 }}>
                  Guide: สังเกตคำบอกเวลา &quot;yesterday&quot; (เมื่อวานนี้) — ต้องใช้กริยาช่อง 2 (Past Simple) ครับ
                </div>
              )}
            </div>
          )}

          {stepIdx === 3 && (
            <ul className="tutorial-bullet-list">
              <li>
                <strong>หน้าสรุปสำนวน:</strong> รวมเบาะแสที่ไขได้ทั้งหมดมาเทียบกับคำอ้าง (Alibis) ของผู้ต้องสงสัยในหน้าเดียว
              </li>
              <li>
                <strong>ร้านแต่งสำนักงาน:</strong> ใช้เงิน ($) ซื้อเครื่องชงกาแฟ (กันพลาด), โคมไฟ (+10% EXP), แมวนักสืบ (ตัดตัวเลือกผิด) และอื่นๆ
              </li>
              <li>
                <strong>สมุดคำศัพท์:</strong> คำศัพท์สำคัญจากทุกคดีที่ปิดสำเร็จจะถูกบันทึกไว้อ่านทบทวนอัตโนมัติ
              </li>
            </ul>
          )}
        </div>

        <div className="tutorial-dots">
          {[0, 1, 2, 3].map((idx) => (
            <span
              key={idx}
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
            {isLast ? 'รับตราและเริ่มสืบคดี!' : 'ถัดไป →'}
          </button>
        </div>
      </div>
    </div>
  );
};
