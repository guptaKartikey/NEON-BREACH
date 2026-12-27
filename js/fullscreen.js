/**
 * NEON BREACH // Fullscreen Controller
 * Attempts fullscreen on load and falls back to first user interaction per browser policy.
 * ESC and normal browser navigation always remain enabled.
 */
(function (global) {
  'use strict';

  class FullscreenController {
    constructor() {
      this.attemptedOnInteraction = false;
      this.onFirstInteraction = this.onFirstInteraction.bind(this);
      this.init();
    }

    init() {
      this.requestFullscreen();

      ['pointerdown', 'touchstart', 'keydown'].forEach((evt) => {
        window.addEventListener(evt, this.onFirstInteraction, { passive: true, once: true });
      });
    }

    isFullscreen() {
      return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    }

    requestFullscreen() {
      if (this.isFullscreen()) return;
      const root = document.documentElement;
      const enter = root.requestFullscreen || root.webkitRequestFullscreen;
      if (enter) {
        try {
          Promise.resolve(enter.call(root)).catch(() => {});
        } catch (_) {}
      }
    }

    onFirstInteraction() {
      if (this.attemptedOnInteraction) return;
      this.attemptedOnInteraction = true;
      this.requestFullscreen();
    }
  }

  global.NeonFullscreen = FullscreenController;
})(window);
