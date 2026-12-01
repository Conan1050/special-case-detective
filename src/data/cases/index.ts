import { CASES_BATCH_1 } from './casesBatch1';
import { CASES_BATCH_2 } from './casesBatch2';
import { CASES_BATCH_3 } from './casesBatch3';
import { EVENT_CASE_01 } from './eventCase01';
import type { CaseCategory, DetectiveCase, EnglishSkillFocus } from '../../types/game';

export const ALL_CASES: DetectiveCase[] = [...CASES_BATCH_1, ...CASES_BATCH_2, ...CASES_BATCH_3];
export { EVENT_CASE_01 };

export const CATEGORY_META: Record<
  CaseCategory,
  { labelThai: string; badgeText: string; color: string; bg: string }
> = {
  cyber: {
    labelThai: 'คดีไซเบอร์',
    badgeText: 'CYBER',
    color: '#38bdf8',
    bg: '#0c4a6e',
  },
  financial: {
    labelThai: 'คดีการเงิน',
    badgeText: 'FINANCE',
    color: '#facc15',
    bg: '#713f12',
  },
  international: {
    labelThai: 'คดีระหว่างประเทศ',
    badgeText: 'INTL',
    color: '#a78bfa',
    bg: '#4c1d95',
  },
  murder: {
    labelThai: 'คดีฆาตกรรม',
    badgeText: 'HOMICIDE',
    color: '#f87171',
    bg: '#7f1d1d',
  },
  narcotics: {
    labelThai: 'คดียาเสพติด',
    badgeText: 'NARCOTICS',
    color: '#4ade80',
    bg: '#14532d',
  },
};

export const SKILL_META: Record<EnglishSkillFocus, { labelThai: string; shortTag: string; color: string }> = {
  part_of_speech: { labelThai: 'Part of Speech (ชนิดของคำ)', shortTag: 'POS', color: '#38bdf8' },
  grammar: { labelThai: 'Grammar & Tense (ไวยากรณ์)', shortTag: 'GRAMMAR', color: '#facc15' },
  vocabulary: { labelThai: 'Vocabulary (คำศัพท์)', shortTag: 'VOCAB', color: '#4ade80' },
  listening_accent: { labelThai: 'Listening & Accent (ฟังจับสำเนียง)', shortTag: 'AUDIO', color: '#f472b6' },
  reading: { labelThai: 'Reading Comprehension (อ่านจับใจความ)', shortTag: 'READING', color: '#a78bfa' },
};

export function pickDailyBoardCases(
  day: number,
  solvedIds: string[],
  count = 3,
  maxUnlockedDifficulty = 2
): string[] {
  // Always ensure at least one playable case at or below maxUnlockedDifficulty
  const playable = ALL_CASES.filter((c) => c.difficulty <= maxUnlockedDifficulty);
  const unsolvedPlayable = playable.filter((c) => !solvedIds.includes(c.id));
  const guaranteed = unsolvedPlayable[0] ?? playable[0];

  const remainingPool = ALL_CASES.filter((c) => c.id !== guaranteed?.id);
  const scored = remainingPool.map((c, idx) => {
    const solvedPenalty = solvedIds.includes(c.id) ? 0.5 : 0;
    const hash = ((day * 37 + idx * 17 + c.difficulty * 13) % 97) / 97 + solvedPenalty;
    return { id: c.id, score: hash };
  });
  scored.sort((a, b) => a.score - b.score);

  const picked = guaranteed ? [guaranteed.id] : [];
  for (const item of scored) {
    if (picked.length >= count) break;
    picked.push(item.id);
  }
  return picked;
}
