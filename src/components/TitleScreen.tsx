import React, { useState } from 'react';
import { getRankInfo } from '../data/officeUpgrades';
import type { OfficeUpgradeId } from '../types/game';
import { playPixelSfx, warmUpAudio } from '../utils/audio';
import { PixelAvatar } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';
import { PixelSceneBanner } from './PixelSceneBanner';

interface TitleScreenProps {
  day: number;
  xp: number;
  solvedCount: number;
  totalCases: number;
  ownedUpgrades: OfficeUpgradeId[];
  soundEnabled: boolean;
  onStartOrContinue: () => void;
  onNewGame: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  day,
  xp,
  solvedCount,
  totalCases,
  ownedUpgrades,
  soundEnabled,
  onStartOrContinue,
  onNewGame,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);
  const [showLetter, setShowLetter] = useState(false);
  const hasSavedProgress = day > 1 || xp > 0 || solvedCount > 0 || ownedUpgrades.length > 0;
  const { current: currentRank } = getRankInfo(xp);

  const handleEnter = () => {
    warmUpAudio();
    playPixelSfx('new_day', soundEnabled);
    onStartOrContinue();
  };

  return (
    <div className="title-screen-shell">
      <div className="pixel-panel title-screen-card">
        {/* Pinned Sticky Note on Top-Right Corner */}
        <button
          type="button"
          className="title-sticky-note"
          onClick={() => {
            playPixelSfx('click', soundEnabled);
            setShowLetter((prev) => !prev);
          }}
          title="คลิกเพื่ออ่านหมายเหตุจากผู้สร้าง"
        >
          <span className="sticky-pin-dot" aria-hidden="true" />
          <PixelIcon name={showLetter ? 'drafts' : 'sticky_note_2'} size={16} />
          <span>{showLetter ? 'ปิดโน้ต' : 'โน้ตหมายเหตุ'}</span>
        </button>

        <PixelSceneBanner ownedUpgrades={ownedUpgrades} />

        <div className="title-screen-body">
          <div className="title-avatar-wrap">
            <PixelAvatar avatarId="detective" size={112} />
          </div>

          <div className="title-kicker">POLICE DEPARTMENT SPECIAL UNIT</div>
          <h1 className="title-main-heading">SPECIAL CASE DETECTIVE</h1>
          <p className="title-tagline">
            สืบคดีจากหลักฐานจริง • ฝึกฟัง US/UK/AU • จับผิด Grammar &amp; Vocab
          </p>

          {hasSavedProgress && (
            <div className="title-progress-pill">
              <PixelIcon name="military_tech" size={16} /> Lv.{currentRank.level} {currentRank.titleThai}
              <span>•</span>
              <PixelIcon name="calendar_today" size={15} /> DAY {day}
              <span>•</span>
              <PixelIcon name="folder_open" size={15} /> ปิดคดี {solvedCount}/{totalCases}
            </div>
          )}

          <div className="title-actions">
            <button
              type="button"
              className="pixel-btn pixel-btn-amber title-play-btn"
              onClick={handleEnter}
            >
              <PixelIcon name="play_arrow" size={22} />
              {hasSavedProgress ? `Continue Investigation (Day ${day})` : 'Tap to Play'}
            </button>

            {hasSavedProgress && !confirmReset && (
              <button
                type="button"
                className="pixel-btn pixel-btn-sm pixel-btn-slate"
                onClick={() => setConfirmReset(true)}
              >
                <PixelIcon name="restart_alt" size={16} /> New Game (เริ่มใหม่)
              </button>
            )}

            {confirmReset && (
              <div className="title-reset-confirm">
                <span>เริ่มเกมใหม่ตั้งแต่ Day 1? (ความคืบหน้าเดิมจะถูกล้าง)</span>
                <div className="title-reset-btns">
                  <button
                    type="button"
                    className="pixel-btn pixel-btn-sm pixel-btn-red"
                    onClick={() => {
                      playPixelSfx('click', soundEnabled);
                      onNewGame();
                    }}
                  >
                    ยืนยันเริ่มใหม่
                  </button>
                  <button
                    type="button"
                    className="pixel-btn pixel-btn-sm pixel-btn-slate"
                    onClick={() => setConfirmReset(false)}
                  >
                    ยกเลิก
                  </button>
                </div>
              </div>
            )}

            {showLetter && (
              <div className="creator-letter-box" role="note" aria-label="Creator Note">
                <div className="creator-letter-head">
                  <span>
                    <PixelIcon name="drafts" size={16} /> จดหมายถึงนักสืบ (Creator&apos;s Note)
                  </span>
                  <button
                    type="button"
                    className="letter-close-btn"
                    onClick={() => setShowLetter(false)}
                    aria-label="ปิดจดหมาย"
                  >
                    <PixelIcon name="close" size={16} />
                  </button>
                </div>
                <p className="creator-letter-body">
                  &ldquo;เกมนี้ได้รับการพัฒนาโดยประยุกต์ใช้เทคโนโลยีปัญญาประดิษฐ์ (AI)
                  เป็นเครื่องมือช่วยในการเขียนและพัฒนาโค้ด ภายใต้แนวคิด การออกแบบ
                  และการวางแผนโดยผู้พัฒนา
                  โดยมีวัตถุประสงค์เพื่อใช้เป็นสื่อประกอบการเรียนรู้และฝึกฝนทักษะภาษาอังกฤษเท่านั้น&rdquo;
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
