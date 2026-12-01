import React, { useEffect, useRef, useState } from 'react';
import { playCapybaraWhine, playNongTuiBurpSfx, playPixelSfx } from '../utils/audio';
import { PixelCharacterSprite } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface NongTuiBurpCutsceneProps {
  soundEnabled: boolean;
  onFinish: () => void;
}

export const NongTuiBurpCutscene: React.FC<NongTuiBurpCutsceneProps> = ({
  soundEnabled,
  onFinish,
}) => {
  const [phase, setPhase] = useState<1 | 2>(1);
  const [replayNonce, setReplayNonce] = useState(0);
  const burpAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setPhase(1);
    playCapybaraWhine(soundEnabled);
    const tBurp = window.setTimeout(() => {
      setPhase(2);
      burpAudioRef.current = playNongTuiBurpSfx(soundEnabled);
    }, 1100);
    return () => {
      window.clearTimeout(tBurp);
      if (burpAudioRef.current) {
        burpAudioRef.current.pause();
        burpAudioRef.current.currentTime = 0;
      }
    };
  }, [soundEnabled, replayNonce]);

  return (
    <div className="cutscene-shell">
      <div className="pixel-panel cutscene-card" style={{ borderColor: '#84cc16' }}>
        <div className="cutscene-topbar">
          <span
            className="cat-badge"
            style={{ backgroundColor: '#3f2e18', color: '#bef264', borderColor: '#84cc16' }}
          >
            SPECIAL SCENE • น้องตุ้ยเรอใส่หน้า!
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

        <div className="cutscene-stage" style={phase === 2 ? { animation: 'stageShake 0.3s ease-out' } : undefined}>
          <svg
            viewBox="0 0 64 26"
            className="cutscene-svg"
            shapeRendering="crispEdges"
            role="img"
            aria-label="Nong Tui capybara burp cutscene"
          >
            <rect width="64" height="20" fill="#1e1b2e" />
            <rect y="20" width="64" height="6" fill="#334155" />
            <polygon points="36,0 56,0 60,22 32,22" fill="#bef264" opacity="0.1" />
            {/* Capybara Cushion */}
            <rect x="37" y="18" width="16" height="3" fill="#92400e" />
            <rect x="38" y="17" width="14" height="1" fill="#fde68a" />

            {/* Nong Tui sitting deadpan, puffing chest slightly on burp */}
            <g transform="translate(39, 8) scale(0.85)">
              <g style={{ animation: phase === 2 ? 'spitLunge 0.5s ease-out' : 'silhouetteBob 0.9s infinite' }}>
                <PixelCharacterSprite avatarId="nongtui" />
              </g>
            </g>

            {/* Detective leaning in to check tummy, recoiling back on burp */}
            <g transform={`translate(${phase === 2 ? 12 : 18}, 8) scale(0.8)`}>
              <PixelCharacterSprite avatarId="detective" shocked={phase === 2} />
            </g>

            {phase === 1 ? (
              /* Magnifying / poking tummy */
              <g>
                <rect x="29" y="13" width="5" height="2" fill="#f3c6a5" />
                <rect x="35" y="12" width="1" height="1" fill="#fef08a" style={{ animation: 'ledBlink 0.5s infinite' }} />
              </g>
            ) : (
              /* Greenish-yellow pixel burp cloud floating from Nong Tui to Detective */
              <g style={{ animation: 'stinkWave 1.2s ease-out infinite' }}>
                <rect x="34" y="11" width="4" height="3" fill="#a3e635" opacity="0.85" />
                <rect x="30" y="9" width="4" height="3" fill="#84cc16" opacity="0.75" />
                <rect x="26" y="10" width="3" height="2" fill="#bef264" opacity="0.65" />
                <rect x="28" y="7" width="2" height="2" fill="#d9f99d" opacity="0.6" />
              </g>
            )}
          </svg>

          <div className="cutscene-timestamp">
            {phase === 1 ? 'พุงป่องๆ...' : 'BURP!!'}
          </div>
          {phase === 2 && (
            <div
              className="arrest-pixel-badge arrest-badge-caught"
              style={{ background: '#d9f99d', color: '#365314', borderColor: '#84cc16' }}
            >
              BURP!!
            </div>
          )}
        </div>

        <div className="cutscene-caption-box">
          <div className="cutscene-caption-line">
            <PixelIcon name="pets" size={18} />{' '}
            {phase === 1
              ? 'นักสืบลองจิ้มพุงน้องตุ้ยเบาๆ... "เดี๋ยวนะ พุงป่องขนาดนี้ แอบกลืนแฟลชไดร์ฟลงไปหรือเปล่า?!"'
              : 'เอิ๊กกก!! น้องตุ้ยเรอกลิ่นอาหารเม็ดใส่หน้านักสืบเต็มๆ แล้วหันหลังเดินอุ้ยอ้ายกลับไปนอนบนเบาะเฉย!'}
          </div>
          <div className="cutscene-footer">
            <span className="cutscene-case-name">
              ปากคำเสริม • น้องตุ้ย (Nong Tui)
            </span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {phase === 2 && (
                <button
                  type="button"
                  className="pixel-btn pixel-btn-slate"
                  onClick={() => {
                    playPixelSfx('click', soundEnabled);
                    setReplayNonce((n) => n + 1);
                  }}
                >
                  เล่นซ้ำ ↻
                </button>
              )}
              <button
                type="button"
                className={`pixel-btn ${phase === 2 ? 'pixel-btn-amber tutorial-spotlight' : 'pixel-btn-slate'}`}
                onClick={() => {
                  playPixelSfx('click', soundEnabled);
                  onFinish();
                }}
              >
                โบกมือไล่กลิ่นแล้วลุยต่อ →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
