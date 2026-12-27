/**
 * NEON BREACH // Terminal Animation Engine
 * Reusable character-by-character terminal with color categories and DOM line capping.
 */
(function (global) {
  'use strict';

  const MAX_LINES = 130;
  const CATEGORY_CLASS = {
    green: 'term-green',
    yellow: 'term-yellow',
    red: 'term-red',
    white: 'term-white',
  };

  class TerminalEngine {
    constructor(options) {
      this.outputEl = document.getElementById(options.outputId);
      this.bufferEl = document.getElementById(options.bufferId);
      this.lineCountEl = document.getElementById(options.lineCountId);
      this.promptLineEl = document.getElementById('terminal-prompt-line');
      this.inputEl = document.getElementById('terminal-user-input');
      this.viewportEl = this.outputEl ? this.outputEl.parentElement : null;
      this.audio = options.audio || null;

      this.queue = [];
      this.isTyping = false;
      this.typingTimer = null;
      this.totalLines = 0;

      this.bindInteractivePrompt();
    }

    bindInteractivePrompt() {
      if (!this.inputEl || !this.promptLineEl) return;

      this.promptLineEl.addEventListener('click', () => {
        this.inputEl.classList.add('is-focused');
        this.inputEl.focus();
      });

      this.inputEl.addEventListener('blur', () => {
        if (!this.inputEl.value) {
          this.inputEl.classList.remove('is-focused');
        }
      });

      this.inputEl.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          const cmd = this.inputEl.value.trim();
          this.inputEl.value = '';
          if (cmd) {
            this.handleCommand(cmd);
          }
        }
      });
    }

    handleCommand(rawCmd) {
      const cmd = rawCmd.toLowerCase();
      this.commitLine(`root@neon-breach:~# ${rawCmd}`, 'white');

      if (cmd === 'clear') {
        if (this.outputEl) this.outputEl.innerHTML = '';
        if (this.lineCountEl) this.lineCountEl.textContent = 'BUFFER: 000 LINES';
        return;
      }

      if (cmd === 'help') {
        this.enqueue('[CMD] Available: help | status | scan | trace | clear', 'green', 10);
      } else if (cmd === 'status') {
        this.enqueue('[SYS] NODE-09 online // AES-256-GCM tunnel active // Perimeter armed', 'white', 10);
      } else if (cmd === 'scan') {
        this.enqueue('[SCAN] Manual heuristic sweep initiated across active interfaces...', 'yellow', 10);
      } else if (cmd === 'trace') {
        this.enqueue('[NET] Route: NODE-09 -> RELAY-04 -> PROXY-X -> CORE-SEC (12ms)', 'green', 10);
      } else {
        this.enqueue(`[ERR] Unknown directive "${rawCmd}". Type "help" for commands.`, 'yellow', 10);
      }
    }

    formatTime() {
      const now = new Date();
      return now.toTimeString().slice(0, 8);
    }

    enqueue(text, category = 'green', charDelay = 16) {
      this.queue.push({ text, category, charDelay });
      if (!this.isTyping) {
        this.processNext();
      }
    }

    enqueueBatch(items, gapMs = 260) {
      items.forEach((item, idx) => {
        setTimeout(() => {
          this.enqueue(item.text, item.category || 'green', item.charDelay || 15);
        }, idx * gapMs);
      });
    }

    processNext() {
      if (this.queue.length === 0) {
        this.isTyping = false;
        if (this.bufferEl) this.bufferEl.textContent = '';
        return;
      }

      this.isTyping = true;
      const item = this.queue.shift();
      let index = 0;
      const text = item.text;

      const step = () => {
        if (!this.bufferEl) return;
        index += 1;
        this.bufferEl.textContent = text.slice(0, index);

        if (this.audio && index % 3 === 0) {
          this.audio.playKeystroke();
        }

        if (index < text.length) {
          const jitter = Math.max(8, item.charDelay + (Math.random() * 14 - 7));
          this.typingTimer = setTimeout(step, jitter);
        } else {
          this.commitLine(text, item.category);
          this.bufferEl.textContent = '';
          this.typingTimer = setTimeout(() => this.processNext(), 90 + Math.random() * 140);
        }
      };

      step();
    }

    commitLine(text, category) {
      if (!this.outputEl) return;

      const row = document.createElement('div');
      row.className = 'term-line';

      const timeSpan = document.createElement('span');
      timeSpan.className = 'term-time';
      timeSpan.textContent = `[${this.formatTime()}]`;

      const msgSpan = document.createElement('span');
      msgSpan.className = `term-msg ${CATEGORY_CLASS[category] || 'term-green'}`;
      msgSpan.textContent = text;

      row.appendChild(timeSpan);
      row.appendChild(msgSpan);
      this.outputEl.appendChild(row);

      while (this.outputEl.childElementCount > MAX_LINES) {
        this.outputEl.removeChild(this.outputEl.firstElementChild);
      }

      this.totalLines += 1;
      if (this.lineCountEl) {
        this.lineCountEl.textContent = `BUFFER: ${String(this.outputEl.childElementCount).padStart(3, '0')} LINES`;
      }

      if (this.viewportEl) {
        this.viewportEl.scrollTop = this.viewportEl.scrollHeight;
      }

      if (this.audio) {
        if (category === 'red') {
          this.audio.playWarningAlarm();
        } else if (category === 'yellow') {
          this.audio.playNotification();
        }
      }
    }

    destroy() {
      clearTimeout(this.typingTimer);
      this.queue = [];
      this.isTyping = false;
    }
  }

  global.NeonTerminal = TerminalEngine;
})(window);
