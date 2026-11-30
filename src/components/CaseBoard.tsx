import React from 'react';
import { CATEGORY_META } from '../data/cases';
import { DETECTIVE_RANKS, getRankInfo } from '../data/officeUpgrades';
import type {
  DeskItemId,
  DeskSlotId,
  DeskStationItem,
  DetectiveCase,
  DetectiveOutfit,
  DetectiveOutfitId,
  OfficeUpgrade,
  OfficeUpgradeId,
  SkillXpMap,
  VocabNote,
} from '../types/game';
import { OfficeShopPanel } from './OfficeShopPanel';
import { PixelAvatar } from './PixelAvatar';
import { PixelIcon } from './PixelIcon';
import { SkillProfilePanel } from './SkillProfilePanel';

export type BoardDrawerTab = 'none' | 'skills' | 'shop' | 'vocab' | 'archive';

interface CaseBoardProps {
  day: number;
  xp: number;
  cash: number;
  skillXp: SkillXpMap;
  ownedUpgrades: OfficeUpgradeId[];
  ownedOutfits: DetectiveOutfitId[];
  equippedOutfit: DetectiveOutfitId;
  ownedDeskItems: DeskItemId[];
  placedDeskSlots: Partial<Record<DeskSlotId, DeskItemId>>;
  dailyCases: DetectiveCase[];
  coldCases: DetectiveCase[];
  closedCases: DetectiveCase[];
  solvedCaseIds: string[];
  savedVocab: VocabNote[];
  activeDrawer: BoardDrawerTab;
  tutorialStep?: number | null;
  onSetDrawer: (tab: BoardDrawerTab) => void;
  onOpenTutoring: () => void;
  onBuyUpgrade: (upgrade: OfficeUpgrade) => void;
  onBuyOrEquipOutfit: (outfit: DetectiveOutfit) => void;
  onBuyDeskItem: (item: DeskStationItem) => void;
  onPlaceDeskItem: (slot: DeskSlotId, itemId: DeskItemId | null) => void;
  onSelectCase: (c: DetectiveCase) => void;
  onNextDay: () => void;
}

