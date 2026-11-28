import type { AccentType } from '../types/game';

const ACCENT_LANG_MAP: Record<AccentType, string[]> = {
  US: ['en-US', 'en_US'],
  UK: ['en-GB', 'en_GB'],
  AU: ['en-AU', 'en_AU'],
};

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

export function speakEvidenceAudio(
  text: string,
  accent: AccentType = 'US',
  rate = 0.95,
  onEnd?: () => void
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const preferredLangs = ACCENT_LANG_MAP[accent];

  const matchedVoice =
    voices.find((v) => preferredLangs.some((lang) => v.lang.toLowerCase() === lang.toLowerCase())) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('en'));

  if (matchedVoice) {
    utterance.voice = matchedVoice;
    utterance.lang = matchedVoice.lang;
  } else {
    utterance.lang = preferredLangs[0];
  }

  utterance.rate = rate;
  utterance.pitch = accent === 'UK' ? 0.98 : accent === 'AU' ? 1.04 : 1.0;

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
  return true;
}

export function stopEvidenceAudio(): void {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
