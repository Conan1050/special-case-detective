import React, { useState } from 'react';
import type { CrimeSceneHotspot } from '../types/game';
import { playPixelSfx } from '../utils/audio';
import { PixelIcon } from './PixelIcon';

interface CrimeSceneSearchProps {
  hotspots: CrimeSceneHotspot[];
  inspectedIds: string[];
  chapter: 1 | 2 | 3;
  minigameSolved: boolean;
  soundEnabled: boolean;
  onInspectHotspot: (hotspot: CrimeSceneHotspot) => void;
  onSolveMinigame: (chapter: 1 | 2 | 3) => void;
}

const TIMELINE_EVENTS = [
  { id: 't1', label: 'Shiroko delivers a parcel to the lounge and visits Nong Tui.' },
  { id: 't2', label: 'The studio lights go completely dark for four minutes (blackout).' },
  { id: 't3', label: 'Frame wakes up and discovers the shiny prototype drive has vanished!' },
];

const CCTV_TARGETS = [72, 48, 90];
const CCTV_STEPS = [24, 48, 72, 90];

const USB_FILES = [
  { id: 'f1', name: 'CAPYBARA_MEME.exe', isFake: true, note: 'ไฟล์มีมคาปิบาร่า (ขยะ!)' },
  { id: 'f2', name: 'SYSTEM_BOOT.cfg', isFake: false, note: 'ไฟล์ระบบพื้นฐาน (ห้ามลบ!)' },
  { id: 'f3', name: 'FAKE_LOG_BACKUP.tmp', isFake: true, note: 'ล็อกจำลองของเก๊!' },
  { id: 'f4', name: 'COFFEE_RECEIPT.txt', isFake: true, note: 'สลิปกาแฟโคนัน (ไม่เกี่ยว!)' },
];