export const CaseBoard: React.FC<CaseBoardProps> = ({
  day,
  xp,
  cash,
  skillXp,
  ownedUpgrades,
  ownedOutfits,
  equippedOutfit,
  ownedDeskItems,
  placedDeskSlots,
  dailyCases,
  coldCases,
  closedCases,
  solvedCaseIds,
  savedVocab,
  activeDrawer,
  tutorialStep = null,
  onSetDrawer,
  onOpenTutoring,
  onBuyUpgrade,
  onBuyOrEquipOutfit,
  onBuyDeskItem,
  onPlaceDeskItem,
  onSelectCase,
  onNextDay,
}) => {
  const { current: currentRank } = getRankInfo(xp);
  const firstPlayableCaseId = dailyCases.find((c) => c.difficulty <= currentRank.maxDifficulty)?.id;

  const toggleTab = (tab: BoardDrawerTab) => {
    onSetDrawer(activeDrawer === tab ? 'none' : tab);
  };

  return (
    <div className="board-container">
      {/* Chief Briefing Strip */}
      <div className="pixel-panel chief-strip">
        <PixelAvatar avatarId="chief" size={88} className="chief-avatar" />
        <div className="chief-dialogue">
          <div className="chief-name">ผู้กำกับกรมตำรวจ (Police Chief) • DAY {day}</div>
          <p className="chief-text">
            "ยินดีต้อนรับนักสืบ! วันนี้เรามีคดีพิเศษ {dailyCases.length} คดีบนกระดาน
            สะสม EXP เพื่อเลื่อนยศปลดล็อกคดีระดับสูง และนำเงินรางวัลมาอัปเกรดสำนักงานของคุณได้เลย!"
          </p>
          <div className="board-actions">
            <button type="button" className="pixel-btn pixel-btn-amber" onClick={onNextDay}>
              <PixelIcon name="wb_sunny" size={16} /> วันถัดไป (Day {day + 1})
            </button>
            <button
              type="button"
              className={`pixel-btn ${activeDrawer === 'skills' ? 'pixel-btn-primary' : 'pixel-btn-slate'}`}
              onClick={() => toggleTab('skills')}
            >
              <PixelIcon name="analytics" size={16} /> สกิล 5 สาย & ยศ
            </button>
            <button
              type="button"
              className={`pixel-btn ${activeDrawer === 'shop' ? 'pixel-btn-primary' : 'pixel-btn-slate'}`}
              onClick={() => toggleTab('shop')}
            >
              <PixelIcon name="storefront" size={16} /> แต่งสำนักงาน & ชุด ({ownedUpgrades.length}/5)
            </button>
            <button
              type="button"
              className="pixel-btn pixel-btn-amber"
              onClick={onOpenTutoring}
            >
              <PixelIcon name="school" size={16} /> ติวพิเศษจุดอ่อน
            </button>
            <button
              type="button"
              className={`pixel-btn ${activeDrawer === 'archive' ? 'pixel-btn-primary' : 'pixel-btn-slate'}`}
              onClick={() => toggleTab('archive')}
            >
              <PixelIcon name="folder_special" size={16} /> แฟ้มคดีค้าง ({coldCases.length})
            </button>
            <button
              type="button"
              className={`pixel-btn ${activeDrawer === 'vocab' ? 'pixel-btn-primary' : 'pixel-btn-slate'}`}
              onClick={() => toggleTab('vocab')}
            >
              <PixelIcon name="menu_book" size={16} /> สมุดคำศัพท์ ({savedVocab.length})
            </button>
          </div>
        </div>
      </div>

      {/* Drawers */}
      {activeDrawer === 'skills' && (
        <SkillProfilePanel
          totalXp={xp}
          skillXp={skillXp}
          onOpenTutoring={onOpenTutoring}
          onClose={() => onSetDrawer('none')}
        />
      )}

      {activeDrawer === 'shop' && (
        <OfficeShopPanel
          cash={cash}
          ownedUpgrades={ownedUpgrades}
          ownedOutfits={ownedOutfits}
          equippedOutfit={equippedOutfit}
          ownedDeskItems={ownedDeskItems}
          placedDeskSlots={placedDeskSlots}
          onBuyUpgrade={onBuyUpgrade}
          onBuyOrEquipOutfit={onBuyOrEquipOutfit}
          onBuyDeskItem={onBuyDeskItem}
          onPlaceDeskItem={onPlaceDeskItem}
          onClose={() => onSetDrawer('none')}
        />
      )}

      {activeDrawer === 'archive' && (
        <div className="pixel-panel drawer-panel">
          <div className="panel-header-row">
            <h3>
              <PixelIcon name="folder_special" size={20} /> แฟ้มคดีค้าง & คลังสำนวน (Cold Cases Archive)
            </h3>
            <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-slate" onClick={() => onSetDrawer('none')}>
              ปิด
            </button>
          </div>
          <p className="shop-subtitle">
            คดีจากวันก่อนๆ ที่เคยข้ามมาหรือยังปิดไม่ลงจะถูกเก็บไว้ที่นี่ เมื่อยศถึงเกณฑ์แล้วสามารถกลับมารับทำได้ตลอดครับ
          </p>

          <h4 className="archive-section-title">
            <PixelIcon name="pending_actions" size={16} /> คดีที่ยังปิดไม่ลง ({coldCases.length})
          </h4>
          {coldCases.length === 0 ? (
            <p className="muted-text">ยังไม่มีคดีค้างจากวันก่อนๆ ครับ</p>
          ) : (
            <div className="archive-list">
              {coldCases.map((c) => {
                const cat = CATEGORY_META[c.category];
                const isLocked = c.difficulty > currentRank.maxDifficulty;
                const reqRank = DETECTIVE_RANKS.find((r) => r.maxDifficulty >= c.difficulty);
                const stars = '★'.repeat(c.difficulty) + '☆'.repeat(5 - c.difficulty);

                return (
                  <div key={c.id} className="archive-card">
                    <div className="archive-card-info">
                      <div className="archive-card-head">
                        <span
                          className="cat-badge"
                          style={{ backgroundColor: cat.bg, color: cat.color, borderColor: cat.color }}
                        >
                          {cat.badgeText}
                        </span>
                        <strong>{c.titleThai}</strong>
                        <span className="difficulty-stars">{stars}</span>
                      </div>
                      <div className="archive-card-meta">
                        #{c.caseNumber} • {c.clientDepartment} •{' '}
                        <PixelIcon name="payments" size={14} /> ${c.rewardCash.toLocaleString()} |{' '}
                        <PixelIcon name="star" size={14} filled /> +{c.rewardXp} XP
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={isLocked}
                      className={`pixel-btn pixel-btn-sm ${isLocked ? 'pixel-btn-slate' : 'pixel-btn-primary'}`}
                      onClick={() => onSelectCase(c)}
                    >
                      {isLocked && reqRank ? (
                        <>
                          <PixelIcon name="lock" size={14} /> ต้องมียศ {reqRank.titleThai} ({reqRank.minXp} EXP)
                        </>
                      ) : (
                        <>
                          <PixelIcon name="search" size={14} /> รับทำคดีนี้
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          )}

          <h4 className="archive-section-title" style={{ marginTop: 16 }}>
            <PixelIcon name="task_alt" size={16} /> คดีที่ปิดแล้ว ({closedCases.length})
          </h4>
          {closedCases.length === 0 ? (
            <p className="muted-text" style={{ marginBottom: 0 }}>ยังไม่มีคดีที่ปิดสำเร็จครับ</p>
          ) : (
            <div className="archive-list">
              {closedCases.map((c) => {
                const cat = CATEGORY_META[c.category];
                return (
                  <div key={c.id} className="archive-card archive-card-closed">
                    <div className="archive-card-info">
                      <div className="archive-card-head">
                        <span
                          className="cat-badge"
                          style={{ backgroundColor: cat.bg, color: cat.color, borderColor: cat.color }}
                        >
                          {cat.badgeText}
                        </span>
                        <strong>{c.titleThai}</strong>
                      </div>
                      <div className="archive-card-meta">#{c.caseNumber} • ปิดคดีแล้ว</div>
                    </div>
                    <button
                      type="button"
                      className="pixel-btn pixel-btn-sm pixel-btn-green"
                      onClick={() => onSelectCase(c)}
                    >
                      <PixelIcon name="replay" size={14} /> เล่นซ้ำเพื่อทบทวน
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {activeDrawer === 'vocab' && (
        <div className="pixel-panel drawer-panel">
          <div className="panel-header-row">
            <h3>
              <PixelIcon name="menu_book" size={20} /> สมุดบันทึกคำศัพท์จากคดี (Detective Vocab Notebook)
            </h3>
            <button type="button" className="pixel-btn pixel-btn-sm pixel-btn-slate" onClick={() => onSetDrawer('none')}>
              ปิด
            </button>
          </div>
          {savedVocab.length === 0 ? (
            <p className="muted-text">
              ยังไม่มีคำศัพท์ที่บันทึกไว้ ลองรับทำคดีและไขปริศนาหลักฐานเพื่อเก็บคำศัพท์อัตโนมัติครับ!
            </p>
          ) : (
            <div className="vocab-grid">
              {savedVocab.map((v) => (
                <div key={v.word} className="vocab-card">
                  <div className="vocab-word">
                    <strong>{v.word}</strong> <span className="vocab-pos">({v.pos})</span>
                  </div>
                  <div className="vocab-meaning">{v.meaningThai}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Corkboard of Daily Cases */}
      <div className="corkboard">
        <div className="corkboard-title">
          <PixelIcon name="push_pin" size={18} /> กระดานรับงานคดีพิเศษประจำวัน (DAILY SPECIAL DISPATCH — DAY {day})
        </div>
        <div className="case-cards-grid">
          {dailyCases.map((c) => {
            const cat = CATEGORY_META[c.category];
            const isSolved = solvedCaseIds.includes(c.id);
            const isLocked = c.difficulty > currentRank.maxDifficulty;
            const reqRank = DETECTIVE_RANKS.find((r) => r.maxDifficulty >= c.difficulty);
            const stars = '★'.repeat(c.difficulty) + '☆'.repeat(5 - c.difficulty);

            return (
              <article
                key={c.id}
                className={`case-pin-card ${isSolved ? 'case-solved' : ''} ${isLocked ? 'case-locked' : ''}`}
              >
                <div className="pin-dot" />
                <div className="case-card-top">
                  <span
                    className="cat-badge"
                    style={{ backgroundColor: cat.bg, color: cat.color, borderColor: cat.color }}
                  >
                    {cat.badgeText} • {cat.labelThai}
                  </span>
                  <span className="case-num">#{c.caseNumber}</span>
                </div>

                <h3 className="case-title-th">{c.titleThai}</h3>
                <div className="case-title-en">{c.titleEnglish}</div>

                <p className="case-dept">
                  <PixelIcon name="apartment" size={15} /> {c.clientDepartment}
                </p>
                <p className="case-brief-preview">{c.briefingThai}</p>

                <div className="case-meta-row">
                  <span className="difficulty-stars" title={`ความยากระดับ ${c.difficulty}/5`}>
                    ความยาก: {stars}
                  </span>
                  <span className="reward-tag">
                    <PixelIcon name="payments" size={15} /> ${c.rewardCash.toLocaleString()} |{' '}
                    <PixelIcon name="star" size={15} filled /> +{c.rewardXp} XP
                  </span>
                </div>

                <button
                  type="button"
                  disabled={isLocked}
                  className={`pixel-btn full-width ${
                    isLocked
                      ? 'pixel-btn-slate'
                      : isSolved
                      ? 'pixel-btn-green'
                      : 'pixel-btn-primary'
                  } ${tutorialStep === 0 && c.id === firstPlayableCaseId ? 'tutorial-spotlight' : ''}`}
                  onClick={() => onSelectCase(c)}
                >
                  {isLocked && reqRank ? (
                    <>
                      <PixelIcon name="lock" size={16} /> ต้องมียศ {reqRank.titleThai} ({reqRank.minXp} EXP)
                    </>
                  ) : isSolved ? (
                    <>
                      <PixelIcon name="check_circle" size={16} /> ปิดคดีแล้ว (เล่นซ้ำเพื่อทบทวน)
                    </>
                  ) : (
                    <>
                      <PixelIcon name="search" size={16} /> รับทำคดีนี้
                    </>
                  )}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
