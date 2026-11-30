import type { AccentType, VoiceGender } from '../types/game';

const ACCENT_LANG_MAP: Record<AccentType, string[]> = {
  US: ['en-US', 'en_US'],
  UK: ['en-GB', 'en_GB'],
  AU: ['en-AU', 'en_AU'],
};

const FEMALE_VOICE_HINTS = [
  'female',
  'zira',
  'aria',
  'jenny',
  'hazel',
  'sonia',
  'libby',
  'natasha',
  'samantha',
  'victoria',
  'karen',
  'kate',
  'serena',
  'susan',
  'tessa',
  'fiona',
  'claire',
  'catherine',
  'hayley',
  'google us english',
  'google uk english female',
];

const MALE_VOICE_HINTS = [
  'male',
  'david',
  'mark',
  'guy',
  'george',
  'ryan',
  'william',
  'daniel',
  'alex',
  'fred',
  'arthur',
  'oliver',
  'james',
  'thomas',
  'lee',
  'google uk english male',
];

function detectVoiceGender(voiceName: string): VoiceGender {
  const lower = voiceName.toLowerCase();
  // Check male first when 'female' isn't present because 'female' contains 'male'
  if (FEMALE_VOICE_HINTS.some((hint) => lower.includes(hint))) {
    return 'female';
  }
  if (MALE_VOICE_HINTS.some((hint) => lower.includes(hint))) {
    return 'male';
  }
  return 'neutral';
}

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  return audioCtx;
}

export function playPixelSfx(type: 'click' | 'correct' | 'wrong' | 'case_win' | 'new_day', enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'suspended') {
    void ctx.resume();
  }

  const now = ctx.currentTime;
  const playTone = (freq: number, start: number, duration: number, wave: OscillatorType = 'square', gainVal = 0.06) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(gainVal, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration);
  };

  if (type === 'click') {
    playTone(520, now, 0.05, 'square', 0.04);
  } else if (type === 'correct') {
    playTone(523.25, now, 0.09, 'square', 0.07);
    playTone(659.25, now + 0.08, 0.09, 'square', 0.07);
    playTone(783.99, now + 0.16, 0.18, 'triangle', 0.09);
  } else if (type === 'wrong') {
    playTone(210, now, 0.13, 'sawtooth', 0.07);
    playTone(145, now + 0.12, 0.22, 'sawtooth', 0.075);
  } else if (type === 'case_win') {
    playTone(523.25, now, 0.1, 'square', 0.06);
    playTone(659.25, now + 0.1, 0.1, 'square', 0.06);
    playTone(783.99, now + 0.2, 0.1, 'square', 0.06);
    playTone(1046.5, now + 0.3, 0.28, 'square', 0.07);
  } else if (type === 'new_day') {
    playTone(392, now, 0.1, 'triangle', 0.06);
    playTone(493.88, now + 0.1, 0.1, 'triangle', 0.06);
    playTone(587.33, now + 0.2, 0.2, 'triangle', 0.06);
  }
}

let bgmTimer: number | null = null;
let bgmStep = 0;

// Soft Noir / Lo-Fi Detective progression (Dm7 -> G7 -> Cmaj7 -> A7)
const BGM_CHORDS: { bass: number; pad: number[] }[] = [
  { bass: 146.83, pad: [293.66, 349.23, 440.0, 523.25] }, // Dm7
  { bass: 196.0, pad: [246.94, 293.66, 349.23, 392.0] },  // G7
  { bass: 130.81, pad: [261.63, 329.63, 392.0, 493.88] }, // Cmaj7
  { bass: 110.0, pad: [220.0, 277.18, 329.63, 392.0] },   // A7
];

function playBgmBar(): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') {
    void ctx.resume();
  }
  const chord = BGM_CHORDS[bgmStep % BGM_CHORDS.length];
  bgmStep++;
  const now = ctx.currentTime;

  // Warm soft bass
  const bassOsc = ctx.createOscillator();
  const bassGain = ctx.createGain();
  bassOsc.type = 'triangle';
  bassOsc.frequency.setValueAtTime(chord.bass, now);
  bassGain.gain.setValueAtTime(0.001, now);
  bassGain.gain.linearRampToValueAtTime(0.024, now + 0.12);
  bassGain.gain.exponentialRampToValueAtTime(0.001, now + 2.2);
  bassOsc.connect(bassGain);
  bassGain.connect(ctx.destination);
  bassOsc.start(now);
  bassOsc.stop(now + 2.25);

  // Soft lo-fi arpeggio pad
  chord.pad.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const t = now + idx * 0.42;
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, t);
    gain.gain.setValueAtTime(0.0008, t);
    gain.gain.linearRampToValueAtTime(0.012, t + 0.08);
    gain.gain.exponentialRampToValueAtTime(0.0008, t + 1.15);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 1.2);
  });
}

export function startDetectiveBgm(): void {
  if (typeof window === 'undefined') return;
  if (bgmTimer !== null) return;
  playBgmBar();
  bgmTimer = window.setInterval(playBgmBar, 2400);
}

export function stopDetectiveBgm(): void {
  if (typeof window === 'undefined') return;
  if (bgmTimer !== null) {
    window.clearInterval(bgmTimer);
    bgmTimer = null;
  }
}

