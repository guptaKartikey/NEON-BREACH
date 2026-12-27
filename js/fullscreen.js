/**
 * NEON BREACH // Optional Fullscreen Controller
 * Enters/exits fullscreen strictly on explicit user action; ESC works natively.
 */
(function (global) {
  'use strict';

  class FullscreenController {
    constructor(buttonId, labelId) {
      this.btn = document.getElementById(buttonId);
      this.labelEl = document.getElementById(labelId);
      if (!this.btn) return;

      this.updateState = this.updateState.bind(this);
      this.toggle = this.toggle.bind(this);

      this.btn.addEventListener('click', this.toggle);
      document.addEventListener('fullscreenchange', this.updateState);
      document.addEventListener('webkitfullscreenchange', this.updateState);
      this.updateState();
    }

    isFullscreen() {
      return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    }

    toggle() {
      if (this.isFullscreen()) {
        const exit = document.exitFullscreen || document.webkitExitFullscreen;
        if (exit) {
          Promise.resolve(exit.call(document)).catch(() => {});
        }
      } else {
        const root = document.documentElement;
        const enter = root.requestFullscreen || root.webkitRequestFullscreen;
        if (enter) {
          Promise.resolve(enter.call(root)).catch(() => {});
        }
      }
    }

    updateState() {
      const active = this.isFullscreen();
      if (this.btn) {
        this.btn.setAttribute('aria-pressed', String(active));
      }
      if (this.labelEl) {
        this.labelEl.textContent = active ? 'EXIT' : 'FULL';
      }
    }
  }

  global.NeonFullscreen = FullscreenController;
})(window);
