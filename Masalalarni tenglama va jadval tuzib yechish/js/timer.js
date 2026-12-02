export class SessionTimer {
  constructor(onTick = null) {
    this.seconds = 0;
    this.interval = null;
    this.onTick = onTick;
  }

  start() {
    this.stop();
    this.seconds = 0;
    this.interval = setInterval(() => {
      this.seconds += 1;
      if (this.onTick) this.onTick(this.seconds);
    }, 1000);
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
  }

  getElapsed() {
    return this.seconds;
  }
}
