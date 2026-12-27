/**
 * NEON BREACH // Web Audio API Synthesizer Engine
 * Generates procedural keystrokes, notifications, alarms, countdown tones, and ambience.
 */
(function (global) {
  'use strict';

  const SESSION_KEY = 'neon_breach_sound_enabled';

  class SoundEngine {
    constructor(toggleBtnId, labelId) {
      this.toggleBtn = document.getElementById(toggleBtnId);
      this.labelEl = document.getElementById(labelId);
      this.wave1 = document.getElementById('sound-wave-1');
      this.wave2 = document.getElementById('sound-wave-2');

      const saved = sessionStorage.getItem(SESSION_KEY);
      this.enabled = saved === null ? true : saved === 'true';

      this.ctx = null;
      this.masterGain = null;
      this.ambienceNode = null;
      this.ambienceGain = null;
      this.unlocked = false;

      this.unlockHandler = this.unlockAudio.bind(this);
      this.bindEvents();
      this.updateUI();
      this.tryInitialStart();
    }

    bindEvents() {
      if (this.toggleBtn) {
        this.toggleBtn.addEventListener('click', () => {
          this.toggle();
        });
      }

      ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
        window.addEventListener(evt, this.unlockHandler, { passive: true });
      });
    }

    ensureContext() {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return false;
        this.ctx = new AudioCtx();
        this.masterGain = this.ctx.createGain();
        this.masterGain.gain.value = this.enabled ? 0.32 : 0;
        this.masterGain.connect(this.ctx.destination);
      }
      return true;
    }

    tryInitialStart() {
      if (!this.enabled) return;
      if (!this.ensureContext()) return;
      if (this.ctx.state === 'running') {
        this.unlocked = true;
        this.startAmbience();
      }
    }

    unlockAudio() {
      if (!this.enabled) return;
      if (!this.ensureContext()) return;
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().then(() => {
          this.unlocked = true;
          this.startAmbience();
        }).catch(() => {});
      } else {
        this.unlocked = true;
        this.startAmbience();
      }
    }

    isReady() {
      return this.enabled && this.ctx && this.ctx.state === 'running';
    }

    toggle() {
      this.enabled = !this.enabled;
      sessionStorage.setItem(SESSION_KEY, String(this.enabled));

      if (this.enabled) {
        this.unlockAudio();
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setTargetAtTime(0.32, this.ctx.currentTime, 0.04);
        }
        this.playBeep(880, 0.06);
      } else {
        if (this.masterGain && this.ctx) {
          this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.04);
        }
        this.stopAmbience();
      }
      this.updateUI();
    }

    updateUI() {
      if (!this.toggleBtn) return;
      this.toggleBtn.setAttribute('aria-pressed', String(this.enabled));
      if (this.labelEl) {
        this.labelEl.textContent = this.enabled ? 'AUDIO ON' : 'MUTED';
      }
      if (this.wave1) this.wave1.style.opacity = this.enabled ? '1' : '0.2';
      if (this.wave2) this.wave2.style.opacity = this.enabled ? '1' : '0.2';
    }

    startAmbience() {
      if (!this.isReady() || this.ambienceNode) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const filter = this.ctx.createBiquadFilter();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(54, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(140, now);

      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.045, now + 1.2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.masterGain);

      osc.start(now);
      this.ambienceNode = osc;
      this.ambienceGain = gain;
    }

    stopAmbience() {
      if (this.ambienceNode && this.ctx) {
        try {
          this.ambienceNode.stop();
          this.ambienceNode.disconnect();
        } catch (_) {}
      }
      this.ambienceNode = null;
      this.ambienceGain = null;
    }

    playKeystroke() {
      if (!this.isReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(900 + Math.random() * 550, now);
      gain.gain.setValueAtTime(0.025, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.022);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.025);
    }

    playBeep(freq = 740, duration = 0.07) {
      if (!this.isReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.09, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + duration + 0.01);
    }

    playNotification() {
      if (!this.isReady()) return;
      this.playBeep(660, 0.07);
      setTimeout(() => this.playBeep(990, 0.09), 75);
    }

    playWarningAlarm() {
      if (!this.isReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(420, now);
      osc.frequency.linearRampToValueAtTime(240, now + 0.18);

      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.24);
    }

    playCountdownTick(num) {
      if (!this.isReady()) return;
      const isUrgent = num <= 3;
      const freq = isUrgent ? 1040 : 580;
      this.playBeep(freq, isUrgent ? 0.16 : 0.1);
    }

    playPowerOff() {
      if (!this.isReady()) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.32);

      gain.gain.setValueAtTime(0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);

      osc.connect(gain);
      gain.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.35);
    }

    vibrate(pattern) {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try {
          navigator.vibrate(pattern);
        } catch (_) {}
      }
    }
  }

  global.NeonAudio = SoundEngine;
})(window);
