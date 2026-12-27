/**
 * NEON BREACH // Double-Tap Fullscreen Controller
 * Enters fullscreen on mobile double-tap or desktop double-click.
 * ESC and normal browser navigation always remain enabled.
 */
(function (global) {
  'use strict';

  const DOUBLE_TAP_DELAY_MS = 320;
  const MAX_TAP_DISTANCE_PX = 45;

  class FullscreenController {
    constructor() {
      this.lastTapTime = 0;
      this.lastTapX = 0;
      this.lastTapY = 0;
      this.lastTriggerTime = 0;

      this.handleTouchEnd = this.handleTouchEnd.bind(this);
      this.handleDoubleClick = this.handleDoubleClick.bind(this);
      this.init();
    }

    init() {
      // Attempt on load (succeeds only where browser policy permits)
      this.requestFullscreen();

      document.addEventListener('touchend', this.handleTouchEnd, { passive: true });
      document.addEventListener('dblclick', this.handleDoubleClick, { passive: true });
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

    handleTouchEnd(e) {
      if (!e.changedTouches || e.changedTouches.length !== 1) return;
      const touch = e.changedTouches[0];
      const now = Date.now();
      const dt = now - this.lastTapTime;
      const dx = Math.abs(touch.clientX - this.lastTapX);
      const dy = Math.abs(touch.clientY - this.lastTapY);

      if (dt > 0 && dt <= DOUBLE_TAP_DELAY_MS && dx <= MAX_TAP_DISTANCE_PX && dy <= MAX_TAP_DISTANCE_PX) {
        this.lastTapTime = 0;
        this.requestFullscreen();
      } else {
        this.lastTapTime = now;
        this.lastTapX = touch.clientX;
        this.lastTapY = touch.clientY;
      }
    }

    handleDoubleClick() {
      this.requestFullscreen();
    }
  }

  global.NeonFullscreen = FullscreenController;
})(window);
