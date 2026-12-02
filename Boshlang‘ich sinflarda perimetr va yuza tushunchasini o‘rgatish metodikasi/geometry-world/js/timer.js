window.GW = window.GW || {};

GW.timer = {
  interval: null,
  seconds: 0,

  start(onTick) {
    this.stop();
    this.seconds = 0;
    this.interval = setInterval(() => {
      this.seconds++;
      if (onTick) onTick(this.seconds);
    }, 1000);
  },

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }
};
