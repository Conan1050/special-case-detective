import React from 'react';
import { PixelIcon } from './PixelIcon';

interface LiveSubtitleBoxProps {
  text: string;
  activeWordIndex: number;
  isPlaying: boolean;
}

/**
 * Displays word-by-word synchronized subtitles as voice evidence plays.
 */
export const LiveSubtitleBox: React.FC<LiveSubtitleBoxProps> = ({
  text,
  activeWordIndex,
  isPlaying,
}) => {
  const words = text.split(/\s+/).filter(Boolean);

  return (
    <div className="live-subtitle-box" aria-live="polite">
      <div className="live-subtitle-label">
        <PixelIcon name="subtitles" size={14} />{' '}
        {isPlaying ? 'ซับไตเติลสด (กำลังพูดทีละคำ):' : 'ซับไตเติลเสียง:'}
      </div>
      <div className="live-subtitle-words">
        {words.map((word, idx) => {
          const isCurrent = isPlaying && idx === activeWordIndex;
          const isSpoken = isPlaying && activeWordIndex >= 0 && idx < activeWordIndex;
          return (
            <span
              key={`${idx}-${word}`}
              className={`sub-word ${isCurrent ? 'sub-word-active' : ''} ${
                isSpoken ? 'sub-word-spoken' : ''
              }`}
            >
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
