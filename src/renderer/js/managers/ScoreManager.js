export class ScoreManager {
  constructor() {
    this.score = 0;
  }

  addScore(amount) {
    this.score += amount;
  }

  reset() {
    this.score = 0;
  }

  getScore() {
    return this.score;
  }
}
