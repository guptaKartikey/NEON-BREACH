/**
 * NEON BREACH // Security Dashboard & Activity Monitor Controller
 * Generates locally simulated telemetry metrics, progress bars, and live activity feed.
 */
(function (global) {
  'use strict';

  const MAX_FEED_ITEMS = 12;

  class DashboardController {
    constructor() {
      this.threatLevel = 'nominal'; // 'nominal' | 'scanning' | 'alert'
      this.feedEl = document.getElementById('activity-feed');
      this.modeTagEl = document.getElementById('dashboard-mode-tag');
      this.hexEl = document.getElementById('hex-stream-output');
      this.topoTagEl = document.getElementById('topology-status-tag');
      this.hexLines = [];
      this.hexOffset = 0x00a0;
      this.timer = null;

      this.cards = {
        network: document.querySelector('[data-metric="network"]'),
        monitoring: document.querySelector('[data-metric="monitoring"]'),
        connection: document.querySelector('[data-metric="connection"]'),
        analysis: document.querySelector('[data-metric="analysis"]'),
        processing: document.querySelector('[data-metric="processing"]'),
        integrity: document.querySelector('[data-metric="integrity"]'),
      };
    }

    start() {
      this.updateMetrics();
      this.pushActivity('Core telemetry daemon initialized', 'nominal');
      this.timer = setInterval(() => {
        this.updateMetrics();
      }, 1100);
    }

    stop() {
      clearInterval(this.timer);
      this.timer = null;
    }

    setThreatLevel(level) {
      this.threatLevel = level;
      if (this.modeTagEl) {
        this.modeTagEl.textContent =
          level === 'alert' ? 'ALERT' : level === 'scanning' ? 'SCAN' : 'LIVE';
      }
      if (this.topoTagEl) {
        this.topoTagEl.textContent =
          level === 'alert' ? 'REROUTE' : level === 'scanning' ? 'INSPECT' : 'ROUTING';
      }

      Object.values(this.cards).forEach((card) => {
        if (!card) return;
        card.classList.remove('is-warn', 'is-alert');
        if (level === 'scanning') {
          card.classList.add('is-warn');
        } else if (level === 'alert') {
          card.classList.add('is-alert');
        }
      });

      this.updateMetrics();
    }

    rand(min, max) {
      return min + Math.random() * (max - min);
    }

    setCard(key, valueText, subText, percent) {
      const valEl = document.getElementById(`val-${key}`);
      const subEl = document.getElementById(`sub-${key}`);
      const barEl = document.getElementById(`bar-${key}`);
      const clamped = Math.max(4, Math.min(100, percent));

      if (valEl) valEl.textContent = valueText;
      if (subEl) subEl.textContent = subText;
      if (barEl) barEl.style.width = `${clamped.toFixed(0)}%`;
    }

    updateMetrics() {
      const isAlert = this.threatLevel === 'alert';
      const isScan = this.threatLevel === 'scanning';

      const netPct = isAlert ? this.rand(38, 64) : this.rand(86, 99);
      const netMbps = isAlert ? this.rand(120, 290) : this.rand(420, 680);
      this.setCard('network', `${netPct.toFixed(1)}%`, `${netMbps.toFixed(0)} Mb/s`, netPct);

      const cpuPct = isAlert ? this.rand(78, 97) : isScan ? this.rand(55, 82) : this.rand(28, 52);
      this.setCard('monitoring', `${cpuPct.toFixed(1)}%`, isAlert ? '32 THREADS' : '16 THREADS', cpuPct);

      const ping = isAlert ? this.rand(68, 195) : this.rand(8, 22);
      const connBar = isAlert ? 42 : 90;
      this.setCard('connection', `${ping.toFixed(0)} ms`, isAlert ? 'RE-SYNC' : 'TLS-1.3', connBar);

      const secPct = isAlert ? this.rand(91, 99) : isScan ? this.rand(74, 96) : this.rand(70, 88);
      this.setCard('analysis', `${secPct.toFixed(1)}%`, isAlert ? 'ANOMALY' : 'HEURISTIC', secPct);

      const procPct = isAlert ? this.rand(82, 98) : this.rand(48, 76);
      this.setCard('processing', `${procPct.toFixed(1)}%`, isAlert ? 'HIGH LOAD' : 'DAEMONS OK', procPct);

      const intPct = isAlert ? this.rand(62, 84) : this.rand(98.2, 99.9);
      this.setCard('integrity', `${intPct.toFixed(1)}%`, isAlert ? 'CHECK REQ' : 'VERIFIED', intPct);

      // Update Activity Monitor processing bars
      for (let i = 1; i <= 3; i++) {
        const pct = isAlert ? this.rand(72, 99) : this.rand(40, 92);
        const valEl = document.getElementById(`proc-val-${i}`);
        const barEl = document.getElementById(`proc-bar-${i}`);
        if (valEl) valEl.textContent = `${pct.toFixed(0)}%`;
        if (barEl) barEl.style.width = `${pct.toFixed(0)}%`;
      }

      this.updateHexStream();
    }

    updateHexStream() {
      if (!this.hexEl) return;
      const bytes = [];
      for (let i = 0; i < 8; i++) {
        bytes.push(Math.floor(Math.random() * 256).toString(16).toUpperCase().padStart(2, '0'));
      }
      const addr = `0x${this.hexOffset.toString(16).toUpperCase().padStart(4, '0')}`;
      this.hexOffset = (this.hexOffset + 8) & 0xffff;
      this.hexLines.push(`${addr}: ${bytes.slice(0, 4).join(' ')}  ${bytes.slice(4).join(' ')}`);
      if (this.hexLines.length > 3) {
        this.hexLines.shift();
      }
      this.hexEl.textContent = this.hexLines.join('\n');
    }

    pushActivity(message, level = 'nominal') {
      if (!this.feedEl) return;

      const li = document.createElement('li');
      li.className = `activity-item ${level === 'alert' ? 'is-alert' : level === 'warn' ? 'is-warn' : ''}`;

      const ts = document.createElement('span');
      ts.className = 'activity-ts';
      ts.textContent = new Date().toTimeString().slice(0, 8);

      const text = document.createElement('span');
      text.className = 'activity-text';
      text.textContent = message;

      li.appendChild(ts);
      li.appendChild(text);
      this.feedEl.prepend(li);

      while (this.feedEl.childElementCount > MAX_FEED_ITEMS) {
        this.feedEl.removeChild(this.feedEl.lastElementChild);
      }
    }
  }

  global.NeonDashboard = DashboardController;
})(window);
