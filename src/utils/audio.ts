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
    playTone(523.25, now, 0.09, 'square', 0.05);
    playTone(659.25, now + 0.08, 0.14, 'square', 0.05);
  } else if (type === 'wrong') {
    playTone(220, now, 0.12, 'sawtooth', 0.05);
    playTone(170, now + 0.11, 0.18, 'sawtooth', 0.05);
  } else if (type === 'case_win') {
    playTone(523.25, now, 0.1, 'square', 0.05);
    playTone(659.25, now + 0.1, 0.1, 'square', 0.05);
    playTone(783.99, now + 0.2, 0.1, 'square', 0.05);
    playTone(1046.5, now + 0.3, 0.28, 'square', 0.06);
  } else if (type === 'new_day') {
    playTone(392, now, 0.1, 'triangle', 0.06);
    playTone(493.88, now + 0.1, 0.1, 'triangle', 0.06);
    playTone(587.33, now + 0.2, 0.2, 'triangle', 0.06);
  }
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

  const accentVoices = voices.filter((v) =>
    preferredLangs.some((lang) => v.lang.toLowerCase() === lang.toLowerCase())
  );
  const englishVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));

  let matchedVoice: SpeechSynthesisVoice | undefined;
  if (gender !== 'neutral') {
    matchedVoice =
      accentVoices.find((v) => detectVoiceGender(v.name) === gender) ||
      accentVoices[0] ||
      englishVoices.find((v) => detectVoiceGender(v.name) === gender) ||
      englishVoices[0];
  } else {
    matchedVoice = accentVoices[0] || englishVoices[0];
  }

  if (matchedVoice) {
    utterance.voice = matchedVoice;
    utterance.lang = matchedVoice.lang;
  } else {
    utterance.lang = preferredLangs[0];
  }

  const detectedGender = matchedVoice ? detectVoiceGender(matchedVoice.name) : 'neutral';
  let pitch = accent === 'UK' ? 0.98 : accent === 'AU' ? 1.04 : 1.0;

  if (gender === 'female') {
    pitch = detectedGender === 'female' ? 1.04 : 1.2;
  } else if (gender === 'male') {
    pitch = detectedGender === 'male' ? 0.93 : 0.8;
  }

  utterance.rate = rate;
  utterance.pitch = pitch;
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
