import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

let cachedTurkishVoice = null;
let initialized = false;

const isNative = () => Capacitor.isNativePlatform();

function selectTurkishVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  const exact = voices.find((v) => v.lang && v.lang.toLowerCase() === 'tr-tr');
  const partial = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('tr'));
  cachedTurkishVoice = exact || partial || null;
  return cachedTurkishVoice;
}

export function initSpeech() {
  if (isNative()) return;
  if (initialized || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  initialized = true;
  selectTurkishVoice();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', selectTurkishVoice);
  }
}

export function stopSpeech() {
  if (isNative()) {
    TextToSpeech.stop().catch(() => {});
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore SpeechSynthesis errors on restricted browsers
  }
}

export function speakTurkish(text, enabled = true) {
  if (!enabled || !text) return;

  if (isNative()) {
    TextToSpeech.stop()
      .catch(() => {})
      .finally(() => {
        TextToSpeech.speak({
          text,
          lang: 'tr-TR',
          rate: 0.92,
          pitch: 1.12,
          volume: 1.0,
          category: 'ambient',
        }).catch(() => {});
      });
    return;
  }

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

  initSpeech();
  stopSpeech();

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.92;
    utterance.pitch = 1.12;
    utterance.volume = 1;
    if (cachedTurkishVoice) {
      utterance.voice = cachedTurkishVoice;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore SpeechSynthesis playback errors
  }
}
