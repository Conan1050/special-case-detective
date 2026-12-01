export type CaseCategory =
  | 'cyber'
  | 'financial'
  | 'international'
  | 'murder'
  | 'narcotics';

export type EnglishSkillFocus =
  | 'part_of_speech'
  | 'grammar'
  | 'vocabulary'
  | 'listening_accent'
  | 'reading';

export type AccentType = 'US' | 'UK' | 'AU';

export type VoiceGender = 'male' | 'female' | 'neutral';

export type EvidenceType =
  | 'email'
  | 'voicemail'
  | 'document'
  | 'chat_log'
  | 'forensic_note'
  | 'customs_form';

export type PixelAvatarId =
  | 'detective'
  | 'chief'
  | 'hacker'
  | 'accountant'
  | 'diplomat'
  | 'butler'
  | 'smuggler'
  | 'chemist'
  | 'executive'
  | 'guard'
  | 'shiroko'
  | 'nongtui'
  | 'rita'
  | 'conan'
  | 'ton'
  | 'frame';

export type OfficeUpgradeId =
  | 'coffee_machine'
  | 'brass_lamp'
  | 'big_board'
  | 'office_cat'
  | 'bookshelf';

export type SkillXpMap = Record<EnglishSkillFocus, number>;

export interface OfficeUpgrade {
  id: OfficeUpgradeId;
  icon: string;
  nameThai: string;
  price: number;
  perkThai: string;
}

export interface DetectiveRank {
  level: number;
  title: string;
  titleThai: string;
  minXp: number;
  maxDifficulty: 1 | 2 | 3 | 4 | 5;
  cashBonusPercent: number;
}

export interface InterrogationOption {
  id: string;
  questionEnglish: string;
  questionThai?: string;
  toneThai: string;
  isRecommended?: boolean;
  responseEnglish: string;
  responseThai: string;
  accent?: AccentType;
  unlocksChallengeId?: string;
  unlocksHqChallengeId?: string;
}

export interface Suspect {
  id: string;
  name: string;
  role: string;
  gender?: VoiceGender;
  avatarId: PixelAvatarId;
  alibiThai: string;
  alibiEnglish: string;
  interrogationPromptThai?: string;
  interrogationOptions?: InterrogationOption[];
}

export interface VocabNote {
  word: string;
  pos: string;
  meaningThai: string;
}

export interface EvidenceChallenge {
  id: string;
  titleThai: string;
  evidenceType: EvidenceType;
  skillFocus: EnglishSkillFocus;
  toeicPart?: 1 | 2 | 3 | 4 | 5 | 6 | 7;
  accent?: AccentType;
  voiceGender?: VoiceGender;
  audioScript?: string;
  evidenceText: string;
  promptThai: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  thaiExplanation: string;
  vocabNotes: VocabNote[];
  clueUnlockedThai: string;
  acquisitionSource?: 'suspect' | 'hq';
  acquisitionLabelThai?: string;
  grammarPostIt?: {
    title: string;
    structure: string;
    signalWords: string;
  };
}

export interface CrimeSceneHotspot {
  id: string;
  chapter: 1 | 2 | 3;
  x: number;
  y: number;
  w: number;
  h: number;
  labelThai: string;
  foundTextThai: string;
  unlocksChallengeId?: string;
}

export interface DetectiveCase {
  id: string;
  caseNumber: string;
  titleThai: string;
  titleEnglish: string;
  category: CaseCategory;
  difficulty: 1 | 2 | 3 | 4 | 5;
  rewardCash: number;
  rewardXp: number;
  clientDepartment: string;
  sceneLocation: string;
  briefingThai: string;
  suspects: Suspect[];
  challenges: EvidenceChallenge[];
  culpritId: string;
  verdictSummaryThai: string;
  isEventCase?: boolean;
  forcedTwistEnding?: boolean;
  crimeSceneHotspots?: CrimeSceneHotspot[];
}

export type DetectiveOutfitId = 'classic' | 'noir' | 'cyber' | 'formal';

export type DeskItemId = 'potted_plant' | 'typewriter' | 'gramophone' | 'globe' | 'nongtui_plush';

export type DeskSlotId = 'left' | 'center' | 'right';

export interface DetectiveOutfit {
  id: DetectiveOutfitId;
  nameThai: string;
  price: number;
  hat: string;
  outfit: string;
  accent: string;
  descThai: string;
}

export interface DeskStationItem {
  id: DeskItemId;
  icon: string;
  nameThai: string;
  price: number;
  descThai: string;
}

export interface PlayerProgress {
  day: number;
  xp: number;
  cash: number;
  skillXp: SkillXpMap;
  ownedUpgrades: OfficeUpgradeId[];
  ownedOutfits?: DetectiveOutfitId[];
  equippedOutfit?: DetectiveOutfitId;
  ownedDeskItems?: DeskItemId[];
  placedDeskSlots?: Partial<Record<DeskSlotId, DeskItemId>>;
  hasNongTuiMascot?: boolean;
  coffeeShieldUsedDay: number;
  catHintUsedDay: number;
  solvedCaseIds: string[];
  dailyBoardCaseIds: string[];
  encounteredCaseIds: string[];
  savedVocab: VocabNote[];
  soundEnabled: boolean;
}
