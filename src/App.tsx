import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { CaseBoard, type BoardDrawerTab } from './components/CaseBoard';
import { ChiefCoachBar } from './components/ChiefCoachBar';
import { PixelAvatar } from './components/PixelAvatar';
import { PixelIcon } from './components/PixelIcon';
import { PixelSceneBanner } from './components/PixelSceneBanner';
import { TitleScreen } from './components/TitleScreen';

const CaseIntroCutscene = lazy(() =>
  import('./components/CaseIntroCutscene').then((m) => ({ default: m.CaseIntroCutscene }))
);
const CutscenePreviewStudio = lazy(() =>
  import('./components/CutscenePreviewStudio').then((m) => ({ default: m.CutscenePreviewStudio }))
);
const InvestigationView = lazy(() =>
  import('./components/InvestigationView').then((m) => ({ default: m.InvestigationView }))
);
const SkillTutoringModal = lazy(() =>
  import('./components/SkillTutoringModal').then((m) => ({ default: m.SkillTutoringModal }))
);
import { ALL_CASES, EVENT_CASE_01, pickDailyBoardCases } from './data/cases';
import { getRankInfo } from './data/officeUpgrades';
import type {
  DeskItemId,
  DeskSlotId,
  DeskStationItem,
  DetectiveCase,
  DetectiveOutfit,
  EnglishSkillFocus,
  OfficeUpgrade,
  PlayerProgress,
  SkillXpMap,
  VocabNote,
} from './types/game';
import { playPixelSfx, startDetectiveBgm, stopDetectiveBgm } from './utils/audio';

const STORAGE_KEY = 'special_detective_progress_v1';

const DEFAULT_SKILL_XP: SkillXpMap = {
  part_of_speech: 0,
  grammar: 0,
  vocabulary: 0,
  listening_accent: 0,
  reading: 0,
};

function createFreshProgress(soundEnabled = true): PlayerProgress {
  const initialDaily = pickDailyBoardCases(1, [], 3, 2);
  return {
    day: 1,
    xp: 0,
    cash: 500,
    skillXp: { ...DEFAULT_SKILL_XP },
    ownedUpgrades: [],
    ownedOutfits: ['classic'],
    equippedOutfit: 'classic',
    ownedDeskItems: [],
    placedDeskSlots: {},
    coffeeShieldUsedDay: 0,
    catHintUsedDay: -1,
    solvedCaseIds: [],
    dailyBoardCaseIds: initialDaily,
    encounteredCaseIds: initialDaily,
    savedVocab: [],
    soundEnabled,
  };
}

function getInitialProgress(): PlayerProgress {
  if (typeof window !== 'undefined') {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as Partial<PlayerProgress>;
        const dailyIds = parsed.dailyBoardCaseIds ?? pickDailyBoardCases(1, []);
        const solvedIds = parsed.solvedCaseIds ?? [];
        const encountered = Array.from(
          new Set([...(parsed.encounteredCaseIds ?? []), ...dailyIds, ...solvedIds])
        );
        return {
          day: parsed.day ?? 1,
          xp: parsed.xp ?? 0,
          cash: parsed.cash ?? 500,
          skillXp: { ...DEFAULT_SKILL_XP, ...(parsed.skillXp ?? {}) },
          ownedUpgrades: parsed.ownedUpgrades ?? [],
          ownedOutfits: parsed.ownedOutfits ?? ['classic'],
          equippedOutfit: parsed.equippedOutfit ?? 'classic',
          ownedDeskItems: parsed.ownedDeskItems ?? [],
          placedDeskSlots: parsed.placedDeskSlots ?? {},
          coffeeShieldUsedDay: parsed.coffeeShieldUsedDay ?? 0,
          catHintUsedDay: parsed.catHintUsedDay ?? -1,
          solvedCaseIds: solvedIds,
          dailyBoardCaseIds: dailyIds,
          encounteredCaseIds: encountered,
          savedVocab: parsed.savedVocab ?? [],
          soundEnabled: parsed.soundEnabled ?? true,
        };
      } catch {
        // Fallback to fresh state
      }
    }
  }
  return createFreshProgress();
}

