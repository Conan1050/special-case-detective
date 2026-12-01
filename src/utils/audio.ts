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

export function playCapybaraWhine(enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();
  const now = ctx.currentTime;
  [0, 0.42].forEach((offset, i) => {
    const osc = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const g = ctx.createGain();
    osc.type = 'triangle';
    const base = i === 0 ? 340 : 390;
    osc.frequency.setValueAtTime(base, now + offset);
    osc.frequency.linearRampToValueAtTime(base + 85, now + offset + 0.14);
    osc.frequency.exponentialRampToValueAtTime(240, now + offset + 0.36);
    lfo.frequency.setValueAtTime(18, now + offset);
    lfoGain.gain.setValueAtTime(16, now + offset);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);
    g.gain.setValueAtTime(0.001, now + offset);
    g.gain.linearRampToValueAtTime(0.14, now + offset + 0.05);
    g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.38);
    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now + offset);
    lfo.start(now + offset);
    osc.stop(now + offset + 0.39);
    lfo.stop(now + offset + 0.39);
  });
}

export function playCapybaraAnnoyed(enabled = true): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  if (ctx.state === 'suspended') void ctx.resume();
  const now = ctx.currentTime;
  [0, 0.2].forEach((offset) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const g = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(270, now + offset);
    osc.frequency.exponentialRampToValueAtTime(125, now + offset + 0.12);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(950, now + offset);
    g.gain.setValueAtTime(0.14, now + offset);
    g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.14);
    osc.connect(filter);
    filter.connect(g);
    g.connect(ctx.destination);
    osc.start(now + offset);
    osc.stop(now + offset + 0.15);
  });
  const bufSize = Math.floor(ctx.sampleRate * 0.16);
  const buf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < bufSize; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / bufSize);
  const noise = ctx.createBufferSource();
  noise.buffer = buf;
  const bp = ctx.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.setValueAtTime(1500, now + 0.45);
  bp.frequency.exponentialRampToValueAtTime(400, now + 0.6);
  const ng = ctx.createGain();
  ng.gain.setValueAtTime(0.24, now + 0.45);
  ng.gain.exponentialRampToValueAtTime(0.001, now + 0.61);
  noise.connect(bp);
  bp.connect(ng);
  ng.connect(ctx.destination);
  noise.start(now + 0.45);
}

/** Plays Nong Tui's real recorded spit SFX from public/sfx/nongtui-spit.mp3, pitch/length tuned for capybara. */
export function playNongTuiSpitSfx(enabled = true): HTMLAudioElement | null {
  if (!enabled || typeof Audio === 'undefined') return null;
  try {
    const audio = new Audio('/sfx/nongtui-spit.mp3') as HTMLAudioElement & {
      preservesPitch?: boolean;
    };
    audio.volume = 0.88;
    // Slightly faster & higher-pitched so it sounds crisp and cute for Nong Tui
    audio.playbackRate = 1.18;
    if ('preservesPitch' in audio) {
      audio.preservesPitch = false;
    }
    audio.currentTime = 0.05;
    void audio.play().catch(() => {
      playCapybaraAnnoyed(enabled);
    });
    // Trim cleanly to match the 1.3s spit flight
    window.setTimeout(() => {
      if (!audio.paused) {
        audio.pause();
        audio.currentTime = 0;
      }
    }, 1250);
    return audio;
  } catch {
    playCapybaraAnnoyed(enabled);
    return null;
  }
}

