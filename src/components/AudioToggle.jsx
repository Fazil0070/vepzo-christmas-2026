import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

class HolidayChimeEngine {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.phraseIdx = 0;
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  setEnabled(next) {
    this.enabled = next;
    if (next) {
      this.ensureContext();
      this.playSleighChime();
    }
  }

  // Gentle music-box celesta & sleigh-bell shimmer
  playSleighChime() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const phrases = [
      [659.25, 783.99, 1046.5, 1318.5], // E5 G5 C6 E6
      [587.33, 783.99, 987.77, 1174.66], // D5 G5 B5 D6
      [523.25, 659.25, 783.99, 1046.5], // C5 E5 G5 C6
    ];
    const notes = phrases[this.phraseIdx % phrases.length];
    this.phraseIdx += 1;

    const now = ctx.currentTime;
    notes.forEach((freq, i) => {
      const t0 = now + i * 0.085;
      [1, 2.0, 3.98].forEach((ratio, p) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq * ratio, t0);

        const peak = p === 0 ? 0.06 : p === 1 ? 0.022 : 0.009;
        const decay = p === 0 ? 1.4 : 0.65;

        gain.gain.setValueAtTime(0.0001, t0);
        gain.gain.exponentialRampToValueAtTime(peak, t0 + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(t0);
        osc.stop(t0 + decay + 0.04);
      });
    });
  }

  playDoorOpenBell() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    // Warm ascending music-box arpeggio when wax-seal double doors part
    const arpeggio = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    const now = ctx.currentTime;

    arpeggio.forEach((freq, idx) => {
      const start = now + idx * 0.095;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);

      gain.gain.setValueAtTime(0.0001, start);
      gain.gain.exponentialRampToValueAtTime(0.055, start + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.65);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.7);
    });
  }

  playSoftTick() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(1040, now);
    osc.frequency.exponentialRampToValueAtTime(520, now + 0.03);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.035);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.04);
  }
}

export const soundEngine = new HolidayChimeEngine();

export default function AudioToggle({ audioEnabled, onToggle }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={audioEnabled}
      aria-label={audioEnabled ? 'Mute sleigh-bell chimes' : 'Unmute sleigh-bell chimes'}
      className={`luxury-btn fixed right-4 top-4 z-[70] inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] shadow-md sm:right-6 sm:top-6 ${
        audioEnabled ? 'btn-fixed-crimson' : 'btn-fixed-pine'
      }`}
    >
      {audioEnabled ? (
        <Volume2 size={14} className="text-gold" />
      ) : (
        <VolumeX size={14} className="text-gold" />
      )}
      <span className="hidden sm:inline">{audioEnabled ? 'Chimes On' : 'Chimes Muted'}</span>
    </button>
  );
}
