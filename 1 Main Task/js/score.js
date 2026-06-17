class Score {
  constructor() {
    this.current = 0;
    this.best = 0;
    this.load();
  }

  increment() {
    this.current++;
  }

  reset() {
    this.current = 0;
  }

  load() {
    try {
      this.best = parseInt(localStorage.getItem(CONFIG.STORAGE_KEY), 10) || 0;
    } catch (e) {
      this.best = 0;
    }
  }

  save() {
    if (this.current > this.best) {
      this.best = this.current;
      try {
        localStorage.setItem(CONFIG.STORAGE_KEY, this.best);
      } catch (e) {
      }
    }
  }

  updateUI(currentEl, bestEl) {
    currentEl.textContent = this.current;
    bestEl.textContent = this.best;
  }
}
