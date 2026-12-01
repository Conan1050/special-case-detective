import React, { useEffect, useState } from 'react';
import { playCapybaraWhine, playPixelSfx } from '../utils/audio';
import { PixelCharacterSprite } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface NongTuiJoinCutsceneProps {
  soundEnabled: boolean;
  onFinish: () => void;
}

export const NongTuiJoinCutscene: React.FC<NongTuiJoinCutsceneProps> = ({
  soundEnabled,
  onFinish,
}) => {
  const [phase, setPhase] = useState<1 | 2 | 3>(1);

  useEffect(() => {
    setPhase(1);
    playPixelSfx('click', soundEnabled);
    const t1 = window.setTimeout(() => {
      setPhase(2);
      playCapybaraWhine(soundEnabled);
    }, 3200);
    const t2 = window.setTimeout(() => {
      setPhase(3);
      playPixelSfx('case_win', soundEnabled);
    }, 6800);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [soundEnabled]);

  return (
    <div className="cutscene-shell">
      <div className="pixel-panel cutscene-card" style={{ borderColor: '#facc15' }}>
        <div className="cutscene-topbar">
          <span
            className="cat-badge"
            style={{ backgroundColor: '#3f2e18', color: '#fde68a', borderColor: '#facc15' }}
          >
            EPILOGUE • สมาชิกใหม่ประจำ สน.!
          </span>
          <button
            type="button"
            className="pixel-btn pixel-btn-sm pixel-btn-slate"
            onClick={() => {
              playPixelSfx('click', soundEnabled);
              onFinish();
            }}
          >
            <PixelIcon name="skip_next" size={16} /> ข้ามฉาก
          </button>
        </div>

        <div className="cutscene-stage">
          <svg
            viewBox="0 0 64 26"
            className="cutscene-svg"
            shapeRendering="crispEdges"
            role="img"
            aria-label="Nong Tui sleeping in car trunk and appointed precinct mascot"
          >
            {phase < 3 ? (
              <>
                {/* Night Parking Lot & Detective's Car */}
                <rect width="64" height="20" fill="#0f172a" />
                <rect y="20" width="64" height="6" fill="#1e293b" />
                <rect x="8" y="3" width="1" height="1" fill="#fef08a" />
                <rect x="52" y="4" width="1" height="1" fill="#fef08a" />

                {/* Car Body & Tail Light */}
                <rect x="24" y="11" width="28" height="9" fill="#b45309" />
                <rect x="30" y="7" width="14" height="4" fill="#d97706" />
                <rect x="32" y="8" width="9" height="3" fill="#bae6fd" />
                <rect x="24" y="14" width="1" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.7s infinite' }} />
                {/* Open Trunk Bay on Left */}
                {phase === 2 && (
                  <>
                    <rect x="24" y="11" width="9" height="6" fill="#090d16" />
                    <rect x="23" y="8" width="6" height="2" fill="#92400e" />
                  </>
                )}
                {/* Wheels */}
                <rect x="28" y="19" width="4" height="3" fill="#090d16" />
                <rect x="44" y="19" width="4" height="3" fill="#090d16" />

                {/* Detective walking toward trunk in Phase 1, shocked in Phase 2 */}
                <g transform="translate(8, 8) scale(0.75)">
                  <g style={{ animation: phase === 1 ? 'walkRightShort 2.6s linear forwards' : undefined }}>
                    <g style={{ animation: phase === 1 ? 'silhouetteBob 0.6s infinite' : undefined }}>
                      <PixelCharacterSprite avatarId="detective" shocked={phase === 2} />
                    </g>
                  </g>
                </g>

                {phase === 2 && (
                  <>
                    {/* Nong Tui tucked inside the open car trunk! */}
                    <g transform="translate(24, 10) scale(0.55)">
                      <PixelCharacterSprite avatarId="nongtui" />
                    </g>
                    <g style={{ animation: 'stinkWave 1.5s infinite' }}>
                      <rect x="27" y="6" width="2" height="1" fill="#fef08a" />
                      <rect x="29" y="5" width="2" height="1" fill="#fef08a" />
                    </g>
                  </>
                )}
              </>
            ) : (
              <>
                {/* Phase 3: Grand Police Station Appointment Ceremony + Confetti! */}
                <rect width="64" height="20" fill="#2d1e18" />
                <rect y="20" width="64" height="6" fill="#432818" />
                {/* Red Ceremony Carpet & Police Banner */}
                <rect x="10" y="20" width="44" height="6" fill="#7f1d1d" />
                <rect x="18" y="2" width="28" height="5" fill="#1e3a8a" stroke="#facc15" strokeWidth="0.6" />
                <rect x="22" y="4" width="20" height="1" fill="#fef08a" />
                <rect x="10" y="3" width="1" height="1" fill="#facc15" style={{ animation: 'confettiFall 1.7s infinite' }} />
                <rect x="24" y="1" width="1" height="1" fill="#38bdf8" style={{ animation: 'confettiFall 2s 0.3s infinite' }} />
                <rect x="39" y="2" width="1" height="1" fill="#f472b6" style={{ animation: 'confettiFall 1.8s 0.5s infinite' }} />
                <rect x="53" y="3" width="1" height="1" fill="#4ade80" style={{ animation: 'confettiFall 2.1s 0.2s infinite' }} />
                <g transform="translate(8, 8) scale(0.75)">
                  <g style={{ animation: 'silhouetteBob 0.9s infinite' }}>
                    <PixelCharacterSprite avatarId="detective" />
                  </g>
                </g>
                <g transform="translate(22, 8) scale(0.75)">
                  <g style={{ animation: 'silhouetteBob 1s 0.2s infinite' }}>
                    <PixelCharacterSprite avatarId="chief" />
                  </g>
                </g>
                {/* Nong Tui wearing Police Cap snugly between ears (head top at y=4) */}
                <g transform="translate(40, 8) scale(0.8)">
                  <g style={{ animation: 'silhouetteBob 0.8s infinite' }}>
                    <PixelCharacterSprite avatarId="nongtui" />
                    <rect x="5" y="2" width="6" height="2" fill="#1e3a8a" />
                    <rect x="4" y="4" width="8" height="1" fill="#1d4ed8" />
                    <rect x="7" y="2" width="2" height="1" fill="#facc15" />
                  </g>
                </g>
              </>
            )}
          </svg>

          <div className="cutscene-timestamp">
            {phase === 1
              ? 'กำลังกลับบ้าน...'
              : phase === 2
              ? 'Zzz... น้องตุ้ยแอบมานอนท้ายรถ!'
              : 'NEW PARTNER • น้องตุ้ยประจำ สน.!'}
          </div>
          {phase === 3 && (
            <div className="arrest-pixel-badge arrest-badge-arrested" style={{ background: '#1e3a8a', color: '#fef08a', borderColor: '#facc15' }}>
              K-9 CAPYBARA!
            </div>
          )}
        </div>

        <div className="cutscene-caption-box">
          <div className="cutscene-caption-line">
            <PixelIcon name="pets" size={18} />{' '}
            {phase === 1
              ? 'ปิดคดีเสร็จแล้ว นักสืบเดินมาเปิดท้ายรถเพื่อเก็บของเตรียมกลับบ้าน...'
              : phase === 2
              ? 'อ้าวเฮ้ย!! น้องตุ้ยแอบมานอนหลับปุ๋ยอยู่ท้ายรถเราตั้งแต่เมื่อไหร่เนี่ย?!'
              : 'ผู้กำกับเลยแต่งตั้งให้ "น้องตุ้ย" เป็นคาปิบาร่าประจำ สน.! (บัฟพิเศษ: ตอบผิดครบ 3 ครั้งเมื่อไหร่ น้องตุ้ยจะช่วยคาบคำใบ้เพิ่มให้ทันที!)'}
          </div>
          <div className="cutscene-footer">
            <span className="cutscene-case-name">
              ฉากที่ {phase}/3 • ปลดล็อกบัฟถาวร: 3-Strikes Capybara Hint!
            </span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {phase < 3 && (
                <button
                  type="button"
                  className="pixel-btn pixel-btn-amber"
                  onClick={() => {
                    playPixelSfx('click', soundEnabled);
                    setPhase((p) => (p === 1 ? 2 : 3));
                  }}
                >
                  ฉากถัดไป →
                </button>
              )}
              <button
                type="button"
                className={`pixel-btn ${phase === 3 ? 'pixel-btn-green tutorial-spotlight' : 'pixel-btn-primary'}`}
                onClick={() => {
                  playPixelSfx('click', soundEnabled);
                  onFinish();
                }}
              >
                <PixelIcon name="celebration" size={16} /> พาน้องตุ้ยเข้า สน. &amp; รับรางวัล! →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