export function App() {
  const [progress, setProgress] = useState<PlayerProgress>(getInitialProgress);
  const [showTitleScreen, setShowTitleScreen] = useState<boolean>(true);
  const [tutorialStep, setTutorialStep] = useState<number | null>(null);
  const [activeCaseId, setActiveCaseId] = useState<string | null>(null);
  const [pendingCutsceneCaseId, setPendingCutsceneCaseId] = useState<string | null>(null);
  const [activeDrawer, setActiveDrawer] = useState<BoardDrawerTab>('none');
  const [showHelpModal, setShowHelpModal] = useState<boolean>(false);
  const [showTutorModal, setShowTutorModal] = useState<boolean>(false);
  const [showHotlineModal, setShowHotlineModal] = useState<boolean>(false);
  const [bgmEnabled, setBgmEnabled] = useState<boolean>(true);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    if (!showTitleScreen && bgmEnabled) {
      startDetectiveBgm();
    } else {
      stopDetectiveBgm();
    }
    return () => stopDetectiveBgm();
  }, [showTitleScreen, bgmEnabled]);

  const { current: currentRank } = useMemo(() => getRankInfo(progress.xp), [progress.xp]);

  const dailyCases = useMemo(() => {
    return progress.dailyBoardCaseIds
      .map((id) => ALL_CASES.find((c) => c.id === id))
      .filter((c): c is DetectiveCase => Boolean(c));
  }, [progress.dailyBoardCaseIds]);

  const coldCases = useMemo(() => {
    return progress.encounteredCaseIds
      .filter(
        (id) =>
          !progress.solvedCaseIds.includes(id) &&
          !progress.dailyBoardCaseIds.includes(id)
      )
      .map((id) => ALL_CASES.find((c) => c.id === id))
      .filter((c): c is DetectiveCase => Boolean(c));
  }, [progress.encounteredCaseIds, progress.solvedCaseIds, progress.dailyBoardCaseIds]);

  const closedCases = useMemo(() => {
    return progress.solvedCaseIds
      .map((id) => ALL_CASES.find((c) => c.id === id))
      .filter((c): c is DetectiveCase => Boolean(c));
  }, [progress.solvedCaseIds]);

  const activeCase = useMemo(() => {
    if (!activeCaseId) return null;
    return [...ALL_CASES, EVENT_CASE_01].find((c) => c.id === activeCaseId) ?? null;
  }, [activeCaseId]);

  const hasEventCall = !progress.solvedCaseIds.includes(EVENT_CASE_01.id);

  const coffeeShieldAvailable =
    progress.ownedUpgrades.includes('coffee_machine') &&
    progress.coffeeShieldUsedDay !== progress.day;

  const catHintAvailable =
    progress.ownedUpgrades.includes('office_cat') &&
    progress.day - progress.catHintUsedDay >= 2;

  const handleNextDay = () => {
    playPixelSfx('new_day', progress.soundEnabled);
    setProgress((prev) => {
      const nextDay = prev.day + 1;
      const count = prev.ownedUpgrades.includes('big_board') ? 4 : 3;
      const rank = getRankInfo(prev.xp).current;
      const nextBoard = pickDailyBoardCases(
        nextDay,
        prev.solvedCaseIds,
        count,
        rank.maxDifficulty
      );
      return {
        ...prev,
        day: nextDay,
        dailyBoardCaseIds: nextBoard,
        encounteredCaseIds: Array.from(
          new Set([...prev.encounteredCaseIds, ...prev.dailyBoardCaseIds, ...nextBoard])
        ),
      };
    });
  };

  const handleBuyUpgrade = (upgrade: OfficeUpgrade) => {
    setProgress((prev) => {
      if (prev.ownedUpgrades.includes(upgrade.id) || prev.cash < upgrade.price) {
        return prev;
      }
      playPixelSfx('case_win', prev.soundEnabled);
      const nextUpgrades = [...prev.ownedUpgrades, upgrade.id];
      const count = nextUpgrades.includes('big_board') ? 4 : 3;
      const rank = getRankInfo(prev.xp).current;
      const nextBoard =
        upgrade.id === 'big_board'
          ? pickDailyBoardCases(prev.day, prev.solvedCaseIds, count, rank.maxDifficulty)
          : prev.dailyBoardCaseIds;

      return {
        ...prev,
        cash: prev.cash - upgrade.price,
        ownedUpgrades: nextUpgrades,
        dailyBoardCaseIds: nextBoard,
      };
    });
  };

  const handleBuyOrEquipOutfit = (outfit: DetectiveOutfit) => {
    const owned = progress.ownedOutfits ?? ['classic'];
    if (owned.includes(outfit.id)) {
      playPixelSfx('click', progress.soundEnabled);
      setProgress((prev) => ({ ...prev, equippedOutfit: outfit.id }));
      return;
    }
    if (progress.cash < outfit.price) return;
    playPixelSfx('correct', progress.soundEnabled);
    setProgress((prev) => ({
      ...prev,
      cash: prev.cash - outfit.price,
      ownedOutfits: [...(prev.ownedOutfits ?? ['classic']), outfit.id],
      equippedOutfit: outfit.id,
    }));
  };

  const handleBuyDeskItem = (item: DeskStationItem) => {
    const owned = progress.ownedDeskItems ?? [];
    if (owned.includes(item.id) || progress.cash < item.price) return;
    playPixelSfx('correct', progress.soundEnabled);
    setProgress((prev) => {
      const nextPlaced = { ...(prev.placedDeskSlots ?? {}) };
      const freeSlot = (['left', 'center', 'right'] as DeskSlotId[]).find((s) => !nextPlaced[s]);
      if (freeSlot) nextPlaced[freeSlot] = item.id;
      return {
        ...prev,
        cash: prev.cash - item.price,
        ownedDeskItems: [...(prev.ownedDeskItems ?? []), item.id],
        placedDeskSlots: nextPlaced,
      };
    });
  };

  const handlePlaceDeskItem = (slot: DeskSlotId, itemId: DeskItemId | null) => {
    playPixelSfx('click', progress.soundEnabled);
    setProgress((prev) => {
      const nextPlaced = { ...(prev.placedDeskSlots ?? {}) };
      if (itemId) {
        (['left', 'center', 'right'] as DeskSlotId[]).forEach((s) => {
          if (nextPlaced[s] === itemId) delete nextPlaced[s];
        });
        nextPlaced[slot] = itemId;
      } else {
        delete nextPlaced[slot];
      }
      return { ...prev, placedDeskSlots: nextPlaced };
    });
  };

  const handleGainSkillXp = (skill: EnglishSkillFocus, amount: number) => {
    setProgress((prev) => ({
      ...prev,
      xp: prev.xp + amount,
      skillXp: {
        ...prev.skillXp,
        [skill]: (prev.skillXp[skill] ?? 0) + amount,
      },
    }));
  };

  const handleCaseSolved = (
    caseItem: DetectiveCase,
    unlockedVocab: VocabNote[],
    earnedSkillXp: Partial<SkillXpMap>
  ) => {
    setProgress((prev) => {
      const alreadySolved = prev.solvedCaseIds.includes(caseItem.id);
      const existingWords = new Set(prev.savedVocab.map((v) => v.word));
      const newVocab = unlockedVocab.filter((v) => !existingWords.has(v.word));

      const rank = getRankInfo(prev.xp).current;
      const lampMultiplier = prev.ownedUpgrades.includes('brass_lamp') ? 1.1 : 1.0;
      const xpGain = alreadySolved ? 0 : Math.round(caseItem.rewardXp * lampMultiplier);
      const cashGain = alreadySolved
        ? 0
        : Math.round(caseItem.rewardCash * (1 + rank.cashBonusPercent / 100));

      const nextSkillXp: SkillXpMap = { ...prev.skillXp };
      (Object.keys(earnedSkillXp) as (keyof SkillXpMap)[]).forEach((k) => {
        nextSkillXp[k] = (nextSkillXp[k] ?? 0) + (earnedSkillXp[k] ?? 0);
      });

      const isEventBonus = caseItem.id === EVENT_CASE_01.id && !alreadySolved;
      return {
        ...prev,
        xp: prev.xp + xpGain,
        cash: prev.cash + cashGain,
        skillXp: nextSkillXp,
        hasNongTuiMascot: prev.hasNongTuiMascot || isEventBonus,
        solvedCaseIds: alreadySolved ? prev.solvedCaseIds : [...prev.solvedCaseIds, caseItem.id],
        savedVocab: [...prev.savedVocab, ...newVocab],
      };
    });
  };

  if (import.meta.env.DEV && window.location.search.includes('preview=cutscenes')) {
    return (
      <Suspense fallback={<div className="game-shell" style={{ padding: 24, textAlign: 'center', color: '#fde047' }}>กำลังโหลด Preview...</div>}>
        <CutscenePreviewStudio />
      </Suspense>
    );
  }

  if (showTitleScreen) {
    return (
      <TitleScreen
        day={progress.day}
        xp={progress.xp}
        solvedCount={progress.solvedCaseIds.length}
        totalCases={ALL_CASES.length}
        ownedUpgrades={progress.ownedUpgrades}
        soundEnabled={progress.soundEnabled}
        onStartOrContinue={() => {
          setShowTitleScreen(false);
          setTutorialStep(activeCaseId ? 1 : 0);
        }}
        onNewGame={() => {
          setProgress((prev) => createFreshProgress(prev.soundEnabled));
          setActiveCaseId(null);
          setActiveDrawer('none');
          setShowTitleScreen(false);
          setTutorialStep(0);
        }}
      />
    );
  }

  return (
    <div className="game-shell">
      <header className="game-header pixel-panel">
        <PixelSceneBanner
          ownedUpgrades={progress.ownedUpgrades}
          placedDeskSlots={progress.placedDeskSlots}
          hasNongTuiMascot={Boolean(progress.hasNongTuiMascot)}
          hasEventCall={hasEventCall}
          onAnswerPhone={() => {
            playPixelSfx('new_day', progress.soundEnabled);
            setShowHotlineModal(true);
          }}
        />
        <div className="hud-bar">
          <div className="hud-player">
            <PixelAvatar avatarId="detective" size={76} outfitId={progress.equippedOutfit} />
            <div>
              <h1 className="game-title">SPECIAL CASE DETECTIVE</h1>
              <div className="rank-label">
                <PixelIcon name="military_tech" size={18} /> Lv.{currentRank.level} {currentRank.title} ({currentRank.titleThai})
              </div>
            </div>
          </div>

          <div className="hud-stats">
            <div className="stat-box">
              <PixelIcon name="calendar_today" size={16} /> DAY {progress.day}
            </div>
            <div className="stat-box">
              <PixelIcon name="payments" size={16} /> ${progress.cash.toLocaleString()}
            </div>
            <div className="stat-box">
              <PixelIcon name="star" size={16} filled /> {progress.xp} XP
            </div>
            <div className="stat-box">
              <PixelIcon name="folder_open" size={16} /> ปิดคดี {progress.solvedCaseIds.length}/{ALL_CASES.length}
            </div>
            <button
              type="button"
              className="pixel-btn pixel-btn-sm pixel-btn-slate"
              onClick={() =>
                setProgress((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }))
              }
            >
              <PixelIcon name={progress.soundEnabled ? 'volume_up' : 'volume_off'} size={16} />
              {progress.soundEnabled ? 'SFX ON' : 'SFX OFF'}
            </button>
            <button
              type="button"
              className="pixel-btn pixel-btn-sm pixel-btn-slate"
              onClick={() => {
                playPixelSfx('click', progress.soundEnabled);
                setBgmEnabled((b) => !b);
              }}
            >
              <PixelIcon name={bgmEnabled ? 'music_note' : 'music_off'} size={16} />
              {bgmEnabled ? 'BGM ON' : 'BGM OFF'}
            </button>
            <button
              type="button"
              className="pixel-btn pixel-btn-sm pixel-btn-slate"
              onClick={() => {
                playPixelSfx('click', progress.soundEnabled);
                setShowHelpModal(true);
              }}
            >
              <PixelIcon name="help" size={16} /> วิธีเล่น
            </button>
            <a
              href="https://forms.gle/GXVcAmDJSSZT7xPc8"
              target="_blank"
              rel="noopener noreferrer"
              className="pixel-btn pixel-btn-sm pixel-btn-amber"
              style={{ textDecoration: 'none' }}
            >
              <PixelIcon name="feedback" size={16} /> ส่ง Feedback
            </a>
          </div>
        </div>
      </header>

      <main className="game-main">
        <Suspense fallback={<div className="pixel-panel" style={{ padding: 24, textAlign: 'center', color: '#fde047' }}>กำลังโหลดฉาก...</div>}>
        {showHotlineModal && (
          <div className="help-modal-backdrop" role="dialog" aria-modal="true" aria-label="สายด่วนคดีอีเวนต์">
            <div className="pixel-panel help-modal-card">
              <div className="help-modal-head">
                <h3>
                  <PixelIcon name="call" size={20} /> โทรศัพท์สายด่วนคดีพิเศษ (Event Hotline)
                </h3>
                <button
                  type="button"
                  className="pixel-btn pixel-btn-sm pixel-btn-slate"
                  onClick={() => setShowHotlineModal(false)}
                >
                  วางสาย
                </button>
              </div>
              <div className="tutor-intro-row">
                <PixelAvatar avatarId="chief" size={52} />
                <p className="tutor-intro-text">
                  <strong>ผู้กำกับ:</strong>{' '}
                  {hasEventCall ? (
                    <>
                      &quot;ด่วนที่สุด! เกิดคดีอีเวนต์ใหญ่ <strong>{EVENT_CASE_01.titleThai}</strong> (3 Chapters •
                      C2++ • 6 ตัวละครพิเศษ + น้องตุ้ยคาปิบาร่า!) รางวัลใหญ่{' '}
                      <strong>$3,500 + 600 XP + น้องตุ้ยประจำ สน.!</strong> รับสายลุยเลยไหม?&quot;
                    </>
                  ) : (
                    <>
                      &quot;ยอดเยี่ยมมากนักสืบ! คุณปิดคดีอีเวนต์ <strong>EVT-001</strong> และแต่งตั้งน้องตุ้ยเป็นคาปิบาร่าประจำ สน. เรียบร้อยแล้ว!
                      (อยากเล่นซ้ำอีกรอบก็กดปุ่มด้านล่างได้เลยครับ!)&quot;
                    </>
                  )}
                </p>
              </div>
              <div className="help-modal-actions">
                <button
                  type="button"
                  className="pixel-btn pixel-btn-sm pixel-btn-slate"
                  onClick={() => setShowHotlineModal(false)}
                >
                  ไว้ทีหลัง
                </button>
                <button
                  type="button"
                  className="pixel-btn pixel-btn-sm pixel-btn-amber"
                  onClick={() => {
                    playPixelSfx('click', progress.soundEnabled);
                    setShowHotlineModal(false);
                    setActiveCaseId(EVENT_CASE_01.id);
                    setPendingCutsceneCaseId(EVENT_CASE_01.id);
                  }}
                >
                  <PixelIcon name="call" size={16} /> รับสายทำคดี EVT-001 ทันที! →
                </button>
              </div>
            </div>
          </div>
        )}
        {showTutorModal && (
          <SkillTutoringModal
            skillXp={progress.skillXp}
            soundEnabled={progress.soundEnabled}
            onGainSkillXp={handleGainSkillXp}
            onClose={() => setShowTutorModal(false)}
          />
        )}
        {showHelpModal && (
          <div className="help-modal-backdrop" role="dialog" aria-modal="true" aria-label="วิธีเล่นเกม">
            <div className="pixel-panel help-modal-card">
              <div className="help-modal-head">
                <h3>
                  <PixelIcon name="menu_book" size={20} /> คู่มือการเล่น (How to Play)
                </h3>
                <button
                  type="button"
                  className="pixel-btn pixel-btn-sm pixel-btn-slate"
                  onClick={() => setShowHelpModal(false)}
                >
                  ปิด
                </button>
              </div>
              <ol className="help-steps-list">
                <li>
                  <strong>1. รับคดีจากกระดาน:</strong> เลือกคดีที่ปลดล็อกตามยศ (ระดับความยาก ★–★★★★★)
                </li>
                <li>
                  <strong>2. สอบปากคำ 3 เฟส:</strong> เลือกคำถามกดดันผู้ต้องสงสัย เพื่อเก็บหลักฐานและเบาะแสจาก HQ
                </li>
                <li>
                  <strong>3. ตรวจหลักฐาน & ฝึกภาษา:</strong> ตอบคำถาม Grammar / Word Form / Vocab / Listening (แตะคำศัพท์ภาษาอังกฤษเพื่อแปลไทย และกด Play ฟังเสียง US/UK/AU พร้อมซับไตเติลทีละคำ)
                </li>
                <li>
                  <strong>4. สรุปสำนวน & ชี้ตัวคนร้าย:</strong> เทียบคำอ้างกับเบาะแสที่ปลดล็อก แล้วจับกุมตัวจริง!
                </li>
              </ol>
              <div className="help-modal-actions">
                <button
                  type="button"
                  className="pixel-btn pixel-btn-sm pixel-btn-slate"
                  onClick={() => {
                    setShowHelpModal(false);
                    setTutorialStep(activeCase ? 1 : 0);
                  }}
                >
                  <PixelIcon name="assistant" size={16} /> เปิดแถบโค้ชชี้จุดทีละขั้น
                </button>
                <button
                  type="button"
                  className="pixel-btn pixel-btn-sm pixel-btn-amber"
                  onClick={() => setShowHelpModal(false)}
                >
                  เข้าใจแล้ว ลุยต่อ!
                </button>
              </div>
            </div>
          </div>
        )}
        {tutorialStep !== null && (
          <ChiefCoachBar
            step={tutorialStep}
            onNext={() => {
              playPixelSfx('click', progress.soundEnabled);
              setTutorialStep((s) => (s !== null && s < 6 ? s + 1 : null));
            }}
            onSkip={() => {
              playPixelSfx('click', progress.soundEnabled);
              setTutorialStep(null);
            }}
            onFinish={() => {
              playPixelSfx('correct', progress.soundEnabled);
              setTutorialStep(null);
            }}
          />
        )}
        {activeCase && pendingCutsceneCaseId === activeCase.id ? (
          <CaseIntroCutscene
            caseItem={activeCase}
            soundEnabled={progress.soundEnabled}
            onFinish={() => setPendingCutsceneCaseId(null)}
          />
        ) : activeCase ? (
          <InvestigationView
            activeCase={activeCase}
            soundEnabled={progress.soundEnabled}
            ownedUpgrades={progress.ownedUpgrades}
            coffeeShieldAvailable={coffeeShieldAvailable}
            catHintAvailable={catHintAvailable}
            hasNongTuiMascot={Boolean(progress.hasNongTuiMascot)}
            onUseCoffeeShield={() =>
              setProgress((prev) => ({ ...prev, coffeeShieldUsedDay: prev.day }))
            }
            onUseCatHint={() =>
              setProgress((prev) => ({ ...prev, catHintUsedDay: prev.day }))
            }
            onBackToBoard={() => {
              playPixelSfx('click', progress.soundEnabled);
              setActiveCaseId(null);
              if (tutorialStep !== null) setTutorialStep(null);
            }}
            onCaseSolved={handleCaseSolved}
            tutorialStep={tutorialStep}
            onSetTutorialStep={setTutorialStep}
          />
        ) : (
          <CaseBoard
            day={progress.day}
            xp={progress.xp}
            cash={progress.cash}
            skillXp={progress.skillXp}
            ownedUpgrades={progress.ownedUpgrades}
            ownedOutfits={progress.ownedOutfits ?? ['classic']}
            equippedOutfit={progress.equippedOutfit ?? 'classic'}
            ownedDeskItems={progress.ownedDeskItems ?? []}
            placedDeskSlots={progress.placedDeskSlots ?? {}}
            dailyCases={dailyCases}
            coldCases={coldCases}
            closedCases={closedCases}
            solvedCaseIds={progress.solvedCaseIds}
            savedVocab={progress.savedVocab}
            activeDrawer={activeDrawer}
            tutorialStep={tutorialStep}
            onSetDrawer={(tab) => {
              playPixelSfx('click', progress.soundEnabled);
              setActiveDrawer(tab);
            }}
            onOpenTutoring={() => {
              playPixelSfx('click', progress.soundEnabled);
              setShowTutorModal(true);
            }}
            onBuyUpgrade={handleBuyUpgrade}
            onBuyOrEquipOutfit={handleBuyOrEquipOutfit}
            onBuyDeskItem={handleBuyDeskItem}
            onPlaceDeskItem={handlePlaceDeskItem}
            onSelectCase={(c) => {
              playPixelSfx('click', progress.soundEnabled);
              setActiveCaseId(c.id);
              setPendingCutsceneCaseId(c.id);
              if (tutorialStep === 0) {
                setTutorialStep(1);
              }
            }}
            onNextDay={handleNextDay}
          />
        )}
        </Suspense>
      </main>
    </div>
  );
}

export default App;
