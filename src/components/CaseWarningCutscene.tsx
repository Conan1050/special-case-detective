import React, { useEffect, useState } from 'react';
import type { DetectiveCase } from '../types/game';
import { playCapybaraWhine, playPixelSfx } from '../utils/audio';
import { PixelCharacterSprite } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface CaseWarningCutsceneProps {
  caseItem: DetectiveCase;
  soundEnabled: boolean;
  hasNongTuiMascot?: boolean;
  onContinue: () => void;
}

export const CaseWarningCutscene: React.FC<CaseWarningCutsceneProps> = ({
  caseItem,
  soundEnabled,
  hasNongTuiMascot = false,
  onContinue,
}) => {
  const [phase, setPhase] = useState<1 | 2>(1);

  useEffect(() => {
    setPhase(1);
    playPixelSfx('wrong', soundEnabled);
    const t = window.setTimeout(() => {
      setPhase(2);
      if (hasNongTuiMascot) {
        playCapybaraWhine(soundEnabled);
      } else {
        playPixelSfx('click', soundEnabled);
      }
    }, 1200);
    return () => window.clearTimeout(t);
  }, [hasNongTuiMascot, soundEnabled]);

  return (
    <div className="cutscene-shell">
      <div className="pixel-panel cutscene-card" style={{ borderColor: '#ef4444' }}>
        <div className="cutscene-topbar">
          <span
            className="cat-badge"
            style={{ backgroundColor: '#7f1d1d', color: '#fecaca', borderColor: '#ef4444' }}
          >
            ALERT • พลาดครบ 3 ครั้งในคดี #{caseItem.caseNumber}
          </span>
          <button
            type="button"
            className="pixel-btn pixel-btn-sm pixel-btn-slate"
            onClick={() => {
              playPixelSfx('click', soundEnabled);
              onContinue();
            }}
          >
            <PixelIcon name="skip_next" size={16} /> ข้ามกลับไปสืบต่อ
          </button>
        </div>

        <div className="cutscene-stage">
          <svg
            viewBox="0 0 64 26"
            className="cutscene-svg"
            shapeRendering="crispEdges"
            role="img"
            aria-label="Three mistakes warning cutscene"
          >
            {/* HQ Office Red Alert Background */}
            <rect width="64" height="20" fill="#1e1b2e" />
            <rect y="20" width="64" height="6" fill="#334155" />
            {/* Flashing Red Siren */}
            <rect x="29" y="1" width="6" height="3" fill="#ef4444" style={{ animation: 'ledBlink 0.45s infinite' }} />
            <rect x="20" y="4" width="24" height="10" fill="#ef4444" opacity="0.1" style={{ animation: 'ledBlink 0.45s infinite' }} />

            {/* Chief slamming desk */}
            <g transform="translate(11, 8) scale(0.75)">
              <g style={{ animation: phase === 1 ? 'silhouetteBob 0.35s infinite' : undefined }}>
                <PixelCharacterSprite avatarId="chief" shocked />
              </g>
            </g>

            {/* Desk */}
            <rect x="7" y="17" width="20" height="3" fill="#78350f" />
            <rect x="14" y="15" width="6" height="2" fill="#f8fafc" />

            {/* Detective sweating */}
            <g transform="translate(38, 8) scale(0.75)">
              <PixelCharacterSprite avatarId="detective" shocked />
            </g>
            <rect x="47" y="9" width="1" height="2" fill="#38bdf8" />
            <rect x="48" y="11" width="1" height="1" fill="#38bdf8" />

            {/* Nong Tui Precinct Mascot helping out! */}
            {hasNongTuiMascot && (
              <g transform="translate(50, 11) scale(0.62)">
                <g style={{ animation: 'silhouetteBob 0.7s infinite' }}>
                  <PixelCharacterSprite avatarId="nongtui" />
                  <rect x="4" y="1" width="8" height="2" fill="#1e3a8a" />
                  <rect x="7" y="1" width="2" height="1" fill="#facc15" />
                </g>
              </g>
            )}
          </svg>

          <div className="cutscene-timestamp" style={{ borderColor: '#ef4444', color: '#fecaca' }}>
            3 MISTAKES WARNING!
          </div>
          <div className="arrest-pixel-badge arrest-badge-caught" style={{ background: '#7f1d1d', color: '#fef08a', borderColor: '#ef4444' }}>
            3 STRIKES!
          </div>
        </div>

        <div className="cutscene-caption-box">
          <div className="cutscene-caption-line" style={{ color: '#fecaca' }}>
            <PixelIcon name="warning" size={18} />{' '}
            {phase === 1
              ? 'ผู้กำกับตบโต๊ะเตือน! คุณตอบผิดครบ 3 ครั้งในคดีนี้แล้ว ผู้ต้องสงสัยเริ่มไหวตัวทัน!'
              : hasNongTuiMascot
              ? 'งือออ~ น้องตุ้ยประจำ สน. รีบวิ่งมาคาบคำใบ้ช่วย! (ตัดช้อยส์ผิดออกให้ 1 ข้อทันที!)'
              : 'คำแนะนำจากผู้กำกับ: ลองจิ้มคำศัพท์เพื่อแปลไทย หรือเปิดโน้ตไวยากรณ์ Post-it ด้านบนก่อนเลือกคำตอบนะ!'}
          </div>
          <div className="cutscene-footer">
            <span className="cutscene-case-name">
              อย่าเพิ่งยอมแพ้! ตั้งสติแล้วตรวจหลักฐานใหม่อีกครั้ง
            </span>
            <button
              type="button"
              className="pixel-btn pixel-btn-amber"
              onClick={() => {
                playPixelSfx('click', soundEnabled);
                onContinue();
              }}
            >
              <PixelIcon name="search" size={16} /> กลับไปลุยคดีต่อ →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
