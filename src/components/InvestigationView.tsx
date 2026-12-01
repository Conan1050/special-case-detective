import React, { useEffect, useRef, useState } from 'react';
import { CATEGORY_META, SKILL_META } from '../data/cases';
import type {
  DetectiveCase,
  EvidenceChallenge,
  InterrogationOption,
  OfficeUpgradeId,
  SkillXpMap,
  VocabNote,
} from '../types/game';
import { playPixelSfx, speakEvidenceAudio, stopEvidenceAudio } from '../utils/audio';
import { CaseArrestCutscene } from './CaseArrestCutscene';
import { CaseWarningCutscene } from './CaseWarningCutscene';
import { ChapterBridgeCutscene } from './ChapterBridgeCutscene';
import { CrimeSceneSearch } from './CrimeSceneSearch';
import { InteractiveEnglishText } from './InteractiveEnglishText';
import { NongTuiBurpCutscene } from './NongTuiBurpCutscene';
import { NongTuiJoinCutscene } from './NongTuiJoinCutscene';
import { NongTuiSpitCutscene } from './NongTuiSpitCutscene';
import { LiveSubtitleBox } from './LiveSubtitleBox';
import { PixelAvatar } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';

interface InvestigationViewProps {
  activeCase: DetectiveCase;
  soundEnabled: boolean;
  ownedUpgrades: OfficeUpgradeId[];
  coffeeShieldAvailable: boolean;
  catHintAvailable: boolean;
  hasNongTuiMascot?: boolean;
  onUseCoffeeShield: () => void;
  onUseCatHint: () => void;
  onBackToBoard: () => void;
  tutorialStep?: number | null;
  onSetTutorialStep?: (step: number | null) => void;
  onCaseSolved: (
    caseItem: DetectiveCase,
    unlockedVocab: VocabNote[],
    earnedSkillXp: Partial<SkillXpMap>
  ) => void;
}

const EVIDENCE_ICON: Record<EvidenceChallenge['evidenceType'], string> = {
  email: 'mail',
  voicemail: 'mic',
  document: 'description',
  chat_log: 'chat',
  forensic_note: 'biotech',
  customs_form: 'local_shipping',
};

const WRONG_ANSWER_GUIDE: Record<EvidenceChallenge['skillFocus'], string> = {
  part_of_speech:
    'ยังไม่ถูกต้อง — Guide: ดูคำที่อยู่หน้าและหลังช่องว่าง (เช่น กริยา, คำนาม, คำคุณศัพท์ หรือบุพบท) แล้วเช็กว่าช่องว่างต้องการ Noun / Verb / Adj / Adv (-ly)',
  grammar:
    'ยังไม่ถูกต้อง — Guide: สังเกตคำบอกเวลาในประโยค (เช่น yesterday, by the time), โครงสร้าง Tense หรือคำบุพบทที่ใช้คู่กับคำข้างหน้า',
  vocabulary:
    'ยังไม่ถูกต้อง — Guide: อ่านบริบททั้งประโยค (ลองจิ้มคำศัพท์ที่ไม่คุ้นเพื่อดูคำแปล) แล้วเลือกคำที่ความหมายเข้ากับสถานการณ์ของหลักฐานที่สุด',
  reading:
    'ยังไม่ถูกต้อง — Guide: ลองอ่านข้อความหลักฐานอีกครั้ง (จิ้มคำศัพท์เพื่อดูคำแปลทีละคำได้) แล้วเทียบใจความสำคัญกับตัวเลือกดูครับ',
  listening_accent:
    'ยังไม่ถูกต้อง — Guide: กดปุ่ม "ฟังเสียง" อีกครั้ง (ปรับความเร็วเป็น 0.75x ช้าลงได้) แล้วจับใจความว่าผู้พูดกล่าวถึงใคร เวลาไหน หรือสั่งให้ทำอะไร',
};

