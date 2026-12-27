/**
 * NEON BREACH // 5-Stage Continuous Cinematic Sequence
 * Orchestrates Initialization, Terminal Activity, Scanning, Security Alerts, and Countdown.
 */
(function (global) {
  'use strict';

  const STAGE_ONE_LINES = [
    { text: '[SYS] Initializing core protocols...', category: 'green' },
    { text: '[NET] Establishing secure connection...', category: 'green' },
    { text: '[NET] Establishing encrypted channel...', category: 'white' },
    { text: '[SYS] Initializing terminal...', category: 'green' },
    { text: '[NET] Connecting to remote node...', category: 'green' },
    { text: '[NET] Connection established.', category: 'white' },
  ];

  const STAGE_TWO_LINES = [
    { text: '[SCAN] Analyzing network signals...', category: 'green' },
    { text: '[SYS] Loading diagnostic modules...', category: 'green' },
    { text: '[SEC] Loading security modules...', category: 'white' },
    { text: '[PROC] Running diagnostic routines...', category: 'green' },
    { text: '[PROC] Initializing background processes...', category: 'green' },
    { text: '[SYS] Processing system events...', category: 'white' },
    { text: '[NET] Monitoring connection...', category: 'green' },
    { text: '[SEC] Checking security permissions...', category: 'yellow' },
  ];

  const STAGE_THREE_LINES = [
    { text: '[SCAN] Analyzing network configuration...', category: 'green' },
    { text: '[SEC] Monitoring security status...', category: 'green' },
    { text: '[SCAN] Deep packet telemetry sweep in progress...', category: 'white' },
    { text: '[WARN] Unusual activity detected...', category: 'yellow' },
    { text: '[WARN] Elevated entropy on gateway port 443...', category: 'yellow' },
  ];

  const STAGE_FOUR_ALERTS = [
    { badge: 'UNUSUAL ACTIVITY DETECTED', code: 'SEC-LVL // ELEVATED', msg: 'Anomalous packet signature intercepted on primary interface.' },
    { badge: 'SECURITY WARNING', code: 'SEC-LVL // HIGH', msg: 'Unauthorized handshake attempt blocked by perimeter filter.' },
    { badge: 'CRITICAL STATUS', code: 'SEC-LVL // CRITICAL', msg: 'Core telemetry threshold exceeded — isolating active session.' },
    { badge: 'SYSTEM ALERT', code: 'SEC-LVL // BREACH WATCH', msg: 'Multi-vector probe detected across encrypted tunnel.' },
    { badge: 'CONNECTION INTERRUPTED', code: 'SEC-LVL // FAIL-SAFE', msg: 'Primary node link unstable — initiating automatic lockdown.' },
  ];

  class CinematicSequence {
    constructor(deps) {
      this.terminal = deps.terminal;
      this.dashboard = deps.dashboard;
      this.matrix = deps.matrix;
      this.audio = deps.audio;

      this.stageBadgeEl = document.getElementById('stage-indicator');
      this.scanBadgeEl = document.getElementById('scan-percent-badge');
      this.navConnEl = document.getElementById('nav-connection-status');
      this.navNetEl = document.getElementById('nav-network-status');

      this.warningPanelEl = document.getElementById('warning-panel');
      this.warningBadgeEl = document.getElementById('warning-badge');
      this.warningCodeEl = document.getElementById('warning-code');
      this.warningMsgEl = document.getElementById('warning-message');

      this.countdownOverlayEl = document.getElementById('countdown-overlay');
      this.countdownNumEl = document.getElementById('countdown-number');
      this.countdownBarEl = document.getElementById('countdown-bar-fill');
      this.blackScreenOverlayEl = document.getElementById('black-screen-overlay');
      this.blackoutPopupEl = document.getElementById('blackout-status-popup');

      this.timers = [];
      this.scanInterval = null;
      this.countdownInterval = null;
      this.ambientFeedTimer = null;
      this.cycleCount = 0;
    }

    schedule(fn, delay) {
      const id = setTimeout(fn, delay);
      this.timers.push(id);
      return id;
    }

    clearTimers() {
      this.timers.forEach((id) => clearTimeout(id));
      this.timers = [];
      clearInterval(this.scanInterval);
      clearInterval(this.countdownInterval);
      clearInterval(this.ambientFeedTimer);
    }

    start() {
      this.runStageOne();
      this.startAmbientFeed();
    }

    startAmbientFeed() {
      const events = [
        'TLS-1.3 session key rotated',
        'Kernel integrity hash verified',
        'Heuristic filter rule #409 applied',
        'Remote node heartbeat acknowledged',
        'Packet buffer flushed cleanly',
        'Firewall state table synchronized',
      ];
      this.ambientFeedTimer = setInterval(() => {
        const msg = events[Math.floor(Math.random() * events.length)];
        const level = document.body.classList.contains('state-alert') ? 'alert' : 'nominal';
        this.dashboard.pushActivity(msg, level);
      }, 3200);
    }

    setStageUI(stageText, bodyClass) {
      document.body.classList.remove('state-boot', 'state-active', 'state-scanning', 'state-alert');
      if (bodyClass) document.body.classList.add(bodyClass);
      if (this.stageBadgeEl) this.stageBadgeEl.textContent = stageText;
    }

    setWarningPanel(badge, code, msg, critical) {
      if (this.warningBadgeEl) this.warningBadgeEl.textContent = badge;
      if (this.warningCodeEl) this.warningCodeEl.textContent = code;
      if (this.warningMsgEl) this.warningMsgEl.textContent = msg;
      if (this.warningPanelEl) {
        this.warningPanelEl.classList.toggle('is-critical', Boolean(critical));
      }
    }

    /* Stage 1 – Initialization */
    runStageOne() {
      this.setStageUI('STAGE 01: INIT', 'state-boot');
      if (this.navConnEl) this.navConnEl.textContent = 'ESTABLISHING';
      if (this.navNetEl) this.navNetEl.textContent = 'SYNC';

      const envLine = this.buildSafeEnvTelemetry();
      this.terminal.enqueueBatch([...STAGE_ONE_LINES, envLine], 520);

      this.schedule(() => {
        if (this.navConnEl) this.navConnEl.textContent = 'ENCRYPTED';
        if (this.navNetEl) this.navNetEl.textContent = 'ACTIVE';
        this.dashboard.pushActivity('Encrypted channel established', 'nominal');
        this.runStageTwo();
      }, 4600);
    }

    buildSafeEnvTelemetry() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cores = navigator.hardwareConcurrency || 4;
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC';
      const conn = navigator.connection && navigator.connection.effectiveType
        ? navigator.connection.effectiveType.toUpperCase()
        : 'TLS';
      return {
        text: `[ENV] Viewport: ${w}x${h} | Threads: ${cores} | TZ: ${tz} | Link: ${conn}`,
        category: 'white',
      };
    }

    /* Stage 2 – Terminal Activity */
    runStageTwo() {
      this.cycleCount += 1;
      this.setStageUI('STAGE 02: ACTIVE', 'state-active');
      this.matrix.setAlertMode(false);
      this.dashboard.setThreatLevel('nominal');
      this.setWarningPanel(
        'PERIMETER MONITOR',
        'SEC-LVL // NOMINAL',
        'Continuous heuristic packet inspection active across primary gateway.',
        false
      );

      this.terminal.enqueueBatch(STAGE_TWO_LINES, 680);

      this.schedule(() => {
        this.runStageThree();
      }, 6400);
    }

    /* Stage 3 – Scanning Effects */
    runStageThree() {
      this.setStageUI('STAGE 03: SCANNING', 'state-scanning');
      this.dashboard.setThreatLevel('scanning');
      this.dashboard.pushActivity('Deep network & integrity scan started', 'warn');

      this.setWarningPanel(
        'HEURISTIC SCAN ACTIVE',
        'SEC-LVL // DIAGNOSTIC',
        'Scanning encrypted sub-channels and verifying kernel checksums...',
        false
      );

      this.terminal.enqueueBatch(STAGE_THREE_LINES, 750);

      let pct = 0;
      clearInterval(this.scanInterval);
      this.scanInterval = setInterval(() => {
        pct = Math.min(100, pct + Math.floor(4 + Math.random() * 9));
        if (this.scanBadgeEl) {
          this.scanBadgeEl.textContent = `${String(pct).padStart(2, '0')}%`;
        }
        if (pct >= 100) {
          clearInterval(this.scanInterval);
        }
      }, 280);

      this.schedule(() => {
        clearInterval(this.scanInterval);
        if (this.scanBadgeEl) this.scanBadgeEl.textContent = '100%';
        this.runStageFour();
      }, 5400);
    }

    /* Stage 4 – Security Alerts */
    runStageFour() {
      this.setStageUI('STAGE 04: ALERT', 'state-alert');
      this.matrix.setAlertMode(true);
      this.dashboard.setThreatLevel('alert');
      if (this.navConnEl) this.navConnEl.textContent = 'UNSTABLE';
      if (this.navNetEl) this.navNetEl.textContent = 'ALERT';

      STAGE_FOUR_ALERTS.forEach((alert, idx) => {
        this.schedule(() => {
          this.setWarningPanel(alert.badge, alert.code, alert.msg, true);
          this.terminal.enqueue(`[ALERT] ${alert.badge}: ${alert.msg}`, 'red', 12);
          this.dashboard.pushActivity(alert.badge, 'alert');
          if (this.audio) {
            this.audio.playWarningAlarm();
            this.audio.vibrate([70, 40, 90]);
          }
        }, idx * 1450);
      });

      this.schedule(() => {
        this.runStageFive();
      }, STAGE_FOUR_ALERTS.length * 1450 + 600);
    }

    /* Stage 5 – Countdown (10 to 1), then continue terminal activity */
    runStageFive() {
      this.setStageUI('STAGE 05: LOCKDOWN', 'state-alert');
      if (this.countdownOverlayEl) {
        this.countdownOverlayEl.classList.add('is-active');
        this.countdownOverlayEl.setAttribute('aria-hidden', 'false');
      }

      let count = 10;
      const renderTick = () => {
        if (this.countdownNumEl) {
          this.countdownNumEl.textContent = String(count);
          this.countdownNumEl.classList.remove('is-ticking');
          void this.countdownNumEl.offsetWidth; // Reflow to retrigger zoom keyframe
          this.countdownNumEl.classList.add('is-ticking');
        }
        if (this.countdownBarEl) {
          this.countdownBarEl.style.width = `${(count / 10) * 100}%`;
        }
        if (this.audio) {
          this.audio.playCountdownTick(count);
          this.audio.vibrate(count <= 3 ? [60, 30, 60] : 35);
        }
      };

      renderTick();

      clearInterval(this.countdownInterval);
      this.countdownInterval = setInterval(() => {
        count -= 1;
        if (count >= 1) {
          renderTick();
        } else {
          clearInterval(this.countdownInterval);
          this.finishCountdown();
        }
      }, 950);
    }

    finishCountdown() {
      if (this.countdownOverlayEl) {
        this.countdownOverlayEl.classList.remove('is-active');
        this.countdownOverlayEl.setAttribute('aria-hidden', 'true');
      }

      this.clearTimers();
      document.body.classList.add('state-poweroff');
      if (this.audio) {
        this.audio.playPowerOff();
        this.audio.stopAmbience();
      }

      setTimeout(() => {
        if (this.blackScreenOverlayEl) {
          this.blackScreenOverlayEl.classList.add('is-active');
          this.blackScreenOverlayEl.setAttribute('aria-hidden', 'false');
        }
        if (this.matrix) this.matrix.stop();
        if (this.dashboard) this.dashboard.stop();

        if (this.blackoutPopupEl) {
          this.blackoutPopupEl.classList.add('is-visible');
          if (this.audio) this.audio.playNotification();

          setTimeout(() => {
            if (this.blackoutPopupEl) {
              this.blackoutPopupEl.classList.remove('is-visible');
            }
          }, 2000);
        }
      }, 320);
    }

    destroy() {
      this.clearTimers();
    }
  }

  global.NeonSequence = CinematicSequence;
})(window);
