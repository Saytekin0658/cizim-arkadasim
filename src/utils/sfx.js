import { Capacitor } from '@capacitor/core';
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

let audioCtx = null;

function triggerImpact(style = ImpactStyle.Light) {
  if (!Capacitor.isNativePlatform()) return;
  Haptics.impact({ style }).catch(() => {});
}

function triggerSuccessHaptic() {
  if (!Capacitor.isNativePlatform()) return;
  Haptics.notification({ type: NotificationType.Success }).catch(() => {});
}

function getContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({ freq, endFreq = freq, duration = 0.12, type = 'sine', volume = 0.12, delay = 0 }) {
  const ctx = getContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== freq) {
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTap(enabled = true) {
  triggerImpact(ImpactStyle.Light);
  if (!enabled) return;
  playTone({ freq: 520, endFreq: 620, duration: 0.07, type: 'sine', volume: 0.09 });
}

export function playStep(enabled = true) {
  triggerImpact(ImpactStyle.Light);
  if (!enabled) return;
  playTone({ freq: 523.25, duration: 0.09, type: 'triangle', volume: 0.1 });
  playTone({ freq: 659.25, duration: 0.12, type: 'triangle', volume: 0.11, delay: 0.06 });
}

export function playBack(enabled = true) {
  triggerImpact(ImpactStyle.Light);
  if (!enabled) return;
  playTone({ freq: 493.88, endFreq: 392.0, duration: 0.1, type: 'sine', volume: 0.09 });
}

export function playCelebration(enabled = true) {
  triggerSuccessHaptic();
  if (!enabled) return;
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, idx) => {
    playTone({
      freq,
      duration: idx === notes.length - 1 ? 0.35 : 0.14,
      type: 'triangle',
      volume: 0.13,
      delay: idx * 0.09,
    });
  });
}