export const CrimeSceneSearch: React.FC<CrimeSceneSearchProps> = ({
  hotspots,
  inspectedIds,
  chapter,
  minigameSolved,
  soundEnabled,
  onInspectHotspot,
  onSolveMinigame,
}) => {
  const [lastFound, setLastFound] = useState<string | null>(null);
  // Ch.1 CCTV Tuner state
  const [cctvFreqs, setCctvFreqs] = useState<number[]>([24, 90, 48]);
  const [cctvError, setCctvError] = useState(false);
  // Ch.2 USB Scanner state
  const [quarantinedIds, setQuarantinedIds] = useState<string[]>([]);
  const [usbError, setUsbError] = useState<string | null>(null);
  // Ch.3 Timeline state
  const [timelineOrder, setTimelineOrder] = useState<string[]>([]);
  const [timelineError, setTimelineError] = useState(false);

  const chapterSpots = hotspots.filter((h) => h.chapter === chapter);

  const handleCycleCctv = (idx: number) => {
    if (minigameSolved) return;
    const next = [...cctvFreqs];
    const curPos = CCTV_STEPS.indexOf(next[idx]);
    next[idx] = CCTV_STEPS[(curPos + 1) % CCTV_STEPS.length];
    setCctvFreqs(next);
    setCctvError(false);
    playPixelSfx('click', soundEnabled);
  };

  const handleConfirmCctv = () => {
    if (minigameSolved) return;
    const allMatch = cctvFreqs.every((val, i) => val === CCTV_TARGETS[i]);
    if (allMatch) {
      playPixelSfx('correct', soundEnabled);
      setCctvError(false);
      onSolveMinigame(1);
    } else {
      playPixelSfx('wrong', soundEnabled);
      setCctvError(true);
    }
  };

  const handleUsbClick = (file: (typeof USB_FILES)[number]) => {
    if (minigameSolved || quarantinedIds.includes(file.id)) return;
    if (!file.isFake) {
      playPixelSfx('wrong', soundEnabled);
      setUsbError(`ห้ามลบ ${file.name}! มันคือไฟล์ระบบพื้นฐาน ให้กักกันเฉพาะไฟล์ขยะ/ของเก๊ 3 ไฟล์ครับ`);
      return;
    }
    setUsbError(null);
    const next = [...quarantinedIds, file.id];
    setQuarantinedIds(next);
    if (next.length === 3) {
      playPixelSfx('correct', soundEnabled);
      onSolveMinigame(2);
    } else {
      playPixelSfx('click', soundEnabled);
    }
  };

  const handleTimelineClick = (id: string) => {
    if (minigameSolved || timelineOrder.includes(id)) return;
    const next = [...timelineOrder, id];
    const expected = ['t1', 't2', 't3'].slice(0, next.length);
    const ok = next.every((val, i) => val === expected[i]);
    if (!ok) {
      playPixelSfx('wrong', soundEnabled);
      setTimelineOrder([]);
      setTimelineError(true);
      return;
    }
    setTimelineError(false);
    setTimelineOrder(next);
    if (next.length === 3) {
      playPixelSfx('correct', soundEnabled);
      onSolveMinigame(3);
    } else {
      playPixelSfx('click', soundEnabled);
    }
  };

  if (chapter === 3) {
    return (
      <div className="pixel-panel" style={{ marginBottom: 14 }}>
        <h4 style={{ margin: '0 0 8px', color: '#fde047', display: 'flex', alignItems: 'center', gap: 6 }}>
          <PixelIcon name="schedule" size={18} /> มินิเกม Chapter 3: ล็อกไทม์ไลน์เหตุการณ์ก่อนชี้ตัว!
        </h4>
        <p style={{ margin: '0 0 8px', fontSize: '0.9rem', color: '#cbd5e1' }}>
          กดคลิกเหตุการณ์ทั้ง 3 ช่วงเวลาตามลำดับ <strong>ก่อน → หลัง</strong> ให้ถูกต้อง ({minigameSolved ? 3 : timelineOrder.length}/3):
        </p>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          {[1, 2, 3].map((step) => {
            const active = minigameSolved || timelineOrder.length >= step;
            return (
              <div
                key={step}
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 2,
                  border: '1px solid #334155',
                  background: active ? '#22c55e' : '#0f172a',
                  transition: 'background-color 0.2s ease',
                  animation: active ? 'optionPop 0.25s ease-out' : undefined,
                }}
              />
            );
          })}
        </div>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
            animation: timelineError ? 'optionShake 0.35s ease' : undefined,
          }}
        >
          {[TIMELINE_EVENTS[1], TIMELINE_EVENTS[2], TIMELINE_EVENTS[0]].map((ev) => {
            const idx = timelineOrder.indexOf(ev.id);
            const picked = idx !== -1 || minigameSolved;
            return (
              <button
                key={ev.id}
                type="button"
                disabled={picked}
                className={`pixel-btn ${picked ? 'pixel-btn-green' : 'pixel-btn-slate'}`}
                style={{ textAlign: 'left', justifyContent: 'flex-start' }}
                onClick={() => handleTimelineClick(ev.id)}
              >
                {minigameSolved || idx !== -1 ? `✓ ขั้นที่ ${idx !== -1 ? idx + 1 : ev.id.slice(1)}: ` : '• '}
                {ev.label}
              </button>
            );
          })}
        </div>
        {timelineError && (
          <div className="feedback-banner feedback-wrong" style={{ marginTop: 8 }}>
            <PixelIcon name="cancel" size={15} /> ลำดับเหตุการณ์ยังไม่ถูก! ลองเริ่มจากเหตุการณ์แรก (ส่งพัสดุ → ไฟดับ → ของหาย) ครับ
          </div>
        )}
        {minigameSolved && (
          <div className="feedback-banner feedback-correct" style={{ marginTop: 8 }}>
            <PixelIcon name="check_circle" size={15} /> ล็อกไทม์ไลน์สำเร็จ! ตอนนี้ไปที่แท็บ &quot;3. สรุปสำนวน &amp; ชี้ตัวคนร้าย&quot; ได้เลย!
          </div>
        )}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 14 }}>
      {/* Crime Scene 2D Pixel Search */}
      <div className="pixel-panel">
        <div className="panel-header-row" style={{ marginBottom: 8 }}>
          <h4 style={{ margin: 0, color: '#fde047', display: 'flex', alignItems: 'center', gap: 6 }}>
            <PixelIcon name="search" size={18} /> สำรวจที่เกิดเหตุ Chapter {chapter} (คลิกจุดต้องสงสัยในภาพ)
          </h4>
          <span className="clue-progress-pill">
            ตรวจแล้ว {chapterSpots.filter((s) => inspectedIds.includes(s.id)).length} / {chapterSpots.length}
          </span>
        </div>

        <div className="cutscene-stage" style={{ marginBottom: 10 }}>
          <svg viewBox="0 0 64 26" className="cutscene-svg" shapeRendering="crispEdges">
            {chapter === 1 ? (
              <>
                <rect width="64" height="20" fill="#1e1b2e" />
                <rect y="20" width="64" height="6" fill="#312e4a" />
                <rect x="12" y="14" width="14" height="2" fill="#78350f" />
                <rect x="13" y="16" width="2" height="4" fill="#451a03" />
                <rect x="23" y="16" width="2" height="4" fill="#451a03" />
                <rect x="16" y="13" width="4" height="1" fill="#ef4444" />
                <rect x="42" y="16" width="9" height="4" fill="#d97706" />
                <rect x="43" y="15" width="7" height="1" fill="#f8fafc" />
                {/* Rising steam from warm Khao Gaeng */}
                <rect x="45" y="13" width="1" height="1" fill="#fef08a" style={{ animation: 'stinkWave 1.3s infinite' }} />
                <rect x="48" y="12" width="1" height="1" fill="#fde68a" style={{ animation: 'stinkWave 1.5s 0.4s infinite' }} />
                <rect x="53" y="4" width="6" height="3" fill="#334155" />
                <rect x="52" y="5" width="1" height="2" fill="#ef4444" style={{ animation: 'ledBlink 0.6s infinite' }} />
                <g style={{ animation: 'spotlightSweep 3.5s infinite ease-in-out' }}>
                  <polygon points="53,7 58,7 62,20 48,20" fill="#38bdf8" opacity="0.08" />
                </g>
              </>
            ) : (
              <>
                <rect width="64" height="20" fill="#0f172a" />
                <rect y="20" width="64" height="6" fill="#1e293b" />
                <rect x="10" y="17" width="14" height="4" fill="#92400e" />
                <rect x="12" y="16" width="10" height="2" fill="#fde68a" />
                <rect x="45" y="7" width="12" height="13" fill="#334155" />
                <rect x="47" y="9" width="2" height="1" fill="#38bdf8" style={{ animation: 'ledBlink 0.5s infinite' }} />
                <rect x="51" y="9" width="2" height="1" fill="#22c55e" style={{ animation: 'ledBlink 0.8s 0.3s infinite' }} />
                <rect x="47" y="11" width="2" height="1" fill="#facc15" style={{ animation: 'ledBlink 0.7s 0.5s infinite' }} />
                <rect x="47" y="13" width="8" height="2" fill="#090d16" />
              </>
            )}

            {chapterSpots.map((spot) => {
              const done = inspectedIds.includes(spot.id);
              return (
                <g
                  key={spot.id}
                  style={{ cursor: 'pointer', animation: done ? undefined : 'ledBlink 1.3s infinite' }}
                  onClick={() => {
                    playPixelSfx(done ? 'click' : 'correct', soundEnabled);
                    setLastFound(spot.foundTextThai);
                    onInspectHotspot(spot);
                  }}
                >
                  <rect
                    x={spot.x}
                    y={spot.y}
                    width={spot.w}
                    height={spot.h}
                    fill={done ? 'rgba(16, 185, 129, 0.16)' : 'rgba(250, 204, 21, 0.22)'}
                    stroke={done ? '#10b981' : '#facc15'}
                    strokeWidth="0.6"
                    strokeDasharray={done ? undefined : '1.5 1'}
                  />
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: lastFound ? 8 : 0 }}>
          {chapterSpots.map((spot) => {
            const done = inspectedIds.includes(spot.id);
            return (
              <button
                key={spot.id}
                type="button"
                className={`pixel-btn pixel-btn-sm ${done ? 'pixel-btn-green' : 'pixel-btn-amber'}`}
                onClick={() => {
                  playPixelSfx(done ? 'click' : 'correct', soundEnabled);
                  setLastFound(spot.foundTextThai);
                  onInspectHotspot(spot);
                }}
              >
                <PixelIcon name={done ? 'check_circle' : 'search'} size={14} /> {spot.labelThai}
              </button>
            );
          })}
        </div>

        {lastFound && (
          <div
            key={lastFound}
            className="feedback-banner feedback-correct"
            style={{ marginTop: 6, padding: '8px 12px', animation: 'optionPop 0.25s ease-out' }}
          >
            <PixelIcon name="fact_check" size={15} /> {lastFound}
          </div>
        )}
      </div>

      {/* Chapter 1 Mini-Game: CCTV Frequency Tuner */}
      {chapter === 1 && (
        <div className="pixel-panel">
          <h4 style={{ margin: '0 0 6px', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 6 }}>
            <PixelIcon name="tune" size={18} /> มินิเกม Chapter 1: ถอดรหัสคลื่นกล้อง CCTV ช่วงไฟดับ
          </h4>
          <p style={{ margin: '0 0 8px', fontSize: '0.88rem', color: '#cbd5e1' }}>
            อ่านบันทึกช่างเทคนิคแล้วปรับความถี่ทั้ง 3 ช่องให้ตรง ({minigameSolved ? 'กู้ภาพสำเร็จ!' : 'กดปุ่มเพื่อหมุนคลื่น'}):
          </p>
          <div style={{ background: '#0f172a', border: '1px solid #38bdf8', padding: '8px 10px', marginBottom: 10, fontSize: '0.86rem', color: '#bae6fd' }}>
            <strong>Tech Note:</strong> &quot;Set CH-1 to <strong>72 Hz</strong>, CH-2 to <strong>half of 96 Hz</strong>, and CH-3 to <strong>double 45 Hz</strong>.&quot;
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 10,
              marginBottom: 10,
              animation: cctvError ? 'optionShake 0.35s ease' : undefined,
            }}
          >
            {CCTV_TARGETS.map((target, idx) => {
              const current = minigameSolved ? target : cctvFreqs[idx];
              const pct = Math.round((current / 90) * 100);
              return (
                <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <button
                    type="button"
                    disabled={minigameSolved}
                    className={`pixel-btn ${minigameSolved ? 'pixel-btn-green' : 'pixel-btn-slate'}`}
                    onClick={() => handleCycleCctv(idx)}
                  >
                    CH-{idx + 1}: {current} Hz {minigameSolved ? '✓' : '↻'}
                  </button>
                  <div style={{ height: 6, background: '#090d16', border: '1px solid #334155', overflow: 'hidden' }}>
                    <div
                      style={{
                        height: '100%',
                        width: `${pct}%`,
                        background: minigameSolved ? '#22c55e' : '#38bdf8',
                        transition: 'width 0.2s ease, background-color 0.2s ease',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
          {!minigameSolved && (
            <button type="button" className="pixel-btn pixel-btn-amber" onClick={handleConfirmCctv}>
              <PixelIcon name="radar" size={16} /> ยืนยันกู้ภาพ CCTV!
            </button>
          )}
          {cctvError && (
            <div className="feedback-banner feedback-wrong" style={{ marginTop: 8, padding: '8px 12px' }}>
              <PixelIcon name="cancel" size={15} /> ความถี่ยังไม่ตรงครบ 3 ช่อง! หมุนให้ตรงเป้าก่อนแล้วกดยืนยันครับ
            </div>
          )}
          {minigameSolved && (
            <div className="feedback-banner feedback-correct" style={{ marginTop: 8, padding: '8px 12px' }}>
              <PixelIcon name="check_circle" size={15} /> กู้ภาพ CCTV ช่วงไฟดับ 4 นาทีสำเร็จ!
            </div>
          )}
        </div>
      )}

      {/* Chapter 2 Mini-Game: Conan's USB File Scanner */}
      {chapter === 2 && (
        <div className="pixel-panel" style={{ background: '#090d16', borderColor: '#22c55e' }}>
          <h4 style={{ margin: '0 0 6px', color: '#4ade80', display: 'flex', alignItems: 'center', gap: 6 }}>
            <PixelIcon name="usb" size={18} /> มินิเกม Chapter 2: สแกนแยกไฟล์ขยะใน USB ของโคนัน
          </h4>
          <p style={{ margin: '0 0 8px', fontSize: '0.88rem', color: '#cbd5e1' }}>
            คลิก <strong>กักกันไฟล์ขยะ/ของเก๊ 3 ไฟล์</strong> (ระวังอย่าลบไฟล์ระบบ <code>SYSTEM_BOOT.cfg</code>!):
          </p>
          <div style={{ height: 8, background: '#020617', border: '1px solid #166534', marginBottom: 10, overflow: 'hidden' }}>
            <div
              style={{
                height: '100%',
                width: `${minigameSolved ? 100 : Math.round((quarantinedIds.length / 3) * 100)}%`,
                background: '#22c55e',
                transition: 'width 0.25s ease',
              }}
            />
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: 8,
              animation: usbError ? 'optionShake 0.35s ease' : undefined,
            }}
          >
            {USB_FILES.map((file) => {
              const isQuarantined = quarantinedIds.includes(file.id) || (minigameSolved && file.isFake);
              return (
                <button
                  key={file.id}
                  type="button"
                  disabled={minigameSolved || isQuarantined}
                  className={`pixel-btn pixel-btn-sm ${isQuarantined ? 'pixel-btn-green' : 'pixel-btn-slate'}`}
                  style={isQuarantined ? { animation: 'optionPop 0.25s ease-out' } : undefined}
                  onClick={() => handleUsbClick(file)}
                >
                  <PixelIcon name={isQuarantined ? 'delete_sweep' : 'description'} size={14} />{' '}
                  {file.name} {isQuarantined ? `✓ (${file.note})` : ''}
                </button>
              );
            })}
          </div>
          {usbError && (
            <div className="feedback-banner feedback-wrong" style={{ marginTop: 8, padding: '8px 12px' }}>
              <PixelIcon name="warning" size={15} /> {usbError}
            </div>
          )}
          {minigameSolved && (
            <div className="feedback-banner feedback-correct" style={{ marginTop: 8, padding: '8px 12px' }}>
              <PixelIcon name="check_circle" size={15} /> สแกนครบ! ยืนยันแล้วว่า USB ของโคนันมีแต่ไฟล์ขยะ (ของเก๊!)
            </div>
          )}
        </div>
      )}
    </div>
  );
};
