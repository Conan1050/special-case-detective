import React, { useState } from 'react';
import { EVENT_CASE_01 } from '../data/cases';
import { CaseArrestCutscene } from './CaseArrestCutscene';
import { CaseIntroCutscene } from './CaseIntroCutscene';
import { ChapterBridgeCutscene } from './ChapterBridgeCutscene';
import { NongTuiBurpCutscene } from './NongTuiBurpCutscene';
import { NongTuiJoinCutscene } from './NongTuiJoinCutscene';
import { NongTuiSpitCutscene } from './NongTuiSpitCutscene';
import { PixelIcon } from './PixelIcon';

type PreviewSceneId =
  | 'intro'
  | 'bridge-1'
  | 'spit'
  | 'burp'
  | 'bridge-2'
  | 'arrest'
  | 'join';

const SCENES: Array<{ id: PreviewSceneId; label: string }> = [
  { id: 'intro', label: '1. เปิดคดีไฟดับ (Intro)' },
  { id: 'bridge-1', label: '2. คั่นบท Ch.1 → Ch.2' },
  { id: 'spit', label: '3. น้องตุ้ยพ่นน้ำลาย + MP3' },
  { id: 'burp', label: '4. น้องตุ้ยเรอใส่หน้า + MP3' },
  { id: 'bridge-2', label: '5. คั่นบท Ch.2 → Ch.3' },
  { id: 'arrest', label: '6. จบเหยียบอึเจอแฟลชไดร์ฟ' },
  { id: 'join', label: '7. ท้ายรถ & มาสคอต สน.' },
];

export const CutscenePreviewStudio: React.FC = () => {
  const [scene, setScene] = useState<PreviewSceneId>('intro');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [playNonce, setPlayNonce] = useState(0);

  const replayCurrent = () => setPlayNonce((n) => n + 1);

  return (
    <div className="game-shell" style={{ maxWidth: 960, margin: '0 auto', padding: '16px 12px' }}>
      <div className="pixel-panel" style={{ marginBottom: 14, borderColor: '#facc15' }}>
        <div className="panel-header-row" style={{ marginBottom: 10 }}>
          <h3 style={{ margin: 0, color: '#fde047', display: 'flex', alignItems: 'center', gap: 8 }}>
            <PixelIcon name="movie" size={20} /> Event Cutscene Preview Studio (ไม่ต้องเล่นใหม่!)
          </h3>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`pixel-btn pixel-btn-sm ${soundEnabled ? 'pixel-btn-green' : 'pixel-btn-slate'}`}
              onClick={() => setSoundEnabled((s) => !s)}
            >
              <PixelIcon name={soundEnabled ? 'volume_up' : 'volume_off'} size={15} />{' '}
              {soundEnabled ? 'เสียง: เปิด' : 'เสียง: ปิด'}
            </button>
            <button
              type="button"
              className="pixel-btn pixel-btn-sm pixel-btn-amber"
              onClick={replayCurrent}
            >
              <PixelIcon name="replay" size={15} /> เล่นฉากนี้ซ้ำ ↻
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {SCENES.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`pixel-btn pixel-btn-sm ${scene === item.id ? 'pixel-btn-amber' : 'pixel-btn-slate'}`}
              onClick={() => {
                setScene(item.id);
                setPlayNonce((n) => n + 1);
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div key={`${scene}-${playNonce}`}>
        {scene === 'intro' && (
          <CaseIntroCutscene
            caseItem={EVENT_CASE_01}
            soundEnabled={soundEnabled}
            onFinish={() => setScene('bridge-1')}
          />
        )}
        {scene === 'bridge-1' && (
          <ChapterBridgeCutscene
            fromChapter={1}
            soundEnabled={soundEnabled}
            onFinish={() => setScene('spit')}
          />
        )}
        {scene === 'spit' && (
          <NongTuiSpitCutscene
            soundEnabled={soundEnabled}
            onFinish={() => setScene('burp')}
          />
        )}
        {scene === 'burp' && (
          <NongTuiBurpCutscene
            soundEnabled={soundEnabled}
            onFinish={() => setScene('bridge-2')}
          />
        )}
        {scene === 'bridge-2' && (
          <ChapterBridgeCutscene
            fromChapter={2}
            soundEnabled={soundEnabled}
            onFinish={() => setScene('arrest')}
          />
        )}
        {scene === 'arrest' && (
          <CaseArrestCutscene
            caseItem={EVENT_CASE_01}
            culprit={EVENT_CASE_01.suspects[1]}
            soundEnabled={soundEnabled}
            onFinish={() => setScene('join')}
          />
        )}
        {scene === 'join' && (
          <NongTuiJoinCutscene
            soundEnabled={soundEnabled}
            onFinish={() => setScene('intro')}
          />
        )}
      </div>
    </div>
  );
};
