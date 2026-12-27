/**
 * NEON BREACH // Matrix Background Engine
 * Optimized HTML5 Canvas falling-character rain with variable column speeds.
 */
(function (global) {
  'use strict';

  const GLYPHS =
    'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF#$%*+=<>';

  class MatrixRain {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;

      this.ctx = this.canvas.getContext('2d', { alpha: true });
      this.rafId = null;
      this.lastFrameTime = 0;
      this.frameInterval = 42; // ~24 fps for low CPU & authentic terminal cadence
      this.fontSize = 15;
      this.columns = 0;
      this.drops = [];
      this.speeds = [];
      this.alertMode = false;
      this.resizeTimer = null;

      this.reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      this.handleResize = this.handleResize.bind(this);
      this.render = this.render.bind(this);

      this.setupCanvas();
      window.addEventListener('resize', this.handleResize, { passive: true });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
          this.stop();
        } else {
          this.start();
        }
      });
    }

    setupCanvas() {
      if (!this.canvas || !this.ctx) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = window.innerWidth;
      const height = window.innerHeight;

      this.width = width;
      this.height = height;
      this.canvas.width = Math.floor(width * dpr);
      this.canvas.height = Math.floor(height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      this.fontSize = width < 640 ? 13 : 15;
      this.columns = Math.max(1, Math.floor(width / this.fontSize));
      this.drops = new Array(this.columns);
      this.speeds = new Array(this.columns);

      for (let i = 0; i < this.columns; i++) {
        this.drops[i] = Math.random() * -(height / this.fontSize);
        this.speeds[i] = 0.55 + Math.random() * 1.15;
      }

      this.ctx.fillStyle = '#020403';
      this.ctx.fillRect(0, 0, width, height);
    }

    handleResize() {
      clearTimeout(this.resizeTimer);
      this.resizeTimer = setTimeout(() => {
        this.setupCanvas();
      }, 150);
    }

    setAlertMode(isAlert) {
      this.alertMode = Boolean(isAlert);
    }

    start() {
      if (!this.canvas || !this.ctx || this.rafId !== null) return;
      if (this.reducedMotionQuery && this.reducedMotionQuery.matches) {
        this.drawStaticFrame();
        return;
      }
      this.lastFrameTime = performance.now();
      this.rafId = requestAnimationFrame(this.render);
    }

    stop() {
      if (this.rafId !== null) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    drawStaticFrame() {
      this.ctx.fillStyle = 'rgba(2, 4, 3, 0.92)';
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.ctx.font = `${this.fontSize}px monospace`;
      this.ctx.fillStyle = 'rgba(0, 255, 102, 0.35)';
      for (let i = 0; i < this.columns; i += 2) {
        const char = GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
        const y = Math.floor(Math.random() * (this.height / this.fontSize)) * this.fontSize;
        this.ctx.fillText(char, i * this.fontSize, y);
      }
    }

    render(now) {
      this.rafId = requestAnimationFrame(this.render);
      if (now - this.lastFrameTime < this.frameInterval) return;
      this.lastFrameTime = now;

      this.ctx.fillStyle = 'rgba(2, 4, 3, 0.12)';
      this.ctx.fillRect(0, 0, this.width, this.height);
      this.ctx.font = `${this.fontSize}px monospace`;

      for (let i = 0; i < this.columns; i++) {
        const char = GLYPHS.charAt(Math.floor(Math.random() * GLYPHS.length));
        const x = i * this.fontSize;
        const y = this.drops[i] * this.fontSize;

        if (this.alertMode && Math.random() < 0.12) {
          this.ctx.fillStyle = '#ff3355';
        } else if (Math.random() < 0.06) {
          this.ctx.fillStyle = '#b8ffcf';
        } else {
          this.ctx.fillStyle = '#00e65c';
        }

        this.ctx.fillText(char, x, y);

        if (y > this.height && Math.random() > 0.975) {
          this.drops[i] = 0;
          this.speeds[i] = 0.55 + Math.random() * 1.15;
        } else {
          this.drops[i] += this.speeds[i] * (this.alertMode ? 1.25 : 1);
        }
      }
    }
  }

  global.NeonMatrix = MatrixRain;
})(window);
