import React, { useState } from 'react';
import { lookupWord } from '../data/wordDictionary';
import type { AccentType, VocabNote, VoiceGender } from '../types/game';
import { speakEvidenceAudio } from '../utils/audio';
import { PixelIcon } from './PixelIcon';

interface InteractiveEnglishTextProps {
  text: string;
  extraVocab?: VocabNote[];
  accent?: AccentType;
  gender?: VoiceGender;
  className?: string;
}

/**
 * Renders English text where every word can be tapped/clicked to inspect its Thai meaning
 * and hear its pronunciation.
 */
export const InteractiveEnglishText: React.FC<InteractiveEnglishTextProps> = ({
  text,
  extraVocab,
  accent = 'US',
  gender = 'neutral',
  className = '',
}) => {
  const [selectedWord, setSelectedWord] = useState<{
    display: string;
    pos: string;
    meaningThai: string;
  } | null>(null);

  // Split preserving whitespace and punctuation so formatting stays intact
  const tokens = text.split(/([A-Za-zÀ-ÿ']+)/g);

  const handleWordClick = (e: React.MouseEvent, token: string) => {
    e.stopPropagation();
    const cleaned = token.replace(/^'+|'+$/g, '');
    if (!cleaned) return;

    const found = lookupWord(cleaned, extraVocab);
    if (found) {
      setSelectedWord({
        display: cleaned,
        pos: found.pos,
        meaningThai: found.meaningThai,
      });
    } else {
      setSelectedWord({
        display: cleaned,
        pos: 'word',
        meaningThai: 'คำเฉพาะ / ชื่อเฉพาะ (กดฟังเสียงได้)',
      });
    }
  };

  return (
    <span className={`interactive-en-wrap ${className}`}>
      <span>
        {tokens.map((part, idx) => {
          const isWord = /^[A-Za-zÀ-ÿ']+$/.test(part) && /[A-Za-zÀ-ÿ]/.test(part);
          if (!isWord) {
            return <React.Fragment key={idx}>{part}</React.Fragment>;
          }
          const isActive =
            selectedWord?.display.toLowerCase() === part.replace(/^'+|'+$/g, '').toLowerCase();

          return (
            <span
              key={idx}
              role="button"
              tabIndex={0}
              className={`tap-word ${isActive ? 'tap-word-active' : ''}`}
              onClick={(e) => handleWordClick(e, part)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleWordClick(e as unknown as React.MouseEvent, part);
                }
              }}
              title="กดเพื่อดูคำแปลคำนี้"
            >
              {part}
            </span>
          );
        })}
      </span>

      {selectedWord && (
        <span
          className="word-tooltip-bar"
          onClick={(e) => e.stopPropagation()}
        >
          <span className="word-tooltip-main">
            <strong>{selectedWord.display}</strong>{' '}
            <span className="word-tooltip-pos">({selectedWord.pos})</span>: {selectedWord.meaningThai}
          </span>
          <span className="word-tooltip-actions">
            <button
              type="button"
              className="word-mini-btn"
              onClick={() => speakEvidenceAudio(selectedWord.display, accent, 0.9, undefined, gender)}
              title="ฟังเสียงอ่านคำนี้"
            >
              <PixelIcon name="volume_up" size={14} />
            </button>
            <button
              type="button"
              className="word-mini-btn"
              onClick={() => setSelectedWord(null)}
              title="ปิดคำแปล"
            >
              <PixelIcon name="close" size={14} />
            </button>
          </span>
        </span>
      )}
    </span>
  );
};
