import React from 'react';
import { SKILL_META } from '../data/cases';
import { getRankInfo, getSkillLevelInfo } from '../data/officeUpgrades';
import type { EnglishSkillFocus, SkillXpMap } from '../types/game';
import { PixelIcon } from './PixelIcon';

interface SkillProfilePanelProps {
  totalXp: number;
  skillXp: SkillXpMap;
  onOpenTutoring: () => void;
  onClose: () => void;
}

const SKILL_KEYS: EnglishSkillFocus[] = [
  'part_of_speech',
  'grammar',
  'vocabulary',
  'listening_accent',
  'reading',
];

export const SkillProfilePanel: React.FC<SkillProfilePanelProps> = ({
  totalXp,
  skillXp,
  onOpenTutoring,
  onClose,
}) => {
  const { current, next } = getRankInfo(totalXp);
  const rankProgressPct = next
    ? Math.min(100, Math.round(((totalXp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;

  return (
    <div className="pixel-panel drawer-panel">
      <div className="panel-header-row">
        <h3>
          <PixelIcon name="analytics" size={20} /> แฟ้มประวัตินักสืบ & ทักษะภาษาอังกฤษ 5 สาย
        </h3>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-amber" onClick={onOpenTutoring}>
            <PixelIcon name="school" size={16} /> ติวพิเศษจุดอ่อน
          </button>
          <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-slate" onClick={onClose}>
            ปิด
          </button>
        </div>
      </div>

      {/* Rank Progress */}
      <div className="rank-card">
        <div className="rank-card-top">
          <div>
            <div className="rank-badge-title">
              <PixelIcon name="military_tech" size={20} /> Lv.{current.level} {current.title} ({current.titleThai})
            </div>
            <div className="rank-perks-line">
              ปลดล็อกคดีสูงสุด: {'★'.repeat(current.maxDifficulty)} | โบนัสค่าจ้าง: +{current.cashBonusPercent}%
            </div>
          </div>
          <div className="rank-xp-text">
            {next ? `${totalXp} / ${next.minXp} EXP (ถัดไป: ${next.titleThai})` : `${totalXp} EXP (ยศสูงสุด!)`}
          </div>
        </div>
        <div className="pixel-progress-track">
          <div className="pixel-progress-fill rank-fill" style={{ width: `${rankProgressPct}%` }} />
        </div>
      </div>

      {/* 5 Skill EXP Bars */}
      <div className="skills-bars-grid">
        {SKILL_KEYS.map((key) => {
          const meta = SKILL_META[key];
          const xp = skillXp[key] ?? 0;
          const info = getSkillLevelInfo(xp);
          const pct = Math.round((info.xpInLevel / info.xpForNext) * 100);

          return (
            <div key={key} className="skill-bar-card">
              <div className="skill-bar-top">
                <span className="skill-bar-name" style={{ color: meta.color }}>
                  {meta.labelThai}
                </span>
                <span className="skill-bar-lv">
                  Lv.{info.level} ({info.xpInLevel}/{info.xpForNext} EXP)
                </span>
              </div>
              <div className="pixel-progress-track">
                <div
                  className="pixel-progress-fill"
                  style={{ width: `${pct}%`, backgroundColor: meta.color }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