const HIGH_CLARITY_HINTS = [
  'natural',
  'online',
  'neural',
  'enhanced',
  'premium',
  'google',
  'aria',
  'jenny',
  'guy',
  'sonia',
  'libby',
  'ryan',
  'natasha',
  'william',
  'samantha',
  'daniel',
];

const LOW_CLARITY_HINTS = ['espeak', 'festival', 'compact', 'eloquence'];

export interface VoiceLike {
  name: string;
  lang: string;
}

export function selectBestVoice<T extends VoiceLike>(
  voices: T[],
  accent: AccentType,
  gender: VoiceGender
): T | undefined {
  const preferredLangs = ACCENT_LANG_MAP[accent].map((l) => l.toLowerCase());
  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (englishVoices.length === 0) return undefined;

  const scored = englishVoices.map((v) => {
    const lowerName = v.name.toLowerCase();
    const lowerLang = v.lang.toLowerCase();
    let score = 0;

    if (preferredLangs.includes(lowerLang)) score += 100;
    else score += 30;

    if (HIGH_CLARITY_HINTS.some((h) => lowerName.includes(h))) score += 65;
    if (LOW_CLARITY_HINTS.some((h) => lowerName.includes(h))) score -= 40;

    if (gender !== 'neutral' && detectVoiceGender(v.name) === gender) {
      score += 45;
    }
    return { voice: v, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return scored[0]?.voice;
}

export function computeNaturalPitch(
  matchedVoiceName: string | undefined,
  gender: VoiceGender
): number {
  if (!matchedVoiceName || gender === 'neutral') return 1.0;
  const detected = detectVoiceGender(matchedVoiceName);
  if (detected === gender) {
    // Keep pitch at 1.0 when native voice already matches gender to prevent muffled formants
    return 1.0;
  }
  // Gentle fallback shift so voices remain clear and never muddy
  return gender === 'male' ? 0.94 : 1.07;
}

export function warmUpAudio(): void {
  const ctx = getAudioContext();
  if (ctx && ctx.state === 'suspended') {
    void ctx.resume();
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }
}

export function speakEvidenceAudio(
  text: string,
  accent: AccentType = 'US',
  rate = 0.95,
  onEnd?: () => void,
  gender: VoiceGender = 'neutral',
  onWordIndex?: (wordIdx: number) => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  const synth = window.speechSynthesis;
  synth.cancel();
  if (synth.paused) {
    synth.resume();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  const voices = synth.getVoices();
  const preferredLangs = ACCENT_LANG_MAP[accent];
  const matchedVoice = selectBestVoice(voices, accent, gender);

  if (matchedVoice) {
    utterance.voice = matchedVoice;
    utterance.lang = matchedVoice.lang;
  } else {
    utterance.lang = preferredLangs[0];
  }

  utterance.rate = rate;
  utterance.pitch = computeNaturalPitch(matchedVoice?.name, gender);
  utterance.volume = 1;

  // Precompute word start character offsets for boundary mapping
  const wordStarts: number[] = [];
  const wordRegex = /\S+/g;
  let m: RegExpExecArray | null;
  while ((m = wordRegex.exec(text)) !== null) {
    wordStarts.push(m.index);
  }

  let finished = false;
  let boundarySupported = false;
  let fallbackWordIdx = 0;
  let fallbackInterval: number | undefined;

  const finishOnce = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(fallbackTimer);
    if (fallbackInterval !== undefined) {
      window.clearInterval(fallbackInterval);
    }
    onWordIndex?.(-1);
    onEnd?.();
  };

  if (onWordIndex && wordStarts.length > 0) {
    onWordIndex(0);
    utterance.onboundary = (event: SpeechSynthesisEvent) => {
      if (finished) return;
      if (typeof event.charIndex === 'number') {
        boundarySupported = true;
        if (fallbackInterval !== undefined) {
          window.clearInterval(fallbackInterval);
          fallbackInterval = undefined;
        }
        let idx = 0;
        for (let i = 0; i < wordStarts.length; i++) {
          if (wordStarts[i] <= event.charIndex) {
            idx = i;
          } else {
            break;
          }
        }
        onWordIndex(idx);
      }
    };

    // Fallback timed word progression for browsers/mobile where onboundary doesn't fire
    const msPerWord = Math.max(180, Math.round(360 / Math.max(0.5, rate)));
    fallbackInterval = window.setInterval(() => {
      if (finished || boundarySupported) return;
      fallbackWordIdx += 1;
      if (fallbackWordIdx < wordStarts.length) {
        onWordIndex(fallbackWordIdx);
      }
    }, msPerWord);
  }

  // Safety timeout in case mobile browsers miss onend
  const estimatedMs = Math.max(4000, Math.min(25000, text.length * 95));
  const fallbackTimer = window.setTimeout(finishOnce, estimatedMs);

  utterance.onend = finishOnce;
  utterance.onerror = finishOnce;

  // Small delay after cancel() prevents silent drop on some Android/iOS browsers
  window.setTimeout(() => {
    if (synth.paused) synth.resume();
    synth.speak(utterance);
  }, 40);

  return true;
}

export function stopEvidenceAudio(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
