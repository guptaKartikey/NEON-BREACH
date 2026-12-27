/**
 * NEON BREACH // Application Entry Point
 * Automatically initializes all subsystems on page load with zero user prompt.
 */
(function () {
  'use strict';

  function startDigitalClock(elementId) {
    const clockEl = document.getElementById(elementId);
    if (!clockEl) return null;

    const update = () => {
      const now = new Date();
      const hh = String(now.getUTCHours()).padStart(2, '0');
      const mm = String(now.getUTCMinutes()).padStart(2, '0');
      const ss = String(now.getUTCSeconds()).padStart(2, '0');
      clockEl.textContent = `${hh}:${mm}:${ss}`;
    };

    update();
    return setInterval(update, 1000);
  }

  function init() {
    startDigitalClock('digital-clock');

    const matrix = new window.NeonMatrix('matrix-canvas');
    matrix.start();

    const audio = new window.NeonAudio('btn-sound-toggle', 'sound-btn-label');
    new window.NeonFullscreen('btn-fullscreen-toggle', 'fullscreen-btn-label');

    const terminal = new window.NeonTerminal({
      outputId: 'terminal-output',
      bufferId: 'terminal-typing-buffer',
      lineCountId: 'terminal-line-count',
      audio,
    });

    const dashboard = new window.NeonDashboard();
    dashboard.start();

    const sequence = new window.NeonSequence({
      terminal,
      dashboard,
      matrix,
      audio,
    });
    sequence.start();

    window.addEventListener('beforeunload', () => {
      sequence.destroy();
      terminal.destroy();
      dashboard.stop();
      matrix.stop();
      audio.stopAmbience();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
