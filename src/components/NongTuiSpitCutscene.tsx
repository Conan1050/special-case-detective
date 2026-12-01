import React, { useEffect, useRef, useState } from 'react';
import { playCapybaraWhine, playNongTuiSpitSfx, playPixelSfx } from '../utils/audio';
import { PixelCharacterSprite } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface NongTuiSpitCutsceneProps {
  soundEnabled: boolean;
  onFinish: () => void;
}

export const NongTuiSpitCutscene: React.FC<NongTuiSpitCutsceneProps> = ({
  soundEnabled,
  onFinish,
}) => {
  const [phase, setPhase] = useState<1 | 2>(1);
  const [hit, setHit] = useState(false);
  const [replayNonce, setReplayNonce] = useState(0);
  const spitAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    setPhase(1);
    setHit(false);
    playCapybaraWhine(soundEnabled);
    const tLaunch = window.setTimeout(() => {
      setPhase(2);
      spitAudioRef.current = playNongTuiSpitSfx(soundEnabled);
    }, 1250);
    const tHit = window.setTimeout(() => {
      setHit(true);
    }, 2550);
    return () => {
      window.clearTimeout(tLaunch);
      window.clearTimeout(tHit);
      if (spitAudioRef.current) {
        spitAudioRef.current.pause();
        spitAudioRef.current.currentTime = 0;
      }
    };
  }, [soundEnabled, replayNonce]);

  return (
    <div className="cutscene-shell">
      <div className="pixel-panel cutscene-card" style={{ borderColor: '#38bdf8' }}>
        <div className="cutscene-topbar">
          <span
            className="cat-badge"
            style={{ backgroundColor: '#3f2e18', color: '#fde68a', borderColor: '#f59e0b' }}
          >
            SPECIAL SCENE • น้องตุ้ยพ่นน้ำลาย!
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

        <div className="cutscene-stage" style={hit ? { animation: 'stageShake 0.3s ease-out' } : undefined}>
          <svg
            viewBox="0 0 64 26"
            className="cutscene-svg"
            shapeRendering="crispEdges"
            role="img"
            aria-label="Nong Tui capybara spitting cutscene"
          >
            <rect width="64" height="20" fill="#1e1b2e" />
            <rect y="20" width="64" height="6" fill="#334155" />
            {/* Dramatic Spotlight on Nong Tui */}
            <polygon points="36,0 56,0 60,22 32,22" fill="#fef08a" opacity="0.12" />
            {/* Studio Plants & Velvet Barrier */}
            <rect x="5" y="14" width="4" height="6" fill="#b45309" />
            <rect x="4" y="11" width="6" height="3" fill="#22c55e" />
            <rect x="55" y="14" width="4" height="6" fill="#b45309" />
            <rect x="54" y="11" width="6" height="3" fill="#16a34a" />

            {/* Nong Tui sitting deadpan on the right (inner g for lunge/bobbing so translate doesn't reset!) */}
            <g transform="translate(40, 8) scale(0.85)">
              <g style={{ animation: phase === 2 && !hit ? 'spitLunge 0.45s ease-out' : 'silhouetteBob 0.8s infinite' }}>
                <PixelCharacterSprite avatarId="nongtui" />
              </g>
            </g>

            {/* Detective leaning in on the left, recoils back when spit lands */}
            <g transform={`translate(${hit ? 13 : 18}, 8) scale(0.8)`}>
              <PixelCharacterSprite avatarId="detective" shocked={hit} />
            </g>

            {phase === 1 ? (
              /* Magnifying glass inspecting Nong Tui */
              <g>
                <rect x="29" y="12" width="4" height="4" fill="#bae6fd" opacity="0.7" />
                <rect x="29" y="12" width="4" height="1" fill="#94a3b8" />
                <rect x="29" y="15" width="4" height="1" fill="#94a3b8" />
              </g>
            ) : (
              /* Phase 2: SLOW-FLYING SPIT GLOB arcing from Nong Tui to Detective's face! */
              <g>
                {!hit ? (
                  <g style={{ animation: 'spitFly 1.3s ease-out forwards' }}>
                    <rect x="0" y="0" width="4" height="2" fill="#38bdf8" />
                    <rect x="1" y="-1" width="2" height="2" fill="#bae6fd" />
                  </g>
                ) : (
                  /* Splash droplets dripping down Detective's face on impact */
                  <g style={{ animation: 'dropletDrip 1.4s ease-in infinite' }}>
                    <rect x="20" y="11" width="2" height="2" fill="#38bdf8" />
                    <rect x="22" y="13" width="2" height="2" fill="#bae6fd" />
                    <rect x="19" y="14" width="2" height="2" fill="#7dd3fc" />
                  </g>
                )}
                {/* Dropped slobbery foil wrapper */}
                <rect x="33" y="20" width="5" height="2" fill="#cbd5e1" />
                <rect x="34" y="20" width="2" height="1" fill="#38bdf8" />
              </g>
            )}
          </svg>

          <div className="cutscene-timestamp">
            {phase === 1 ? 'งือออ... (เคี้ยวตุ้ยๆ)' : hit ? 'PTUI!! แผละ!!' : 'ถุยยย...!'}
          </div>
          {hit && (
            <div className="arrest-pixel-badge arrest-badge-caught" style={{ background: '#bae6fd', color: '#0c4a6e', borderColor: '#38bdf8' }}>
              PTUI!!
            </div>
          )}
        </div>

        <div className="cutscene-caption-box">
          <div className="cutscene-caption-line">
            <PixelIcon name="pets" size={18} />{' '}
            {phase === 1
              ? 'นักสืบยื่นแว่นขยายเข้าไปส่องใกล้น้องตุ้ย... "ไหนดูซิ แอบกินอะไรเข้าไปหรือเปล่า?"'
              : 'แผละ!! น้องตุ้ยพ่นน้ำลายใส่เต็มหน้านักสืบ แล้วคายปลอกสายคล้องเปื้อนน้ำลายออกมาหน้าตาเฉย!'}
          </div>
          <div className="cutscene-footer">
            <span className="cutscene-case-name">
              ปลดล็อกหลักฐาน: ปลอกสายคล้องเปื้อนน้ำลาย!
            </span>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {hit && (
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
                className={`pixel-btn ${hit ? 'pixel-btn-amber tutorial-spotlight' : 'pixel-btn-slate'}`}
                onClick={() => {
                  playPixelSfx('click', soundEnabled);
                  onFinish();
                }}
              >
                เช็ดหน้าแล้วลุยต่อ →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
