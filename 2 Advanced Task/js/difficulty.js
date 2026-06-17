class Difficulty {
  constructor() {
    this.level = 0;
    this.speedMultiplier = 1;
  }

  update(score) {
    const thresholds = CONFIG.DIFFICULTY.THRESHOLDS;

    for (const t of thresholds) {
      if (score >= t.score) {
        this.speedMultiplier = t.mult;
        this.level = thresholds.indexOf(t) + 1;
        break;
      }
    }
  }

  getScrollSpeed() {
    return CONFIG.PIPES.SCROLL_SPEED * this.speedMultiplier;
  }

  getGenerateInterval() {
    return CONFIG.PIPES.GENERATE_INTERVAL / this.speedMultiplier;
  }

  reset() {
    this.level = 0;
    this.speedMultiplier = 1;
  }
}
