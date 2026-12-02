window.AlgebraWorld = window.AlgebraWorld || {};

window.AlgebraWorld.Timer = {
  intervalId: null,
  remaining: 0,

  start(seconds, onTick, onFinish) {
    this.stop();
    this.remaining = seconds;
    if (typeof onTick === 'function') onTick(this.remaining);

    this.intervalId = setInterval(() => {
      this.remaining -= 1;
      if (typeof onTick === 'function') onTick(Math.max(0, this.remaining));
      if (this.remaining <= 0) {
        this.stop();
        if (typeof onFinish === 'function') onFinish();
      }
    }, 1000);
  },

  stop() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
  }
};
