import React, { useEffect, useState } from 'react';
import { playPixelSfx } from '../utils/audio';
import { PixelCharacterSprite } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface ChapterBridgeCutsceneProps {
  fromChapter: 1 | 2;
  soundEnabled: boolean;
  onFinish: () => void;
}

export const ChapterBridgeCutscene: React.FC<ChapterBridgeCutsceneProps> = ({
  fromChapter,
  soundEnabled,
  onFinish,
}) => {
  const [phase, setPhase] = useState<1 | 2>(1);

  useEffect(() => {
    setPhase(1);
    playPixelSfx('new_day', soundEnabled);
    const t = window.setTimeout(() => {
      setPhase(2);
      playPixelSfx('click', soundEnabled);
    }, 2800);
    return () => window.clearTimeout(t);
  }, [fromChapter, soundEnabled]);

  const isCh1 = fromChapter === 1;

  return (
    <div className="cutscene-shell">
      <div className="pixel-panel cutscene-card" style={{ borderColor: '#f59e0b' }}>
        <div className="cutscene-topbar">
          <span
            className="cat-badge"
            style={{ backgroundColor: '#713f12', color: '#fef08a', borderColor: '#f59e0b' }}
          >
            {isCh1 ? 'CHAPTER 1 COMPLETE • สรุปเบาะแสยามดึก' : 'CHAPTER 2 COMPLETE • เผชิญหน้าวันตัดสิน!'}
          </span>
          <button
            type="button"
            className="pixel-btn pixel-btn-sm pixel-btn-slate"
            onClick={() => {
              playPixelSfx('click', soundEnabled);
              onFinish();
            }}
          >
            <PixelIcon name="skip_next" size={16} /> ข้ามเข้าบทถัดไป
          </button>
        </div>

        <div className="cutscene-stage">
          <svg
            viewBox="0 0 64 26"
            className="cutscene-svg"
            shapeRendering="crispEdges"
            role="img"
            aria-label="Chapter transition mini cutscene"
          >
            {isCh1 ? (
              <>
                {/* Ch.1 -> Ch.2: Late Night Corkboard Debrief */}
                <rect width="64" height="20" fill="#2d1e18" />
                <rect y="20" width="64" height="6" fill="#432818" />
                {/* Red-string Corkboard */}
                <rect x="20" y="2" width="24" height="12" fill="#5c3a21" />
                <rect x="21" y="3" width="22" height="10" fill="#b47b44" />
                <rect x="23" y="4" width="4" height="4" fill="#fef3c7" />
                <rect x="30" y="4" width="4" height="4" fill="#e0f2fe" />
                <rect x="37" y="4" width="4" height="4" fill="#dcfce7" />
                <line
                  x1="25"
                  y1="6"
                  x2="39"
                  y2="6"
                  stroke="#ef4444"
                  strokeWidth="0.9"
                  strokeDasharray="24"
                  style={{ animation: 'redThreadDraw 1.6s ease-out forwards' }}
                />
                {/* Coffee Cup with rising steam */}
                <rect x="29" y="17" width="6" height="3" fill="#78350f" />
                <rect x="31" y="15" width="2" height="2" fill="#f8fafc" />
                <rect x="31" y="13" width="1" height="1" fill="#cbd5e1" style={{ animation: 'stinkWave 1.4s infinite' }} />
                {phase === 2 && (
                  <>
                    <rect x="28" y="8" width="8" height="4" fill="#ef4444" style={{ animation: 'ledBlink 0.5s infinite' }} />
                    <rect x="31" y="9" width="2" height="2" fill="#fef08a" />
                  </>
                )}
                <g transform="translate(6, 9) scale(0.72)">
                  <g style={{ animation: phase === 2 ? 'silhouetteBob 0.7s infinite' : 'silhouetteBob 1.4s infinite' }}>
                    <PixelCharacterSprite avatarId="detective" />
                  </g>
                </g>
                <g transform="translate(47, 9) scale(0.72)">
                  <g style={{ animation: phase === 1 ? 'silhouetteBob 0.8s infinite' : 'silhouetteBob 1.4s infinite' }}>
                    <PixelCharacterSprite avatarId="chief" />
                  </g>
                </g>
              </>
            ) : (
              <>
                {/* Ch.2 -> Ch.3: All 6 Suspects + Chief Summoned to Conference Room! */}
                <rect width="64" height="20" fill="#0f172a" />
                <rect y="20" width="64" height="6" fill="#1e293b" />
                <g style={{ animation: 'spotlightSweep 3.2s infinite ease-in-out' }}>
                  <polygon
                    points="20,0 44,0 52,20 12,20"
                    fill="#fef08a"
                    opacity={phase === 2 ? '0.18' : '0.1'}
                  />
                </g>
                {phase === 2 && (
                  <g style={{ animation: 'ledBlink 0.5s infinite' }}>
                    <rect x="31" y="2" width="2" height="4" fill="#ef4444" />
                    <rect x="31" y="7" width="2" height="1" fill="#facc15" />
                  </g>
                )}
                <g transform="translate(1, 11) scale(0.52)">
                  <g style={{ animation: 'silhouetteBob 1.2s infinite' }}><PixelCharacterSprite avatarId="shiroko" /></g>
                </g>
                <g transform="translate(9, 11) scale(0.52)">
                  <g style={{ animation: 'silhouetteBob 1.3s 0.2s infinite' }}><PixelCharacterSprite avatarId="rita" /></g>
                </g>
                <g transform="translate(17, 11) scale(0.52)">
                  <g style={{ animation: 'silhouetteBob 1.1s 0.4s infinite' }}><PixelCharacterSprite avatarId="conan" /></g>
                </g>
                <g transform="translate(25, 11) scale(0.52)">
                  <g style={{ animation: 'silhouetteBob 1.25s 0.1s infinite' }}><PixelCharacterSprite avatarId="ton" /></g>
                </g>
                <g transform="translate(33, 11) scale(0.52)">
                  <g style={{ animation: 'silhouetteBob 1.35s 0.3s infinite' }}><PixelCharacterSprite avatarId="frame" /></g>
                </g>
                <g transform="translate(42, 11) scale(0.56)">
                  <g style={{ animation: phase === 2 ? 'silhouetteBob 0.75s infinite' : 'silhouetteBob 1.2s infinite' }}>
                    <PixelCharacterSprite avatarId="nongtui" />
                  </g>
                </g>
                <g transform="translate(52, 10) scale(0.54)">
                  <g style={{ animation: 'silhouetteBob 1s infinite' }}><PixelCharacterSprite avatarId="chief" /></g>
                </g>
                {/* Conference table edge */}
                <rect x="4" y="19" width="56" height="2" fill="#78350f" />
                {phase === 2 && <rect x="50" y="18" width="4" height="1" fill="#facc15" />}
              </>
            )}
          </svg>

          <div className="cutscene-timestamp">
            {isCh1 ? 'DAY 1 DEBRIEF' : 'FINAL DAY • SHOWDOWN!'}
          </div>
        </div>

        <div className="cutscene-caption-box">
          <div className="cutscene-caption-line">
            <PixelIcon name="local_police" size={18} />{' '}
            {isCh1
              ? phase === 1
                ? 'ผู้กำกับ: "แปลกมาก... จากคำให้การของริต้า ชิโระโกะ และเฟรม ไม่มีใครเดินออกจากห้อง VIP เลย!"'
                : 'นักสืบ: "พรุ่งนี้ (Chapter 2) เราจะไปตรวจมุมเซิร์ฟเวอร์ของโคนัน ทนายต้น และคอกน้องตุ้ยต่อ!"'
              : phase === 1
              ? 'ผู้กำกับเคาะโต๊ะเรียกทั้ง 6 คนมารวมตัวในห้องประชุมใหญ่! หลักฐานชี้ชัดว่าแฟลชไดร์ฟยังอยู่ในห้องนี้!'
              : 'ถึงเวลาเรียงไทม์ไลน์สุดท้ายใน Chapter 3 แล้วชี้ตัวคนร้ายตัวจริงให้ได้!'}
          </div>
          <div className="cutscene-footer">
            <span className="cutscene-case-name">
              ฉากที่ {phase}/2 • กำลังเข้าสู่ Chapter {fromChapter + 1}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              {phase === 1 && (
                <button
                  type="button"
                  className="pixel-btn pixel-btn-amber"
                  onClick={() => {
                    playPixelSfx('click', soundEnabled);
                    setPhase(2);
                  }}
                >
                  ถัดไป →
                </button>
              )}
              <button
                type="button"
                className={`pixel-btn ${phase === 2 ? 'pixel-btn-green tutorial-spotlight' : 'pixel-btn-primary'}`}
                onClick={() => {
                  playPixelSfx('click', soundEnabled);
                  onFinish();
                }}
              >
                ลุย Chapter {fromChapter + 1} เลย! →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