/** Plays Nong Tui's burp SFX from public/sfx/nongtui-burp.mp3, pitch/length tuned for a cute capybara. */
export function playNongTuiBurpSfx(enabled = true): HTMLAudioElement | null {
  if (!enabled || typeof Audio === 'undefined') return null;
  try {
    const audio = new Audio('/sfx/nongtui-burp.mp3') as HTMLAudioElement & {
      preservesPitch?: boolean;
    };
    audio.volume = 0.85;
    // Slightly faster + higher pitch (preservesPitch = false) so it fits a small chubby capybara
    audio.playbackRate = 1.28;
    if ('preservesPitch' in audio) {
      audio.preservesPitch = false;
    }
    audio.currentTime = 0.08;
    void audio.play().catch(() => {
      playCapybaraAnnoyed(enabled);
    });
    // Trim tail cleanly after ~1.15s
    window.setTimeout(() => {
      if (!audio.paused) {
        audio.pause();
        audio.currentTime = 0;
      }
    }, 1150);
    return audio;
  } catch {
    playCapybaraAnnoyed(enabled);
    return null;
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
  onWordIndex?: (wordIdx: number) => void,
  suspectId?: string
): boolean {
  if (suspectId === 's-nongtui') {
    if (text.toLowerCase().includes('burp')) {
      playNongTuiBurpSfx(true);
      window.setTimeout(() => onEnd?.(), 900);
    } else {
      playCapybaraAnnoyed(true);
      window.setTimeout(() => onEnd?.(), 650);
    }
    return true;
  }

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

  let matchedVoice = selectBestVoice(voices, accent, gender);
  let customPitch = computeNaturalPitch(matchedVoice?.name, gender);
  let customRate = rate;

  if (suspectId === 's-frame') {
    const thVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('th'));
    const maleTh = thVoices.find((v) =>
      ['niwat', 'pattara', 'male'].some((h) => v.name.toLowerCase().includes(h))
    );
    const googleTh = thVoices.find((v) => v.name.toLowerCase().includes('google'));
    const localTh = thVoices.find((v) => !v.name.toLowerCase().includes('natural'));
    const chosenTh = maleTh ?? googleTh ?? localTh ?? thVoices[0];
    if (chosenTh) {
      matchedVoice = chosenTh;
      const isNativeMale = ['niwat', 'pattara', 'male'].some((h) =>
        chosenTh.name.toLowerCase().includes(h)
      );
      customPitch = isNativeMale ? 0.95 : 0.72;
      customRate = Math.min(1.0, rate * 0.92);
      // Use Thai phonetic karaoke text so Thai TTS cannot switch to fluent English!
      utterance.text =
        'ไอ จัสท์ เวค อัพ เซล ข้าวแกง, เดน ไอ ซี วัน แชโดว์ เนียร์ เดอะ วีไอพี เทเบิล. เน็กซ์ มินิท, ไชนี แฟลช ไดร์ฟ กอน ออลเรดี้ ครับ!';
    } else {
      // Fallback if device has zero Thai voices: distinct deep slow English voice
      customPitch = 0.82;
      customRate = Math.max(0.65, rate * 0.78);
      utterance.text = `${text} krub!`;
    }
  } else if (suspectId === 's-shiroko') {
    const usFemales = voices.filter(
      (v) => v.lang.toLowerCase().startsWith('en-us') && detectVoiceGender(v.name) === 'female'
    );
    const shirokoVoice = usFemales.find((v) =>
      ['aria', 'ava', 'michelle', 'samantha', 'zira'].some((h) => v.name.toLowerCase().includes(h))
    );
    if (shirokoVoice || usFemales[0]) matchedVoice = shirokoVoice ?? usFemales[0];
    customPitch = text.toLowerCase().includes('nong tui') ? 1.04 : 0.98;
    customRate = rate * 0.98;
  } else if (suspectId === 's-rita') {
    const usFemales = voices.filter(
      (v) => v.lang.toLowerCase().startsWith('en-us') && detectVoiceGender(v.name) === 'female'
    );
    const ritaVoice = usFemales.find((v) =>
      ['jenny', 'google us', 'emma', 'ana'].some((h) => v.name.toLowerCase().includes(h))
    );
    if (ritaVoice) matchedVoice = ritaVoice;
    else if (usFemales.length > 1) matchedVoice = usFemales[1];
    customPitch = 1.06;
    customRate = Math.min(1.2, rate * 1.08);
  } else if (suspectId === 's-conan') {
    customPitch = 1.02;
    customRate = rate * 0.98;
  } else if (suspectId === 's-ton') {
    customPitch = 0.86;
    customRate = rate * 0.98;
  }

  if (matchedVoice) {
    utterance.voice = matchedVoice;
    utterance.lang = matchedVoice.lang;
  } else {
    utterance.lang = suspectId === 's-frame' ? 'th-TH' : preferredLangs[0];
  }

  utterance.rate = customRate;
  utterance.pitch = customPitch;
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
  let fallbackStepTimer: number | undefined;
  const wordsList = text.match(/\S+/g) ?? [];

  const finishOnce = () => {
    if (finished) return;
    finished = true;
    window.clearTimeout(fallbackTimer);
    if (fallbackStepTimer !== undefined) {
      window.clearTimeout(fallbackStepTimer);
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
        if (fallbackStepTimer !== undefined) {
          window.clearTimeout(fallbackStepTimer);
          fallbackStepTimer = undefined;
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

    const scheduleNextWord = () => {
      if (finished || boundarySupported) return;
      const curWord = wordsList[fallbackWordIdx] ?? '';
      const cleanLen = curWord.replace(/[^a-zA-Z0-9]/g, '').length;
      const punctPause = /[.!?]$/.test(curWord) ? 320 : /[,;:—]$/.test(curWord) ? 180 : 0;
      const baseMs = 115 + cleanLen * 44 + punctPause;
      const delayMs = Math.max(130, Math.round(baseMs / Math.max(0.55, customRate)));

      fallbackStepTimer = window.setTimeout(() => {
        if (finished || boundarySupported) return;
        fallbackWordIdx += 1;
        if (fallbackWordIdx < wordStarts.length) {
          onWordIndex(fallbackWordIdx);
          scheduleNextWord();
        }
      }, delayMs);
    };

    utterance.onstart = () => {
      if (!finished && !boundarySupported) {
        scheduleNextWord();
      }
    };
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