export const InvestigationView: React.FC<InvestigationViewProps> = ({
  activeCase,
  soundEnabled,
  ownedUpgrades,
  coffeeShieldAvailable,
  catHintAvailable,
  hasNongTuiMascot = false,
  onUseCoffeeShield,
  onUseCatHint,
  onBackToBoard,
  tutorialStep = null,
  onSetTutorialStep,
  onCaseSolved,
}) => {
  const [solvedChallengeIds, setSolvedChallengeIds] = useState<string[]>([]);
  const [collectedChallengeIds, setCollectedChallengeIds] = useState<string[]>([]);
  const [unlockedHqIds, setUnlockedHqIds] = useState<string[]>([]);
  const [askedOptionIds, setAskedOptionIds] = useState<string[]>([]);
  const [selectedSuspectId, setSelectedSuspectId] = useState<string>(
    activeCase.suspects[0]?.id ?? ''
  );
  const [activeDialogue, setActiveDialogue] = useState<{
    suspectId: string;
    option: InterrogationOption;
    newlyUnlockedTitle?: string;
    newlyUnlockedHqTitle?: string;
  } | null>(null);
  const [showDialogueThai, setShowDialogueThai] = useState<boolean>(false);
  const [showQuestionThai, setShowQuestionThai] = useState<boolean>(false);
  const [audioNotice, setAudioNotice] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'interrogate' | 'evidence' | 'verdict'>('interrogate');
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [feedbackMap, setFeedbackMap] = useState<Record<string, 'correct' | 'wrong' | 'shielded'>>({});
  const [mistakeMap, setMistakeMap] = useState<Record<string, boolean>>({});
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, number[]>>({});
  const [earnedSkillXp, setEarnedSkillXp] = useState<Partial<SkillXpMap>>({});
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [activeWordIndex, setActiveWordIndex] = useState<number>(-1);
  const [showLiveSubtitles, setShowLiveSubtitles] = useState<boolean>(true);
  const [audioRate, setAudioRate] = useState<number>(0.95);
  const [showGrammarGuide, setShowGrammarGuide] = useState<boolean>(false);
  const [collapsedPostIts, setCollapsedPostIts] = useState<Record<string, boolean>>({});
  const [accusedSuspectId, setAccusedSuspectId] = useState<string | null>(null);
  const [verdictResult, setVerdictResult] = useState<'won' | 'lost' | null>(null);
  const [showArrestCutscene, setShowArrestCutscene] = useState(false);
  const [wrongAttemptsCount, setWrongAttemptsCount] = useState(0);
  const [showThreeMistakeWarning, setShowThreeMistakeWarning] = useState(false);
  const [warningShown, setWarningShown] = useState(false);
  const [eventChapter, setEventChapter] = useState<1 | 2 | 3>(1);
  const [unlockedChapter, setUnlockedChapter] = useState<1 | 2 | 3>(1);
  const [inspectedHotspots, setInspectedHotspots] = useState<string[]>([]);
  const [solvedMinigames, setSolvedMinigames] = useState<Record<1 | 2 | 3, boolean>>({
    1: false,
    2: false,
    3: false,
  });
  const [showNongTuiSpit, setShowNongTuiSpit] = useState(false);
  const [showNongTuiBurp, setShowNongTuiBurp] = useState(false);
  const [showNongTuiJoin, setShowNongTuiJoin] = useState(false);
  const [bridgeFromChapter, setBridgeFromChapter] = useState<1 | 2 | null>(null);
  const [wrongAccusedIds, setWrongAccusedIds] = useState<string[]>([]);
  const autoAdvanceTimerRef = useRef<number | null>(null);

  const clearAutoAdvance = () => {
    if (autoAdvanceTimerRef.current !== null) {
      window.clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearAutoAdvance();
      stopEvidenceAudio();
    };
  }, []);

  const cat = CATEGORY_META[activeCase.category];
  const allCluesFound = solvedChallengeIds.length === activeCase.challenges.length;
  const hasBookshelf = ownedUpgrades.includes('bookshelf');
  const visibleSuspects = activeCase.isEventCase
    ? eventChapter === 1
      ? activeCase.suspects.filter((s) => ['s-shiroko', 's-rita', 's-frame'].includes(s.id))
      : eventChapter === 2
      ? activeCase.suspects.filter((s) => ['s-conan', 's-ton', 's-nongtui'].includes(s.id))
      : activeCase.suspects
    : activeCase.suspects;

  const ch1HotspotsDone =
    !activeCase.isEventCase ||
    (activeCase.crimeSceneHotspots ?? [])
      .filter((h) => h.chapter === 1)
      .every((h) => inspectedHotspots.includes(h.id));
  const ch2HotspotsDone =
    !activeCase.isEventCase ||
    (activeCase.crimeSceneHotspots ?? [])
      .filter((h) => h.chapter === 2)
      .every((h) => inspectedHotspots.includes(h.id));
  const ch1SuspectsDone = ['shi-q1', 'rita-q1', 'frame-q1'].every((id) => askedOptionIds.includes(id));
  const ch2SuspectsDone = ['conan-q1', 'ton-q1', 'tui-q1'].every((id) => askedOptionIds.includes(id));
  const ch1ChallengesDone = ['evt1-c1', 'evt1-c2'].every((id) => solvedChallengeIds.includes(id));
  const ch2ChallengesDone = ['evt1-c3', 'evt1-c4'].every((id) => solvedChallengeIds.includes(id));
  const ch1Complete = ch1HotspotsDone && solvedMinigames[1] && ch1SuspectsDone && ch1ChallengesDone;
  const ch2Complete = ch2HotspotsDone && solvedMinigames[2] && ch2SuspectsDone && ch2ChallengesDone;
  const verdictLockedByChapter = Boolean(activeCase.isEventCase && unlockedChapter < 3);

  const selectedSuspect =
    visibleSuspects.find((s) => s.id === selectedSuspectId) ?? visibleSuspects[0];
  const collectedChallenges = activeCase.challenges.filter((c) =>
    collectedChallengeIds.includes(c.id)
  );
  const hqChallenges = activeCase.challenges.filter((c) => c.acquisitionSource === 'hq');
  const visibleHqChallenges = hqChallenges.filter(
    (c) => unlockedHqIds.includes(c.id) || collectedChallengeIds.includes(c.id)
  );

  const cycleAudioRate = () => {
    setAudioRate((r) => (r === 0.95 ? 0.85 : r === 0.85 ? 0.75 : 0.95));
  };

  const audioRateLabel =
    audioRate === 0.95 ? '1.0x ปกติ' : audioRate === 0.85 ? '0.85x ชัด' : '0.75x ช้า';

  const handlePlayDialogueAudio = (opt: InterrogationOption) => {
    clearAutoAdvance();
    const key = `dlg-${opt.id}`;
    if (speakingId === key) {
      stopEvidenceAudio();
      setSpeakingId(null);
      setActiveWordIndex(-1);
      return;
    }
    setSpeakingId(key);
    setActiveWordIndex(0);
    const ok = speakEvidenceAudio(
      opt.responseEnglish,
      opt.accent ?? 'US',
      audioRate,
      () => {
        setSpeakingId(null);
        setActiveWordIndex(-1);
      },
      selectedSuspect?.gender ?? 'neutral',
      (idx) => setActiveWordIndex(idx),
      selectedSuspect?.id
    );
    if (!ok) {
      setSpeakingId(null);
      setActiveWordIndex(-1);
      setAudioNotice(true);
    } else {
      setAudioNotice(false);
    }
  };

  const handleAskQuestion = (suspectId: string, opt: InterrogationOption) => {
    clearAutoAdvance();
    playPixelSfx('click', soundEnabled);

    const nextAskedIds = askedOptionIds.includes(opt.id)
      ? askedOptionIds
      : [...askedOptionIds, opt.id];
    setAskedOptionIds(nextAskedIds);

    let nextCollectedIds = [...collectedChallengeIds];
    let newlyUnlockedTitle: string | undefined;
    if (opt.unlocksChallengeId && !nextCollectedIds.includes(opt.unlocksChallengeId)) {
      nextCollectedIds = [...nextCollectedIds, opt.unlocksChallengeId];
      newlyUnlockedTitle = activeCase.challenges.find(
        (c) => c.id === opt.unlocksChallengeId
      )?.titleThai;
    }

    let newlyUnlockedHqTitle: string | undefined;
    if (opt.unlocksHqChallengeId) {
      if (!unlockedHqIds.includes(opt.unlocksHqChallengeId)) {
        setUnlockedHqIds((prev) => [...prev, opt.unlocksHqChallengeId!]);
      }
      if (!nextCollectedIds.includes(opt.unlocksHqChallengeId)) {
        nextCollectedIds = [...nextCollectedIds, opt.unlocksHqChallengeId];
        newlyUnlockedHqTitle = activeCase.challenges.find(
          (c) => c.id === opt.unlocksHqChallengeId
        )?.titleThai;
      }
    }

    setCollectedChallengeIds(nextCollectedIds);
    setShowDialogueThai(false);
    setActiveDialogue({
      suspectId,
      option: opt,
      newlyUnlockedTitle,
      newlyUnlockedHqTitle,
    });

    if (suspectId === 's-nongtui') {
      if (opt.id === 'tui-q2') {
        setShowNongTuiBurp(true);
      } else {
        setShowNongTuiSpit(true);
      }
      return;
    }

    // In multi-chapter Event Cases, never yank the player away with auto-jump timers
    if (activeCase.isEventCase) {
      return;
    }

    // Auto-advance pipeline:
    // 1) Finish all questions for current suspect before moving on
    // 2) Move to next unasked suspect (never skip anyone even if HQ already auto-collected)
    // 3) Only when ALL suspects are interviewed and all evidence collected -> jump to Evidence Locker
    const curIdx = activeCase.suspects.findIndex((s) => s.id === suspectId);
    const curOpts = activeCase.suspects[curIdx]?.interrogationOptions ?? [];
    const curDone = curOpts.every((o) => nextAskedIds.includes(o.id));
    if (!curDone) {
      return;
    }

    const visIdx = visibleSuspects.findIndex((s) => s.id === suspectId);
    const ordered =
      visIdx >= 0
        ? [...visibleSuspects.slice(visIdx + 1), ...visibleSuspects.slice(0, visIdx)]
        : visibleSuspects;
    const nextSuspect = ordered.find((s) =>
      (s.interrogationOptions ?? []).some((o) => !nextAskedIds.includes(o.id))
    );

    if (nextSuspect) {
      autoAdvanceTimerRef.current = window.setTimeout(() => {
        setSelectedSuspectId(nextSuspect.id);
        if (tutorialStep === 1) {
          onSetTutorialStep?.(2);
        }
      }, 1200);
      return;
    }

    if (nextCollectedIds.length >= activeCase.challenges.length) {
      autoAdvanceTimerRef.current = window.setTimeout(() => {
        setActiveTab('evidence');
        if (tutorialStep === 1 || tutorialStep === 2 || tutorialStep === 3) {
          onSetTutorialStep?.(4);
        }
      }, 1200);
    }
  };

  const handleRequestHqFile = (challengeId: string) => {
    if (collectedChallengeIds.includes(challengeId)) return;
    playPixelSfx('correct', soundEnabled);
    const nextCollectedCount = collectedChallengeIds.length + 1;
    setCollectedChallengeIds((prev) => [...prev, challengeId]);
    if (tutorialStep === 2 && nextCollectedCount >= activeCase.challenges.length) {
      onSetTutorialStep?.(3);
    }
  };

  const handlePlayAudio = (ch: EvidenceChallenge) => {
    if (!ch.audioScript) return;
    if (speakingId === ch.id) {
      stopEvidenceAudio();
      setSpeakingId(null);
      setActiveWordIndex(-1);
      return;
    }
    setSpeakingId(ch.id);
    setActiveWordIndex(0);
    const ok = speakEvidenceAudio(
      ch.audioScript,
      ch.accent ?? 'US',
      audioRate,
      () => {
        setSpeakingId(null);
        setActiveWordIndex(-1);
      },
      ch.voiceGender ?? 'neutral',
      (idx) => setActiveWordIndex(idx)
    );
    if (!ok) {
      setSpeakingId(null);
      setActiveWordIndex(-1);
      setAudioNotice(true);
    } else {
      setAudioNotice(false);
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
      const nextSolvedCount = solvedChallengeIds.length + 1;
      setSolvedChallengeIds((prev) => [...prev, ch.id]);

      const isFirstTry = !mistakeMap[ch.id];
      const skillGain = isFirstTry ? 40 : 25;
      setEarnedSkillXp((prev) => ({
        ...prev,
        [ch.skillFocus]: (prev[ch.skillFocus] ?? 0) + skillGain,
      }));
      if (nextSolvedCount >= activeCase.challenges.length) {
        clearAutoAdvance();
        autoAdvanceTimerRef.current = window.setTimeout(() => {
          setActiveTab('verdict');
          if (tutorialStep === 4 || tutorialStep === 5) {
            onSetTutorialStep?.(6);
          }
        }, 3500);
      }
    } else {
      playPixelSfx('wrong', soundEnabled);
      if (coffeeShieldAvailable && !mistakeMap[ch.id]) {
        onUseCoffeeShield();
        setFeedbackMap((prev) => ({ ...prev, [ch.id]: 'shielded' }));
      } else {
        setMistakeMap((prev) => ({ ...prev, [ch.id]: true }));
        setFeedbackMap((prev) => ({ ...prev, [ch.id]: 'wrong' }));
        const nextWrong = wrongAttemptsCount + 1;
        setWrongAttemptsCount(nextWrong);
        if (nextWrong >= 3 && !warningShown) {
          setWarningShown(true);
          setShowThreeMistakeWarning(true);
          if (hasNongTuiMascot) {
            const wrongIndices = [0, 1, 2, 3].filter(
              (i) => i !== ch.correctIndex && !(eliminatedMap[ch.id] ?? []).includes(i)
            );
            if (wrongIndices.length > 0) {
              setEliminatedMap((prev) => ({
                ...prev,
                [ch.id]: [...(prev[ch.id] ?? []), wrongIndices[0]],
              }));
            }
          }
        }
      }
    }
  };

  const handleAccuse = (suspectId: string) => {
    setAccusedSuspectId(suspectId);
    if (activeCase.forcedTwistEnding) {
      if (wrongAccusedIds.includes(suspectId)) return;
      const nextWrongAccused = [...wrongAccusedIds, suspectId];
      setWrongAccusedIds(nextWrongAccused);
      if (nextWrongAccused.length < 3) {
        playPixelSfx('wrong', soundEnabled);
        setVerdictResult('lost');
        return;
      }
      // 3rd wrong accusation -> Trigger the hilarious Poop & Flash Drive Twist Cutscene!
      playPixelSfx('case_win', soundEnabled);
      setVerdictResult('won');
      setShowArrestCutscene(true);
      const allVocab = activeCase.challenges.flatMap((c) => c.vocabNotes);
      onCaseSolved(activeCase, allVocab, earnedSkillXp);
      return;
    }

    if (suspectId === activeCase.culpritId) {
      playPixelSfx('case_win', soundEnabled);
      setVerdictResult('won');
      setShowArrestCutscene(true);
      const allVocab = activeCase.challenges.flatMap((c) => c.vocabNotes);
      onCaseSolved(activeCase, allVocab, earnedSkillXp);
    } else {
      playPixelSfx('wrong', soundEnabled);
      setVerdictResult('lost');
    }
  };

  if (bridgeFromChapter !== null) {
    const targetCh = (bridgeFromChapter + 1) as 2 | 3;
    return (
      <ChapterBridgeCutscene
        fromChapter={bridgeFromChapter}
        soundEnabled={soundEnabled}
        onFinish={() => {
          setBridgeFromChapter(null);
          setUnlockedChapter(targetCh);
          setEventChapter(targetCh);
          if (targetCh === 2) setSelectedSuspectId('s-conan');
          setActiveTab('interrogate');
        }}
      />
    );
  }

  if (showNongTuiSpit) {
    return (
      <NongTuiSpitCutscene
        soundEnabled={soundEnabled}
        onFinish={() => setShowNongTuiSpit(false)}
      />
    );
  }

  if (showNongTuiBurp) {
    return (
      <NongTuiBurpCutscene
        soundEnabled={soundEnabled}
        onFinish={() => setShowNongTuiBurp(false)}
      />
    );
  }

  if (showThreeMistakeWarning) {
    return (
      <CaseWarningCutscene
        caseItem={activeCase}
        soundEnabled={soundEnabled}
        hasNongTuiMascot={hasNongTuiMascot}
        onContinue={() => setShowThreeMistakeWarning(false)}
      />
    );
  }

  if (showNongTuiJoin) {
    return (
      <NongTuiJoinCutscene
        soundEnabled={soundEnabled}
        onFinish={() => setShowNongTuiJoin(false)}
      />
    );
  }

  if (showArrestCutscene) {
    const culprit =
      activeCase.suspects.find((s) => s.id === activeCase.culpritId) ?? activeCase.suspects[0];
    return (
      <CaseArrestCutscene
        caseItem={activeCase}
        culprit={culprit}
        soundEnabled={soundEnabled}
        onFinish={() => {
          setShowArrestCutscene(false);
          if (activeCase.id === 'event-case-01') {
            setShowNongTuiJoin(true);
          }
        }}
      />
    );
  }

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
          <PixelIcon name="arrow_back" size={16} /> กลับกระดานคดี
        </button>

        <div className="topbar-right-pills">
          {hasBookshelf && (
            <button
              type="button"
              className="pixel-btn pixel-btn-amber pixel-btn-sm"
              onClick={() => setShowGrammarGuide((s) => !s)}
            >
              <PixelIcon name="menu_book" size={16} />
              {showGrammarGuide ? 'ซ่อนคู่มือไวยากรณ์' : 'เปิดคู่มือไวยากรณ์ย่อ'}
            </button>
          )}
          <div className="clue-progress-pill">
            <PixelIcon name="search" size={16} /> หลักฐานที่ไขแล้ว: {solvedChallengeIds.length} / {activeCase.challenges.length}
          </div>
        </div>
      </div>

      {/* Bookshelf Perk: Quick Grammar Guide */}
      {hasBookshelf && showGrammarGuide && (
        <div className="pixel-panel grammar-guide-panel">
          <h4>
            <PixelIcon name="menu_book" size={18} /> คู่มือไวยากรณ์ย่อนักสืบ (จากชั้นหนังสือสำนักงาน)
          </h4>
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
        <p className="scene-loc">
          <PixelIcon name="location_on" size={16} /> สถานที่เกิดเหตุ: {activeCase.sceneLocation}
        </p>
        <p className="briefing-body">{activeCase.briefingThai}</p>
      </section>

      {/* Phase Navigation Tabs */}
      <nav className="phase-tabs-bar" aria-label="Investigation Phases">
        <button
          type="button"
          className={`phase-tab-btn ${activeTab === 'interrogate' ? 'phase-tab-active' : ''}`}
          onClick={() => {
            clearAutoAdvance();
            setActiveTab('interrogate');
          }}
        >
          <PixelIcon name="record_voice_over" size={16} /> 1. ห้องสอบสวน &amp; เบิก HQ ({collectedChallengeIds.length}/{activeCase.challenges.length})
        </button>
        <button
          type="button"
          className={`phase-tab-btn ${activeTab === 'evidence' ? 'phase-tab-active' : ''} ${
            tutorialStep === 3 ? 'tutorial-spotlight' : ''
          }`}
          onClick={() => {
            clearAutoAdvance();
            setActiveTab('evidence');
            if (tutorialStep === 3) onSetTutorialStep?.(4);
          }}
        >
          <PixelIcon name="folder_open" size={16} /> 2. โต๊ะตรวจหลักฐาน ({solvedChallengeIds.length}/{collectedChallengeIds.length})
        </button>
        <button
          type="button"
          disabled={verdictLockedByChapter}
          className={`phase-tab-btn ${activeTab === 'verdict' ? 'phase-tab-active' : ''} ${
            tutorialStep === 5 ? 'tutorial-spotlight' : ''
          }`}
          onClick={() => {
            if (verdictLockedByChapter) return;
            clearAutoAdvance();
            setActiveTab('verdict');
            if (tutorialStep === 5) onSetTutorialStep?.(6);
          }}
        >
          <PixelIcon name={verdictLockedByChapter ? 'lock' : 'gavel'} size={16} />{' '}
          {verdictLockedByChapter ? '3. ชี้ตัวคนร้าย (ปลดล็อกใน Ch.3)' : '3. สรุปสำนวน & ชี้ตัวคนร้าย'}
        </button>
      </nav>

      {/* Event Case 3-Chapter Switcher + Guided Checklist */}
      {activeCase.isEventCase && (
        <div className="pixel-panel" style={{ marginBottom: 12 }}>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center', marginBottom: 8 }}>
            <strong style={{ color: '#fde047', marginRight: 6 }}>
              <PixelIcon name="auto_stories" size={16} /> EVENT CHAPTERS:
            </strong>
            {([1, 2, 3] as const).map((chNum) => {
              const locked = chNum > unlockedChapter;
              return (
                <button
                  key={chNum}
                  type="button"
                  disabled={locked}
                  className={`pixel-btn pixel-btn-sm ${
                    locked ? 'pixel-btn-slate' : eventChapter === chNum ? 'pixel-btn-amber' : 'pixel-btn-primary'
                  }`}
                  onClick={() => {
                    playPixelSfx('click', soundEnabled);
                    setEventChapter(chNum);
                    setActiveTab('interrogate');
                    if (chNum === 2) setSelectedSuspectId('s-conan');
                    if (chNum === 1) setSelectedSuspectId('s-shiroko');
                  }}
                >
                  {locked ? `🔒 Chapter ${chNum}` : `Chapter ${chNum} (Day ${chNum})`}
                </button>
              );
            })}
            {eventChapter === 1 && ch1Complete && unlockedChapter < 2 && (
              <button
                type="button"
                className="pixel-btn pixel-btn-sm pixel-btn-green tutorial-spotlight"
                onClick={() => setBridgeFromChapter(1)}
              >
                จบบทที่ 1 → ไป Chapter 2!
              </button>
            )}
            {eventChapter === 2 && ch2Complete && unlockedChapter < 3 && (
              <button
                type="button"
                className="pixel-btn pixel-btn-sm pixel-btn-green tutorial-spotlight"
                onClick={() => setBridgeFromChapter(2)}
              >
                จบบทที่ 2 → ไป Chapter 3!
              </button>
            )}
          </div>
          <div className="event-checklist-grid" style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 4 }}>
            {eventChapter === 1 && (
              <>
                <span className={`cat-badge ${ch1HotspotsDone ? 'chk-done' : 'chk-todo'}`} style={{ backgroundColor: ch1HotspotsDone ? '#064e3b' : '#78350f', color: ch1HotspotsDone ? '#6ee7b7' : '#fef08a', borderColor: ch1HotspotsDone ? '#10b981' : '#f59e0b' }}>
                  {ch1HotspotsDone ? '✓' : '1.'} สำรวจห้อง VIP
                </span>
                <span className={`cat-badge ${solvedMinigames[1] ? 'chk-done' : 'chk-todo'}`} style={{ backgroundColor: solvedMinigames[1] ? '#064e3b' : '#78350f', color: solvedMinigames[1] ? '#6ee7b7' : '#fef08a', borderColor: solvedMinigames[1] ? '#10b981' : '#f59e0b' }}>
                  {solvedMinigames[1] ? '✓' : '2.'} จูน CCTV
                </span>
                <span className={`cat-badge ${ch1SuspectsDone ? 'chk-done' : 'chk-todo'}`} style={{ backgroundColor: ch1SuspectsDone ? '#064e3b' : '#78350f', color: ch1SuspectsDone ? '#6ee7b7' : '#fef08a', borderColor: ch1SuspectsDone ? '#10b981' : '#f59e0b' }}>
                  {ch1SuspectsDone ? '✓' : '3.'} สอบปากคำ Ch.1 (3 คน)
                </span>
                <span className={`cat-badge ${ch1ChallengesDone ? 'chk-done' : 'chk-todo'}`} style={{ backgroundColor: ch1ChallengesDone ? '#064e3b' : '#78350f', color: ch1ChallengesDone ? '#6ee7b7' : '#fef08a', borderColor: ch1ChallengesDone ? '#10b981' : '#f59e0b' }}>
                  {ch1ChallengesDone ? '✓' : '4.'} ไขหลักฐาน Ch.1 (แท็บ 2)
                </span>
              </>
            )}
            {eventChapter === 2 && (
              <>
                <span className="cat-badge" style={{ backgroundColor: ch2HotspotsDone ? '#064e3b' : '#78350f', color: ch2HotspotsDone ? '#6ee7b7' : '#fef08a', borderColor: ch2HotspotsDone ? '#10b981' : '#f59e0b' }}>
                  {ch2HotspotsDone ? '✓' : '1.'} สำรวจมุมน้องตุ้ย
                </span>
                <span className="cat-badge" style={{ backgroundColor: solvedMinigames[2] ? '#064e3b' : '#78350f', color: solvedMinigames[2] ? '#6ee7b7' : '#fef08a', borderColor: solvedMinigames[2] ? '#10b981' : '#f59e0b' }}>
                  {solvedMinigames[2] ? '✓' : '2.'} สแกน USB โคนัน
                </span>
                <span className="cat-badge" style={{ backgroundColor: ch2SuspectsDone ? '#064e3b' : '#78350f', color: ch2SuspectsDone ? '#6ee7b7' : '#fef08a', borderColor: ch2SuspectsDone ? '#10b981' : '#f59e0b' }}>
                  {ch2SuspectsDone ? '✓' : '3.'} สอบปากคำ Ch.2 (3 คน)
                </span>
                <span className="cat-badge" style={{ backgroundColor: ch2ChallengesDone ? '#064e3b' : '#78350f', color: ch2ChallengesDone ? '#6ee7b7' : '#fef08a', borderColor: ch2ChallengesDone ? '#10b981' : '#f59e0b' }}>
                  {ch2ChallengesDone ? '✓' : '4.'} ไขหลักฐาน Ch.2 (แท็บ 2)
                </span>
              </>
            )}
            {eventChapter === 3 && (
              <>
                <span className="cat-badge" style={{ backgroundColor: solvedMinigames[3] ? '#064e3b' : '#78350f', color: solvedMinigames[3] ? '#6ee7b7' : '#fef08a', borderColor: solvedMinigames[3] ? '#10b981' : '#f59e0b' }}>
                  {solvedMinigames[3] ? '✓' : '1.'} เรียงไทม์ไลน์ Ch.3
                </span>
                <span className="cat-badge" style={{ backgroundColor: allCluesFound ? '#064e3b' : '#78350f', color: allCluesFound ? '#6ee7b7' : '#fef08a', borderColor: allCluesFound ? '#10b981' : '#f59e0b' }}>
                  {allCluesFound ? '✓' : '2.'} ไขหลักฐานสุดท้าย (แท็บ 2)
                </span>
                <span className="cat-badge" style={{ backgroundColor: '#7f1d1d', color: '#fef08a', borderColor: '#ef4444' }}>
                  3. ไปแท็บ 3 ชี้ตัวคนร้าย!
                </span>
              </>
            )}
          </div>
        </div>
      )}

      {/* PHASE 1: Interrogation Room & HQ Request Desk */}
      {activeTab === 'interrogate' && (
        <section className="pixel-panel">
          {activeCase.isEventCase && activeCase.crimeSceneHotspots && (
            <CrimeSceneSearch
              hotspots={activeCase.crimeSceneHotspots}
              inspectedIds={inspectedHotspots}
              chapter={eventChapter}
              minigameSolved={solvedMinigames[eventChapter]}
              soundEnabled={soundEnabled}
              onInspectHotspot={(spot) => {
                setInspectedHotspots((p) => (p.includes(spot.id) ? p : [...p, spot.id]));
                if (spot.unlocksChallengeId) {
                  setCollectedChallengeIds((p) =>
                    p.includes(spot.unlocksChallengeId!) ? p : [...p, spot.unlocksChallengeId!]
                  );
                }
              }}
              onSolveMinigame={(ch) => setSolvedMinigames((p) => ({ ...p, [ch]: true }))}
            />
          )}
          <h3 className="section-heading">
            <PixelIcon name="record_voice_over" size={18} /> ห้องสอบปากคำผู้ต้องสงสัย (คลิกเลือกผู้ต้องสงสัยเพื่อซักถามและเก็บหลักฐาน)
          </h3>
          <div className="suspects-grid">
            {visibleSuspects.map((s) => {
              const opts = s.interrogationOptions ?? [];
              const askedCount = opts.filter((o) => askedOptionIds.includes(o.id)).length;
              const hasUnasked = askedCount < opts.length;
              const isSelected = selectedSuspect?.id === s.id;
              const isSpeakingThis = Boolean(
                activeDialogue &&
                  activeDialogue.suspectId === s.id &&
                  speakingId === `dlg-${activeDialogue.option.id}`
              );
              const bubbleLabel = isSpeakingThis
                ? s.id === 's-nongtui'
                  ? 'PTUI!'
                  : '♪'
                : hasUnasked
                ? '?'
                : '✓';
              const bubbleClass = isSpeakingThis
                ? 'expression-bubble expression-bubble-talk'
                : hasUnasked
                ? 'expression-bubble expression-bubble-ask'
                : 'expression-bubble expression-bubble-done';

              return (
                <button
                  key={s.id}
                  type="button"
                  className={`suspect-card suspect-card-interactive ${
                    isSelected ? 'suspect-card-selected' : ''
                  } ${
                    (tutorialStep === 1 || tutorialStep === 2) && hasUnasked && !isSelected
                      ? 'tutorial-spotlight'
                      : ''
                  }`}
                  onClick={() => {
                    clearAutoAdvance();
                    playPixelSfx('click', soundEnabled);
                    setSelectedSuspectId(s.id);
                    if (tutorialStep === 1) onSetTutorialStep?.(2);
                  }}
                >
                  <div className={`suspect-avatar-stage ${isSpeakingThis ? 'suspect-speaking' : 'suspect-idle'}`}>
                    <PixelAvatar avatarId={s.avatarId} size={96} />
                    <span className={bubbleClass}>{bubbleLabel}</span>
                  </div>
                  <div className="suspect-info">
                    <div className="suspect-name">{s.name}</div>
                    <div className="suspect-role">{s.role}</div>
                    <p className="suspect-alibi-th">"{s.alibiThai}"</p>
                    <p className="suspect-alibi-en">"{s.alibiEnglish}"</p>
                    <div className="suspect-ask-count">
                      <PixelIcon name="chat" size={14} /> ซักถามแล้ว: {askedCount} / {opts.length} คำถาม
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Suspect Interrogation Box */}
          {selectedSuspect && (
            <div className="interrogation-box">
              <div className="interrogation-header">
                <strong>
                  <PixelIcon name="record_voice_over" size={16} /> กำลังสอบปากคำ: {selectedSuspect.name} ({selectedSuspect.role})
                </strong>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="pixel-btn pixel-btn-sm pixel-btn-slate"
                    onClick={() => setShowQuestionThai((prev) => !prev)}
                  >
                    <PixelIcon name={showQuestionThai ? 'visibility_off' : 'translate'} size={14} />
                    {showQuestionThai ? 'ซ่อนคำแปลคำถาม' : 'แปลคำถาม'}
                  </button>
                  <span className="q-tone-badge">
                    จิ้มคำศัพท์เพื่อแปลทีละคำได้
                  </span>
                </div>
              </div>

              <div className="interrogation-questions-list">
                {(selectedSuspect.interrogationOptions ?? []).map((opt) => {
                  const isAsked = askedOptionIds.includes(opt.id);
                  return (
                    <div
                      key={opt.id}
                      className={`interrogation-q-btn interrogation-q-card ${
                        isAsked ? 'interrogation-q-asked' : ''
                      }`}
                    >
                      <div className="q-card-main">
                        <div className="q-en-text">
                          <InteractiveEnglishText
                            text={opt.questionEnglish}
                            accent={opt.accent ?? 'US'}
                            gender={selectedSuspect.gender ?? 'neutral'}
                          />
                        </div>
                        {showQuestionThai && opt.questionThai && (
                          <div className="q-thai-line">({opt.questionThai})</div>
                        )}
                      </div>
                      <div className="q-card-side">
                        {isAsked && (
                          <span className="q-asked-badge">
                            <PixelIcon name="check" size={14} /> ถามแล้ว
                          </span>
                        )}
                        <button
                          type="button"
                          className={`pixel-btn pixel-btn-sm pixel-btn-amber ${
                            tutorialStep === 2 && !isAsked ? 'tutorial-spotlight' : ''
                          }`}
                          onClick={() => handleAskQuestion(selectedSuspect.id, opt)}
                        >
                          ถาม →
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Suspect Dialogue Response */}
              {activeDialogue && activeDialogue.suspectId === selectedSuspect.id && (
                <div className="dialogue-response-box">
                  <div className="dialogue-speaker-row">
                    <strong>
                      <PixelIcon name="chat_bubble" size={16} /> คำให้การของ {selectedSuspect.name}:
                    </strong>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      <button
                        type="button"
                        className="pixel-btn pixel-btn-sm pixel-btn-slate"
                        onClick={() => setShowDialogueThai((prev) => !prev)}
                      >
                        <PixelIcon name={showDialogueThai ? 'visibility_off' : 'translate'} size={15} />
                        {showDialogueThai ? 'ซ่อนคำแปล' : 'แปลไทย'}
                      </button>
                      <button
                        type="button"
                        className="pixel-btn pixel-btn-sm pixel-btn-slate"
                        onClick={cycleAudioRate}
                      >
                        ความเร็ว: {audioRateLabel}
                      </button>
                      <button
                        type="button"
                        className="pixel-btn pixel-btn-sm pixel-btn-amber"
                        onClick={() => handlePlayDialogueAudio(activeDialogue.option)}
                      >
                        <PixelIcon
                          name={speakingId === `dlg-${activeDialogue.option.id}` ? 'stop' : 'volume_up'}
                          size={15}
                        />
                        {speakingId === `dlg-${activeDialogue.option.id}`
                          ? 'หยุดเสียง'
                          : `ฟังเสียง (${activeDialogue.option.accent ?? 'US'})`}
                      </button>
                    </div>
                  </div>
                  <p className="dialogue-en">
                    <InteractiveEnglishText
                      text={activeDialogue.option.responseEnglish}
                      accent={activeDialogue.option.accent ?? 'US'}
                      gender={selectedSuspect.gender ?? 'neutral'}
                    />
                  </p>
                  {speakingId === `dlg-${activeDialogue.option.id}` && showLiveSubtitles && (
                    <LiveSubtitleBox
                      text={activeDialogue.option.responseEnglish}
                      activeWordIndex={activeWordIndex}
                      isPlaying={true}
                    />
                  )}
                  {audioNotice && (
                    <p className="dialogue-th" style={{ color: '#fcd34d' }}>
                      * อุปกรณ์นี้ไม่รองรับเสียงสังเคราะห์ (TTS) สามารถกดจิ้มคำศัพท์เพื่อแปลหรืออ่านข้อความแทนได้ครับ
                    </p>
                  )}
                  {showDialogueThai && (
                    <p className="dialogue-th">({activeDialogue.option.responseThai})</p>
                  )}

                  {activeDialogue.newlyUnlockedTitle && (
                    <div className="unlock-toast">
                      <span>
                        <PixelIcon name="inventory_2" size={16} /> เก็บหลักฐานเข้าแฟ้มแล้ว:{' '}
                        <strong>{activeDialogue.newlyUnlockedTitle}</strong>
                      </span>
                      <button
                        type="button"
                        className="pixel-btn pixel-btn-sm pixel-btn-green"
                        onClick={() => setActiveTab('evidence')}
                      >
                        ไปตรวจหลักฐาน →
                      </button>
                    </div>
                  )}

                  {activeDialogue.newlyUnlockedHqTitle && (
                    <div className="unlock-toast unlock-toast-hq">
                      <span>
                        <PixelIcon name="account_balance" size={16} /> เบิกไฟล์จาก HQ อัตโนมัติแล้ว:{' '}
                        <strong>{activeDialogue.newlyUnlockedHqTitle}</strong>
                      </span>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Police HQ Evidence Request Desk */}
          <div className="hq-desk-panel">
            <div className="interrogation-header">
              <strong>
                <PixelIcon name="account_balance" size={16} /> โต๊ะขอเบิกหลักฐานจากกรมตำรวจ (Police HQ Requests)
              </strong>
              <span className="q-tone-badge">
                ปลดล็อกแล้ว {visibleHqChallenges.length} / {hqChallenges.length} รายการ
              </span>
            </div>

            {visibleHqChallenges.length === 0 ? (
              <p className="dialogue-th" style={{ margin: 0 }}>
                ยังไม่มีรายการเบิกจาก HQ — ลองสอบปากคำผู้ต้องสงสัยให้พูดถึงระบบ/รายงาน/กล้องวงจรปิดก่อนครับ
              </p>
            ) : (
              <div className="hq-requests-list">
                {visibleHqChallenges.map((hqCh) => {
                  const isCollected = collectedChallengeIds.includes(hqCh.id);
                  return (
                    <div key={hqCh.id} className="hq-request-row">
                      <div>
                        <strong>
                          <PixelIcon name={EVIDENCE_ICON[hqCh.evidenceType]} size={16} /> {hqCh.titleThai}
                        </strong>
                        <div className="dialogue-th" style={{ margin: 0, fontSize: '0.82rem' }}>
                          <PixelIcon name="account_balance" size={14} />{' '}
                          {(hqCh.acquisitionLabelThai ?? 'ไฟล์จากกรมตำรวจ (HQ)').replace(/^[🗣️🏛️]+\s*/u, '')}
                        </div>
                      </div>
                      {isCollected ? (
                        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                          <span className="hq-approved-stamp">
                            <PixelIcon name="verified" size={14} /> APPROVED
                          </span>
                          <button
                            type="button"
                            className="pixel-btn pixel-btn-sm pixel-btn-slate"
                            onClick={() => setActiveTab('evidence')}
                          >
                            เปิดตรวจ →
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          className={`pixel-btn pixel-btn-sm pixel-btn-amber ${
                            tutorialStep === 2 ? 'tutorial-spotlight' : ''
                          }`}
                          onClick={() => handleRequestHqFile(hqCh.id)}
                        >
                          <PixelIcon name="download" size={15} /> กดเบิกไฟล์จาก HQ
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      )}

      {/* PHASE 2: Evidence Locker & Challenges */}
      {activeTab === 'evidence' && (
        <section className="challenges-stack">
          <h3 className="section-heading light-heading">
            <PixelIcon name="folder_open" size={18} /> โต๊ะตรวจหลักฐาน & ความผิดปกติทางภาษา (เก็บแล้ว {collectedChallenges.length}/
            {activeCase.challenges.length} ชิ้น)
          </h3>

          {collectedChallenges.length === 0 ? (
            <div className="pixel-panel empty-locker-panel">
              <p>
                <PixelIcon name="inbox" size={18} /> ตอนนี้ยังไม่มีหลักฐานบนโต๊ะตรวจ — ต้องไปสอบปากคำผู้ต้องสงสัยเพื่อเก็บหลักฐานก่อนครับ!
              </p>
              <button
                type="button"
                className="pixel-btn pixel-btn-amber"
                onClick={() => setActiveTab('interrogate')}
              >
                <PixelIcon name="record_voice_over" size={16} /> ไปที่ห้องสอบสวน
              </button>
            </div>
          ) : (
            collectedChallenges.map((ch) => {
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
                      <PixelIcon name={EVIDENCE_ICON[ch.evidenceType]} size={18} /> {ch.titleThai}
                    </span>
                    <div className="evidence-tags">
                      {ch.acquisitionLabelThai && (
                        <span className="acquisition-badge">
                          <PixelIcon
                            name={ch.acquisitionSource === 'hq' ? 'account_balance' : 'record_voice_over'}
                            size={14}
                          />
                          {ch.acquisitionLabelThai.replace(/^[🗣️🏛️]+\s*/u, '')}
                        </span>
                      )}
                      {catHintAvailable && !isSolved && (
                        <button
                          type="button"
                          className="pixel-btn pixel-btn-sm pixel-btn-amber"
                          onClick={() => handleCatHint(ch)}
                        >
                          <PixelIcon name="pets" size={15} /> ใช้คำใบ้น้องแมว
                        </button>
                      )}
                      <span className="skill-tag">{skill.labelThai}</span>
                      {ch.toeicPart && <span className="part-tag">TOEIC Part {ch.toeicPart}</span>}
                    </div>
                  </div>

                  {/* Post-it Grammar / Tense Sticky Note */}
                  {ch.grammarPostIt && (
                    <div className="evidence-postit">
                      <div className="evidence-postit-head">
                        <span className="evidence-postit-title">
                          <span className="sticky-pin-dot" aria-hidden="true" />
                          <PixelIcon name="sticky_note_2" size={15} /> Post-it: {ch.grammarPostIt.title}
                        </span>
                        <button
                          type="button"
                          className="evidence-postit-toggle"
                          onClick={() =>
                            setCollapsedPostIts((prev) => ({
                              ...prev,
                              [ch.id]: !prev[ch.id],
                            }))
                          }
                        >
                          {collapsedPostIts[ch.id] ? 'เปิดดูโครงสร้าง' : 'พับเก็บ'}
                        </button>
                      </div>
                      {!collapsedPostIts[ch.id] && (
                        <div className="evidence-postit-body">
                          <div>
                            <strong>โครงสร้าง:</strong> {ch.grammarPostIt.structure}
                          </div>
                          <div>
                            <strong>จุดสังเกต:</strong> {ch.grammarPostIt.signalWords}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Audio Player for Listening Challenges */}
                  {ch.audioScript && (
                    <div className="audio-player-box">
                      <div className="audio-controls">
                        <button
                          type="button"
                          className="pixel-btn pixel-btn-amber"
                          onClick={() => handlePlayAudio(ch)}
                        >
                          <PixelIcon name={speakingId === ch.id ? 'stop' : 'play_arrow'} size={16} />
                          {speakingId === ch.id
                            ? 'หยุดเสียง'
                            : `ฟังเสียง (${ch.accent ?? 'US'} Accent)`}
                        </button>
                        <button
                          type="button"
                          className="pixel-btn pixel-btn-sm pixel-btn-slate"
                          onClick={cycleAudioRate}
                        >
                          ความเร็ว: {audioRateLabel}
                        </button>
                        <button
                          type="button"
                          className="pixel-btn pixel-btn-sm pixel-btn-slate"
                          onClick={() => setShowLiveSubtitles((s) => !s)}
                        >
                          <PixelIcon name="subtitles" size={14} />
                          ซับทีละคำ: {showLiveSubtitles ? 'เปิด' : 'ปิด'}
                        </button>
                        <span className="q-tone-badge">แนะนำเปิดเสียงเพื่อฝึกฟัง</span>
                      </div>
                      {speakingId === ch.id && showLiveSubtitles && (
                        <LiveSubtitleBox
                          text={ch.audioScript}
                          activeWordIndex={activeWordIndex}
                          isPlaying={true}
                        />
                      )}
                      {isSolved && (
                        <div className="transcript-reveal">
                          <strong>
                            <PixelIcon name="subtitles" size={15} /> สคริปต์เสียง (Transcript):
                          </strong>{' '}
                          "{ch.audioScript}"
                        </div>
                      )}
                    </div>
                  )}

                  <pre className="evidence-doc-box">
                    <InteractiveEnglishText
                      text={ch.evidenceText}
                      extraVocab={ch.vocabNotes}
                      accent={ch.accent ?? 'US'}
                      gender={ch.voiceGender ?? 'neutral'}
                    />
                  </pre>

                  <p className="challenge-prompt">{ch.promptThai}</p>

                  <div className={`options-grid ${tutorialStep === 4 && !isSolved ? 'tutorial-spotlight' : ''}`}>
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
                          {isCorrectOption && (
                            <span className="opt-status-icon opt-status-ok">
                              <PixelIcon name="check_circle" size={16} /> ถูกต้อง!
                            </span>
                          )}
                          {isWrongChoice && (
                            <span className="opt-status-icon opt-status-no">
                              <PixelIcon name="cancel" size={16} /> ยังไม่ถูก
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {feedback === 'shielded' && !isSolved && (
                    <div className="feedback-banner feedback-shield">
                      <PixelIcon name="coffee" size={16} /> <strong>กาแฟช่วยชีวิต!</strong> เครื่องชงกาแฟดูดซับความผิดพลาดให้ฟรี 1 ครั้ง/วัน —
                      คุณยังได้โบนัส First-Try (+40 Skill EXP) อยู่ถ้าตอบถูกในครั้งถัดไป!
                    </div>
                  )}

                  {feedback === 'wrong' && !isSolved && (
                    <div className="feedback-banner feedback-wrong">
                      <PixelIcon name="cancel" size={16} /> {WRONG_ANSWER_GUIDE[ch.skillFocus]}
                    </div>
                  )}

                  {isSolved && (
                    <div className="feedback-banner feedback-correct">
                      <div className="clue-unlocked-line">
                        <PixelIcon name="lock_open" size={16} /> <strong>เบาะแสที่ปลดล็อก:</strong> {ch.clueUnlockedThai}{' '}
                        <span className="skill-gain-badge">
                          (+{!mistakeMap[ch.id] ? '40 First-Try!' : '25'} {skill.shortTag} EXP)
                        </span>
                      </div>
                      <div className="thai-explain-card">
                        <div className="thai-explain-head">
                          <PixelIcon name="lightbulb" size={15} /> คำอธิบายภาษาอังกฤษ
                        </div>
                        <p className="thai-explain-body">{ch.thaiExplanation}</p>
                      </div>
                      <div className="vocab-inline-row">
                        {ch.vocabNotes.map((v) => (
                          <span key={v.word} className="vocab-chip">
                            <strong>{v.word}</strong> ({v.pos}): {v.meaningThai}
                          </span>
                        ))}
                      </div>
                      {allCluesFound && (
                        <div style={{ marginTop: 10 }}>
                          <button
                            type="button"
                            className="pixel-btn pixel-btn-sm pixel-btn-amber"
                            onClick={() => {
                              clearAutoAdvance();
                              setActiveTab('verdict');
                              if (tutorialStep === 4 || tutorialStep === 5) {
                                onSetTutorialStep?.(6);
                              }
                            }}
                          >
                            <PixelIcon name="gavel" size={15} /> ไปหน้าสรุป & ชี้ตัวคนร้ายเลย →
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })
          )}

          {activeCase.isEventCase && eventChapter === 1 && ch1Complete && unlockedChapter < 2 && (
            <div className="pixel-panel" style={{ textAlign: 'center', borderColor: '#10b981', background: '#064e3b' }}>
              <p style={{ margin: '0 0 8px', color: '#fef08a', fontWeight: 700 }}>
                ✓ ภารกิจ Chapter 1 ครบสมบูรณ์แล้ว!
              </p>
              <button
                type="button"
                className="pixel-btn pixel-btn-amber tutorial-spotlight"
                onClick={() => setBridgeFromChapter(1)}
              >
                จบบทที่ 1 → ไป Chapter 2 ทันที!
              </button>
            </div>
          )}

          {activeCase.isEventCase && eventChapter === 2 && ch2Complete && unlockedChapter < 3 && (
            <div className="pixel-panel" style={{ textAlign: 'center', borderColor: '#10b981', background: '#064e3b' }}>
              <p style={{ margin: '0 0 8px', color: '#fef08a', fontWeight: 700 }}>
                ✓ ภารกิจ Chapter 2 ครบสมบูรณ์แล้ว!
              </p>
              <button
                type="button"
                className="pixel-btn pixel-btn-amber tutorial-spotlight"
                onClick={() => setBridgeFromChapter(2)}
              >
                จบบทที่ 2 → ไป Chapter 3 ทันที!
              </button>
            </div>
          )}

          {collectedChallenges.length > 0 &&
            collectedChallenges.length < activeCase.challenges.length && (
              <div className="pixel-panel" style={{ textAlign: 'center' }}>
                <p style={{ marginTop: 0 }}>
                  <PixelIcon name="lightbulb" size={16} /> ยังมีหลักฐานที่ยังไม่ได้เก็บอีก{' '}
                  {activeCase.challenges.length - collectedChallenges.length} ชิ้น
                  — กลับไปสอบปากคำผู้ต้องสงสัยหรือเบิกไฟล์ HQ เพิ่มได้ครับ
                </p>
                <button
                  type="button"
                  className="pixel-btn pixel-btn-amber"
                  onClick={() => setActiveTab('interrogate')}
                >
                  <PixelIcon name="record_voice_over" size={16} /> กลับไปห้องสอบสวน
                </button>
              </div>
            )}
        </section>
      )}

      {/* PHASE 3: Final Verdict / Accusation */}
      {activeTab === 'verdict' && (
        <section className="pixel-panel verdict-panel">
          <h3 className="section-heading">
            <PixelIcon name="gavel" size={18} /> สรุปสำนวน & ชี้ตัวคนร้าย (Final Deduction)
          </h3>
          {!allCluesFound && (
            <p className="warning-note">
              <PixelIcon name="warning" size={16} /> แนะนำให้เก็บและไขหลักฐานให้ครบทั้ง {activeCase.challenges.length} ชิ้นก่อนชี้ตัวคนร้าย
              เพื่อความแม่นยำครับ!
            </p>
          )}

          {/* Reviewed Evidence & Unlocked Clues Summary */}
          <div className={`verdict-clues-summary ${tutorialStep === 6 ? 'tutorial-spotlight' : ''}`}>
            <h4 className="verdict-subhead">
              <PixelIcon name="fact_check" size={16} /> หลักฐานที่ตรวจผ่านแล้ว ({solvedChallengeIds.length} / {activeCase.challenges.length})
            </h4>
            {solvedChallengeIds.length === 0 ? (
              <p className="dialogue-th" style={{ margin: 0 }}>
                ยังไม่มีหลักฐานที่ตรวจผ่าน — ไปที่แท็บ &quot;2. โต๊ะตรวจหลักฐาน&quot; เพื่อไขปริศนาหลักฐานก่อนครับ
              </p>
            ) : (
              <div className="verdict-clues-list">
                {activeCase.challenges
                  .filter((ch) => solvedChallengeIds.includes(ch.id))
                  .map((ch) => (
                    <div key={ch.id} className="verdict-clue-card">
                      <div className="verdict-clue-top">
                        <strong>
                          <PixelIcon name={EVIDENCE_ICON[ch.evidenceType]} size={16} /> {ch.titleThai}
                        </strong>
                        {ch.acquisitionLabelThai && (
                          <span className="acquisition-badge">
                            <PixelIcon
                              name={ch.acquisitionSource === 'hq' ? 'account_balance' : 'record_voice_over'}
                              size={14}
                            />
                            {ch.acquisitionLabelThai.replace(/^[🗣️🏛️]+\s*/u, '')}
                          </span>
                        )}
                      </div>
                      <div className="verdict-clue-text">
                        <PixelIcon name="lock_open" size={15} /> {ch.clueUnlockedThai}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

          {/* Quick Suspect Alibi Cross-Reference */}
          <div className="verdict-suspects-ref">
            <h4 className="verdict-subhead">
              <PixelIcon name="badge" size={16} /> เทียบคำอ้าง (Alibis) ของผู้ต้องสงสัย
            </h4>
            <div className="verdict-alibi-grid">
              {activeCase.suspects.map((s) => (
                <div key={s.id} className="verdict-alibi-item">
                  <strong>{s.name}</strong> <span className="q-tone-badge">{s.role}</span>
                  <div className="verdict-alibi-text">&quot;{s.alibiThai}&quot;</div>
                </div>
              ))}
            </div>
          </div>

          <div className="accuse-buttons-row">
            {activeCase.suspects
              .filter((s) => !(activeCase.forcedTwistEnding && s.id === 's-nongtui'))
              .map((s) => {
                const isAlreadyEliminated = wrongAccusedIds.includes(s.id);
                return (
                  <button
                    key={s.id}
                    type="button"
                    disabled={verdictResult === 'won' || isAlreadyEliminated}
                    className={`pixel-btn accuse-btn ${
                      accusedSuspectId === s.id && verdictResult === 'won'
                        ? 'pixel-btn-green'
                        : isAlreadyEliminated || (accusedSuspectId === s.id && verdictResult === 'lost')
                        ? 'pixel-btn-red'
                        : 'pixel-btn-primary'
                    }`}
                    onClick={() => handleAccuse(s.id)}
                  >
                    <PixelIcon name={isAlreadyEliminated ? 'check_circle' : 'person_search'} size={16} />{' '}
                    {isAlreadyEliminated
                      ? `✓ ${s.name} (เคลียร์อัลลิไบแล้ว)`
                      : activeCase.forcedTwistEnding
                      ? `ตรวจสอบอัลลิไบ: ${s.name}`
                      : `ชี้ตัว: ${s.name}`}
                  </button>
                );
              })}
          </div>

          {verdictResult === 'lost' && (
            <div className="feedback-banner feedback-wrong">
              <PixelIcon name={activeCase.forcedTwistEnding ? 'fact_check' : 'report'} size={16} />{' '}
              {activeCase.forcedTwistEnding
                ? `เคลียร์พยานแล้ว! คนนี้มีอัลลิไบยืนยันความบริสุทธิ์ — ตัดผู้ต้องสงสัยที่เหลืออีก ${3 - wrongAccusedIds.length} คนเพื่อพิสูจน์ว่าไม่มีคนร้าย!`
                : 'ยังไม่ใช่คนร้ายตัวจริง! ลองอ่านเบาะแสที่ปลดล็อกได้อีกครั้งแล้วเลือกใหม่ครับ'}
            </div>
          )}

          {verdictResult === 'won' && (
            <div className="verdict-win-box" style={{ animation: 'optionPop 0.3s ease-out' }}>
              <div className="case-closed-stamp">CASE CLOSED ★</div>
              <h4>
                <PixelIcon name="celebration" size={20} />{' '}
                {activeCase.forcedTwistEnding
                  ? 'ปิดคดีอีเวนต์สำเร็จ! ไขความจริงแฟลชไดร์ฟพันล้านแล้ว!'
                  : 'ปิดคดีสำเร็จ! จับกุมคนร้ายได้ถูกต้อง!'}
              </h4>
              <p>{activeCase.verdictSummaryThai}</p>
              <div className="reward-summary">
                ได้รับรางวัล: <PixelIcon name="payments" size={16} /> +${activeCase.rewardCash.toLocaleString()} |{' '}
                <PixelIcon name="star" size={16} filled /> +{activeCase.rewardXp} XP
              </div>
              <button type="button" className="pixel-btn pixel-btn-amber" onClick={onBackToBoard}>
                <PixelIcon name="push_pin" size={16} /> กลับไปที่กระดานคดี
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
