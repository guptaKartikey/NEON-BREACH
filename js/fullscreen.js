/**
 * NEON BREACH // Single-Tap Fullscreen Controller
 * Attempts fullscreen on load and enters fullscreen on the first single tap/click.
 * ESC and normal browser navigation always remain enabled.
 */
(function (global) {
  'use strict';

  class FullscreenController {
    constructor() {
      this.lastTriggerTime = 0;
      this.requestFullscreen = this.requestFullscreen.bind(this);
      this.init();
    }

    init() {
      // Attempt on load (succeeds only where browser policy permits)
      this.requestFullscreen();

      ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((evt) => {
        window.addEventListener(evt, this.requestFullscreen, { passive: true });
      });
    }

    isFullscreen() {
      return Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    }

    requestFullscreen() {
      if (this.isFullscreen()) return;
      const now = Date.now();
      if (now - this.lastTriggerTime < 400) return;
      this.lastTriggerTime = now;

      const root = document.documentElement;
      const enter = root.requestFullscreen || root.webkitRequestFullscreen;
      if (enter) {
        try {
          Promise.resolve(enter.call(root)).catch(() => {});
        } catch (_) {}
      }
    }
  }

  global.NeonFullscreen = FullscreenController;
})(window);
