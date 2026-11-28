import React, { useEffect, useState } from 'react';
import { CATEGORY_META, SKILL_META } from '../data/cases';
import type {
  DetectiveCase,
  EvidenceChallenge,
  OfficeUpgradeId,
  SkillXpMap,
  VocabNote,
} from '../types/game';
import { playPixelSfx, speakEvidenceAudio, stopEvidenceAudio } from '../utils/audio';
import { PixelAvatar } from './PixelAvatar';

interface InvestigationViewProps {
  activeCase: DetectiveCase;
  soundEnabled: boolean;
  ownedUpgrades: OfficeUpgradeId[];
  coffeeShieldAvailable: boolean;
  catHintAvailable: boolean;
  onUseCoffeeShield: () => void;
  onUseCatHint: () => void;
  onBackToBoard: () => void;
  onCaseSolved: (
    caseItem: DetectiveCase,
    unlockedVocab: VocabNote[],
    earnedSkillXp: Partial<SkillXpMap>
  ) => void;
}

const EVIDENCE_ICON: Record<EvidenceChallenge['evidenceType'], string> = {
  email: '📧',
  voicemail: '🎙️',
  document: '📄',
  chat_log: '💬',
  forensic_note: '🔬',
  customs_form: '🛃',
};

export const InvestigationView: React.FC<InvestigationViewProps> = ({
  activeCase,
  soundEnabled,
  ownedUpgrades,
  coffeeShieldAvailable,
  catHintAvailable,
  onUseCoffeeShield,
  onUseCatHint,
  onBackToBoard,
  onCaseSolved,
}) => {
  const [solvedChallengeIds, setSolvedChallengeIds] = useState<string[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'correct' | 'wrong' | 'shielded'>>({});
  const [mistakeMap, setMistakeMap] = useState<Record<string, boolean>>({});
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, number[]>>({});
  const [earnedSkillXp, setEarnedSkillXp] = useState<Partial<SkillXpMap>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [audioRate, setAudioRate] = useState<number>(0.95);
  const [showGrammarGuide, setShowGrammarGuide] = useState<boolean>(false);
  const [accusedSuspectId, setAccusedSuspectId] = useState<string | null>(null);
  const [verdictResult, setVerdictResult] = useState<'won' | 'lost' | null>(null);

  useEffect(() => {
    return () => {
      stopEvidenceAudio();
    };
  }, []);

  const cat = CATEGORY_META[activeCase.category];
  const allCluesFound = solvedChallengeIds.length === activeCase.challenges.length;
  const hasBookshelf = ownedUpgrades.includes('bookshelf');

  const handlePlayAudio = (ch: EvidenceChallenge) => {
    if (!ch.audioScript) return;
    if (speakingId === ch.id) {
      stopEvidenceAudio();
      setSpeakingId(null);
      return;
    }
    setSpeakingId(ch.id);
    const ok = speakEvidenceAudio(ch.audioScript, ch.accent ?? 'US', audioRate, () => {
      setSpeakingId(null);
    });
    if (!ok) {
      setSpeakingId(null);
    }
  };

  const handleCatHint = (ch: EvidenceChallenge) => {
    if (!catHintAvailable || solvedChallengeIds.includes(ch.id)) return;
    const wrongIndices = [0, 1, 2, 3].filter(
      (i) => i !== ch.correctIndex && !(eliminatedMap[ch.id] ?? []).includes(i)
    );
    if (wrongIndices.length === 0) return;
    const pick = wrongIndices[0];
    playPixelSfx('click', soundEnabled);
    setEliminatedMap((prev) => ({
      ...prev,
      [ch.id]: [...(prev[ch.id] ?? []), pick],
    }));
    onUseCatHint();
  };

  const handleAnswer = (ch: EvidenceChallenge, optionIdx: number) => {
    if (solvedChallengeIds.includes(ch.id)) return;
    setSelectedAnswers((prev) => ({ ...prev, [ch.id]: optionIdx }));

    if (optionIdx === ch.correctIndex) {
      playPixelSfx('correct', soundEnabled);
      setFeedbackMap((prev) => ({ ...prev, [ch.id]: 'correct' }));
      setSolvedChallengeIds((prev) => [...prev, ch.id]);

      const isFirstTry = !mistakeMap[ch.id];
      const skillGain = isFirstTry ? 40 : 25;
      setEarnedSkillXp((prev) => ({
        ...prev,
        [ch.skillFocus]: (prev[ch.skillFocus] ?? 0) + skillGain,
      }));
    } else {
      playPixelSfx('wrong', soundEnabled);
      if (coffeeShieldAvailable && !mistakeMap[ch.id]) {
        onUseCoffeeShield();
        setFeedbackMap((prev) => ({ ...prev, [ch.id]: 'shielded' }));
      } else {
        setMistakeMap((prev) => ({ ...prev, [ch.id]: true }));
        setFeedbackMap((prev) => ({ ...prev, [ch.id]: 'wrong' }));
      }
    }
  };

  const handleAccuse = (suspectId: string) => {
    setAccusedSuspectId(suspectId);
    if (suspectId === activeCase.culpritId) {
      playPixelSfx('case_win', soundEnabled);
      setVerdictResult('won');
      const allVocab = activeCase.challenges.flatMap((c) => c.vocabNotes);
      onCaseSolved(activeCase, allVocab, earnedSkillXp);
    } else {
      playPixelSfx('wrong', soundEnabled);
      setVerdictResult('lost');
    }
  };

  return (
    <div className="investigation-container">
      {/* Top Action Bar */}
      <div className="investigation-topbar">
        <button
          type="button"
          className="pixel-btn pixel-btn-slate"
          onClick={() => {
            stopEvidenceAudio();
            onBackToBoard();
          }}
        >
          ← กลับกระดานคดี
        </button>

        <div className="topbar-right-pills">
          {hasBookshelf && (
            <button
              type="button"
              className="pixel-btn pixel-btn-amber pixel-btn-sm"
              onClick={() => setShowGrammarGuide((s) => !s)}
            >
              📚 {showGrammarGuide ? 'ซ่อนคู่มือไวยากรณ์' : 'เปิดคู่มือไวยากรณ์ย่อ'}
            </button>
          )}
          <div className="clue-progress-pill">
            🔍 หลักฐานที่ไขแล้ว: {solvedChallengeIds.length} / {activeCase.challenges.length}
          </div>
        </div>
      </div>

      {/* Bookshelf Perk: Quick Grammar Guide */}
      {hasBookshelf && showGrammarGuide && (
        <div className="pixel-panel grammar-guide-panel">
          <h4>📚 คู่มือไวยากรณ์ย่อนักสืบ (จากชั้นหนังสือสำนักงาน)</h4>
          <ul>
            <li>
              <strong>Adverb (-ly):</strong> ขยาย Verb, Adj หรือทั้งประโยค (เช่น <em>verify immediately</em>, <em>chemically identical</em>)
            </li>
            <li>
              <strong>Noun หลัง Preposition:</strong> หลัง <em>upon, of, for, in</em> ต้องตามด้วยคำนามหรือ V-ing (เช่น <em>upon receipt</em>)
            </li>
            <li>
              <strong>Past Perfect (had + V3):</strong> ใช้กับเหตุการณ์ที่เกิดจบก่อนอีกเหตุการณ์ในอดีต (เช่น <em>By the time police arrived, he had escaped.</em>)
            </li>
          </ul>
        </div>
      )}

      {/* Case Briefing Card */}
      <section className="pixel-panel case-briefing-panel">
        <div className="case-card-top">
          <span
            className="cat-badge"
            style={{ backgroundColor: cat.bg, color: cat.color, borderColor: cat.color }}
          >
            {cat.badgeText} • {cat.labelThai}
          </span>
          <span className="case-num">CASE #{activeCase.caseNumber}</span>
        </div>
        <h2 className="case-title-lg">{activeCase.titleThai}</h2>
        <div className="case-title-en">{activeCase.titleEnglish}</div>
        <p className="scene-loc">📍 สถานที่เกิดเหตุ: {activeCase.sceneLocation}</p>
        <p className="briefing-body">{activeCase.briefingThai}</p>
      </section>

      {/* Suspects Lineup */}
      <section className="pixel-panel">
        <h3 className="section-heading">🕵️‍♂️ รายชื่อผู้ต้องสงสัย (Suspects Lineup)</h3>
        <div className="suspects-grid">
          {activeCase.suspects.map((s) => (
            <div key={s.id} className="suspect-card">
              <PixelAvatar avatarId={s.avatarId} size={96} />
              <div className="suspect-info">
                <div className="suspect-name">{s.name}</div>
                <div className="suspect-role">{s.role}</div>
                <p className="suspect-alibi-th">"{s.alibiThai}"</p>
                <p className="suspect-alibi-en">"{s.alibiEnglish}"</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Evidence Challenges */}
      <section className="challenges-stack">
        <h3 className="section-heading light-heading">
          📂 แฟ้มหลักฐาน & ความผิดปกติทางภาษา (Evidence Inspection)
        </h3>

        {activeCase.challenges.map((ch) => {
          const isSolved = solvedChallengeIds.includes(ch.id);
          const selected = selectedAnswers[ch.id];
          const feedback = feedbackMap[ch.id];
          const skill = SKILL_META[ch.skillFocus];
          const eliminated = eliminatedMap[ch.id] ?? [];

          return (
            <div
              key={ch.id}
              className={`pixel-panel evidence-card ${isSolved ? 'evidence-solved' : ''}`}
            >
              <div className="evidence-header">
                <span className="evidence-title">
                  {EVIDENCE_ICON[ch.evidenceType]} {ch.titleThai}
                </span>
                <div className="evidence-tags">
                  {catHintAvailable && !isSolved && (
                    <button
                      type="button"
                      className="pixel-btn pixel-btn-sm pixel-btn-amber"
                      onClick={() => handleCatHint(ch)}
                    >
                      🐈 ใช้คำใบ้น้องแมว
                    </button>
                  )}
                  <span className="skill-tag">{skill.labelThai}</span>
                  {ch.toeicPart && <span className="part-tag">TOEIC Part {ch.toeicPart}</span>}
                </div>
              </div>

              {/* Audio Player for Listening Challenges */}
              {ch.audioScript && (
                <div className="audio-player-box">
                  <div className="audio-controls">
                    <button
                      type="button"
                      className="pixel-btn pixel-btn-amber"
                      onClick={() => handlePlayAudio(ch)}
                    >
                      {speakingId === ch.id ? '⏹️ หยุดเสียง' : `▶️ ฟังเสียง (${ch.accent ?? 'US'} Accent)`}
                    </button>
                    <button
                      type="button"
                      className="pixel-btn pixel-btn-sm pixel-btn-slate"
                      onClick={() => setAudioRate((r) => (r === 0.95 ? 0.75 : 0.95))}
                    >
                      ความเร็ว: {audioRate === 0.95 ? '1.0x ปกติ' : '0.75x ช้า'}
                    </button>
                  </div>
                  {isSolved && (
                    <div className="transcript-reveal">
                      <strong>📝 สคริปต์เสียง (Transcript):</strong> "{ch.audioScript}"
                    </div>
                  )}
                </div>
              )}

              <pre className="evidence-doc-box">{ch.evidenceText}</pre>

              <p className="challenge-prompt">{ch.promptThai}</p>

              <div className="options-grid">
                {ch.options.map((opt, idx) => {
                  const letter = ['A', 'B', 'C', 'D'][idx];
                  const isChosen = selected === idx;
                  const isCorrectOption = isSolved && idx === ch.correctIndex;
                  const isWrongChoice =
                    !isSolved && (feedback === 'wrong' || feedback === 'shielded') && isChosen;
                  const isEliminated = eliminated.includes(idx);

                  return (
                    <button
                      key={opt}
                      type="button"
                      disabled={isSolved || isEliminated}
                      className={`option-btn ${isCorrectOption ? 'opt-correct' : ''} ${
                        isWrongChoice ? 'opt-wrong' : ''
                      } ${isEliminated ? 'opt-eliminated' : ''}`}
                      onClick={() => handleAnswer(ch, idx)}
                    >
                      <span className="opt-letter">{letter}</span>
                      <span>{isEliminated ? `${opt} (ตัดออกโดยน้องแมว)` : opt}</span>
                    </button>
                  );
                })}
              </div>

              {feedback === 'shielded' && !isSolved && (
                <div className="feedback-banner feedback-shield">
                  ☕ <strong>กาแฟช่วยชีวิต!</strong> เครื่องชงกาแฟดูดซับความผิดพลาดให้ฟรี 1 ครั้ง/วัน — คุณยังได้โบนัส First-Try (+40 Skill EXP) อยู่ถ้าตอบถูกในครั้งถัดไป!
                </div>
              )}

              {feedback === 'wrong' && !isSolved && (
                <div className="feedback-banner feedback-wrong">
                  ❌ ยังไม่ถูกต้อง! ลองสังเกตคำรอบข้างหรือฟังเสียงใหม่อีกครั้งครับ
                </div>
              )}

              {isSolved && (
                <div className="feedback-banner feedback-correct">
                  <div className="clue-unlocked-line">
                    🔓 <strong>เบาะแสที่ปลดล็อก:</strong> {ch.clueUnlockedThai}{' '}
                    <span className="skill-gain-badge">
                      (+{!mistakeMap[ch.id] ? '40 First-Try!' : '25'} {skill.shortTag} EXP)
                    </span>
                  </div>
                  <div className="thai-explain-line">
                    💡 <strong>คำอธิบายภาษาอังกฤษ:</strong> {ch.thaiExplanation}
                  </div>
                  <div className="vocab-inline-row">
                    {ch.vocabNotes.map((v) => (
                      <span key={v.word} className="vocab-chip">
                        <strong>{v.word}</strong> ({v.pos}): {v.meaningThai}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </section>

      {/* Final Verdict / Accusation */}
      <section className="pixel-panel verdict-panel">
        <h3 className="section-heading">⚖️ สรุปสำนวน & ชี้ตัวคนร้าย (Final Deduction)</h3>
        {!allCluesFound && (
          <p className="warning-note">
            ⚠️ แนะนำให้ไขหลักฐานให้ครบทั้ง {activeCase.challenges.length} ชิ้นก่อนชี้ตัวคนร้าย เพื่อความแม่นยำครับ!
          </p>
        )}

        <div className="accuse-buttons-row">
          {activeCase.suspects.map((s) => (
            <button
              key={s.id}
              type="button"
              disabled={verdictResult === 'won'}
              className={`pixel-btn accuse-btn ${
                accusedSuspectId === s.id && verdictResult === 'won'
                  ? 'pixel-btn-green'
                  : accusedSuspectId === s.id && verdictResult === 'lost'
                  ? 'pixel-btn-red'
                  : 'pixel-btn-primary'
              }`}
              onClick={() => handleAccuse(s.id)}
            >
              👉 ชี้ตัว: {s.name}
            </button>
          ))}
        </div>

        {verdictResult === 'lost' && (
          <div className="feedback-banner feedback-wrong">
            🚨 ยังไม่ใช่คนร้ายตัวจริง! ลองอ่านเบาะแสที่ปลดล็อกได้อีกครั้งแล้วเลือกใหม่ครับ
          </div>
        )}

        {verdictResult === 'won' && (
          <div className="verdict-win-box">
            <h4>🎉 ปิดคดีสำเร็จ! จับกุมคนร้ายได้ถูกต้อง!</h4>
            <p>{activeCase.verdictSummaryThai}</p>
            <div className="reward-summary">
              ได้รับรางวัล: 💵 +${activeCase.rewardCash.toLocaleString()} | ⭐ +{activeCase.rewardXp} XP
            </div>
            <button type="button" className="pixel-btn pixel-btn-amber" onClick={onBackToBoard}>
              📌 กลับไปที่กระดานคดี
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
