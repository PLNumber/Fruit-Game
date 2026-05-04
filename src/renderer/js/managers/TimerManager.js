export class TimerManager {
  constructor(limitSeconds) {
    this.limitSeconds = limitSeconds;
    this.remainingSeconds = limitSeconds;
    this.startedAt = null;
  }

  start() {
    this.startedAt = Date.now();
    this.remainingSeconds = this.limitSeconds;
  }

  update() {
    if (this.startedAt === null) return;

    const elapsedSeconds = Math.floor((Date.now() - this.startedAt) / 1000);
    this.remainingSeconds = Math.max(this.limitSeconds - elapsedSeconds, 0);
  }

  reset() {
    this.startedAt = null;
    this.remainingSeconds = this.limitSeconds;
  }

  isTimeOver() {
    return this.remainingSeconds <= 0;
  }

  getRemainingSeconds() {
    return this.remainingSeconds;
  }
}
