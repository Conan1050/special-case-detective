import React, { useMemo, useState } from 'react';
import { SKILL_META } from '../data/cases';
import { TUTORING_MODULES } from '../data/tutoringDrills';
import type { EnglishSkillFocus, SkillXpMap } from '../types/game';
import { playPixelSfx } from '../utils/audio';
import { InteractiveEnglishText } from './InteractiveEnglishText';
import { PixelAvatar } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface SkillTutoringModalProps {
  skillXp: SkillXpMap;
  soundEnabled: boolean;
  onGainSkillXp: (skill: EnglishSkillFocus, amount: number) => void;
  onClose: () => void;
}

const SKILL_KEYS: EnglishSkillFocus[] = [
  'part_of_speech',
  'grammar',
  'vocabulary',
  'listening_accent',
  'reading',
];

export const SkillTutoringModal: React.FC<SkillTutoringModalProps> = ({
  skillXp,
  soundEnabled,
  onGainSkillXp,
  onClose,
}) => {
  const weakestSkill = useMemo<EnglishSkillFocus>(() => {
    return [...SKILL_KEYS].sort((a, b) => (skillXp[a] ?? 0) - (skillXp[b] ?? 0))[0];
  }, [skillXp]);

  const [selectedSkill, setSelectedSkill] = useState<EnglishSkillFocus>(weakestSkill);
  const [solvedDrillIds, setSolvedDrillIds] = useState<string[]>([]);
  const [selectedMap, setSelectedMap] = useState<Record<string, number>>({});
  const [wrongMap, setWrongMap] = useState<Record<string, boolean>>({});

  const mod = TUTORING_MODULES[selectedSkill];
  const meta = SKILL_META[selectedSkill];

  const handleAnswer = (drillId: string, idx: number, correctIndex: number) => {
    if (solvedDrillIds.includes(drillId)) return;
    setSelectedMap((p) => ({ ...p, [drillId]: idx }));
    if (idx === correctIndex) {
      playPixelSfx('correct', soundEnabled);
      setSolvedDrillIds((p) => [...p, drillId]);
      setWrongMap((p) => ({ ...p, [drillId]: false }));
      onGainSkillXp(selectedSkill, 15);
    } else {
      playPixelSfx('wrong', soundEnabled);
      setWrongMap((p) => ({ ...p, [drillId]: true }));
    }
  };

  return (
    <div className="help-modal-backdrop" role="dialog" aria-modal="true" aria-label="ระบบติวพิเศษตามจุดอ่อน">
      <div className="pixel-panel help-modal-card tutor-modal-card">
        <div className="help-modal-head">
          <h3>
            <PixelIcon name="school" size={20} /> ห้องติวพิเศษตามจุดอ่อน (Weakness Tutor)
          </h3>
          <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-slate" onClick={onClose}>
            ปิด
          </button>
        </div>

        <div className="tutor-intro-row">
          <PixelAvatar avatarId="chief" size={48} />
          <p className="tutor-intro-text">
            ทักษะที่ควรเสริมที่สุดตอนนี้คือ{' '}
            <strong style={{ color: SKILL_META[weakestSkill].color }}>
              {SKILL_META[weakestSkill].labelThai}
            </strong>{' '}
            ({skillXp[weakestSkill] ?? 0} EXP) — ฝึกทำโจทย์ด้านล่างเพื่อรับ{' '}
            <strong>+15 Skill EXP / ข้อ</strong>!
          </p>
        </div>

        {/* Skill Selector Tabs */}
        <div className="tutor-skill-tabs">
          {SKILL_KEYS.map((k) => {
            const m = SKILL_META[k];
            const isWeak = k === weakestSkill;
            return (
              <button
                key={k}
                type="button"
                className={`pixel-btn pixel-btn-sm ${
                  selectedSkill === k ? 'pixel-btn-amber' : 'pixel-btn-slate'
                }`}
                onClick={() => {
                  playPixelSfx('click', soundEnabled);
                  setSelectedSkill(k);
                }}
              >
                {m.shortTag} ({skillXp[k] ?? 0}){isWeak ? ' ★อ่อนสุด' : ''}
              </button>
            );
          })}
        </div>

        {/* Cheat Sheet */}
        <div className="tutor-cheatsheet" style={{ borderColor: meta.color }}>
          <div className="tutor-cheatsheet-title" style={{ color: meta.color }}>
            <PixelIcon name="lightbulb" size={16} /> {mod.cheatSheetTitleThai}
          </div>
          <ul>
            {mod.cheatSheetBulletsThai.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>

        {/* Practice Drills */}
        <div className="tutor-drills-list">
          {mod.drills.map((d, i) => {
            const isSolved = solvedDrillIds.includes(d.id);
            const chosen = selectedMap[d.id];
            const isWrong = wrongMap[d.id] && !isSolved;

            return (
              <div key={d.id} className="tutor-drill-card">
                <div className="tutor-drill-head">
                  แบบฝึกหัด #{i + 1}: {d.promptThai}
                </div>
                <div className="evidence-doc-box" style={{ marginBottom: 8 }}>
                  <InteractiveEnglishText text={d.sentenceEn} />
                </div>
                <div className="options-grid">
                  {d.options.map((opt, idx) => {
                    const letter = ['A', 'B', 'C', 'D'][idx];
                    const isCorrectOpt = isSolved && idx === d.correctIndex;
                    const isWrongOpt = isWrong && chosen === idx;
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isSolved}
                        className={`option-btn ${isCorrectOpt ? 'opt-correct' : ''} ${
                          isWrongOpt ? 'opt-wrong' : ''
                        }`}
                        onClick={() => handleAnswer(d.id, idx, d.correctIndex)}
                      >
                        <span className="opt-letter">{letter}</span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {isWrong && (
                  <div className="feedback-banner feedback-wrong" style={{ marginTop: 8 }}>
                    <PixelIcon name="cancel" size={15} /> ยังไม่ถูก ลองอ่านสูตรลัดด้านบนอีกครั้งครับ
                  </div>
                )}
                {isSolved && (
                  <div className="feedback-banner feedback-correct" style={{ marginTop: 8 }}>
                    <PixelIcon name="check_circle" size={15} /> <strong>ถูกต้อง (+15 {meta.shortTag} EXP):</strong>{' '}
                    {d.explanationThai}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
