(function (global) {
  'use strict';

  const IM = (global.IM = global.IM || {});
  const TIMER_KEY = 'im_active_lesson_timer';

  class LessonTimer {
    constructor() {
      this.intervalId = null;
      this.onTick = null;
      this.onWarning = null;
      this.onFinish = null;
      this.warned = false;
      this.state = this.loadState();
    }

    loadState() {
      try {
        const raw = localStorage.getItem(TIMER_KEY);
        return raw ? JSON.parse(raw) : { status: 'idle', durationSec: 2400, remainingSec: 2400, startedAt: null, endAt: null };
      } catch {
        return { status: 'idle', durationSec: 2400, remainingSec: 2400, startedAt: null, endAt: null };
      }
    }

    saveState() {
      try {
        localStorage.setItem(TIMER_KEY, JSON.stringify(this.state));
      } catch {}
    }

    getRemainingSeconds() {
      if (this.state.status === 'running' && this.state.endAt) {
        return Math.max(0, Math.ceil((this.state.endAt - Date.now()) / 1000));
      }
      return Math.max(0, this.state.remainingSec || 0);
    }

    start(durationMinutes, callbacks = {}) {
      this.onTick = callbacks.onTick || this.onTick;
      this.onWarning = callbacks.onWarning || this.onWarning;
      this.onFinish = callbacks.onFinish || this.onFinish;
      const sec = Math.max(60, Math.round((durationMinutes || 40) * 60));
      const now = Date.now();
      this.warned = false;
      this.state = {
        status: 'running',
        durationSec: sec,
        remainingSec: sec,
        startedAt: now,
        endAt: now + sec * 1000
      };
      this.saveState();
      this._startInterval();
    }

    resume(callbacks = {}) {
      this.onTick = callbacks.onTick || this.onTick;
      this.onWarning = callbacks.onWarning || this.onWarning;
      this.onFinish = callbacks.onFinish || this.onFinish;
      if (this.state.status === 'paused') {
        const now = Date.now();
        this.state.status = 'running';
        this.state.startedAt = now;
        this.state.endAt = now + this.state.remainingSec * 1000;
        this.saveState();
      }
      if (this.state.status === 'running') {
        this._startInterval();
      }
    }

    pause() {
      if (this.state.status !== 'running') return;
      this.state.remainingSec = this.getRemainingSeconds();
      this.state.status = 'paused';
      this.state.endAt = null;
      this.saveState();
      this._stopInterval();
    }

    adjustMinutes(deltaMinutes) {
      const deltaSec = Math.round(deltaMinutes * 60);
      if (this.state.status === 'running' && this.state.endAt) {
        this.state.endAt = Math.max(Date.now() + 10000, this.state.endAt + deltaSec * 1000);
        this.state.remainingSec = this.getRemainingSeconds();
      } else {
        this.state.remainingSec = Math.max(10, (this.state.remainingSec || 0) + deltaSec);
      }
      this.state.durationSec = Math.max(60, (this.state.durationSec || 0) + deltaSec);
      this.saveState();
      if (this.onTick) this.onTick(this.getRemainingSeconds(), this.state);
    }

    finish() {
      this._stopInterval();
      this.state.status = 'finished';
      this.state.remainingSec = 0;
      this.state.endAt = null;
      this.saveState();
      if (this.onFinish) this.onFinish();
    }

    reset() {
      this._stopInterval();
      this.warned = false;
      this.state = { status: 'idle', durationSec: 2400, remainingSec: 2400, startedAt: null, endAt: null };
      this.saveState();
    }

    _startInterval() {
      this._stopInterval();
      const tick = () => {
        const rem = this.getRemainingSeconds();
        if (this.onTick) this.onTick(rem, this.state);
        if (rem <= 120 && rem > 0 && !this.warned) {
          this.warned = true;
          if (this.onWarning) this.onWarning(rem);
        }
        if (rem <= 0) {
          this.finish();
        }
      };
      tick();
      this.intervalId = setInterval(tick, 1000);
    }

    _stopInterval() {
      if (this.intervalId) {
        clearInterval(this.intervalId);
        this.intervalId = null;
      }
    }
  }

  IM.timer = new LessonTimer();
})(window);
