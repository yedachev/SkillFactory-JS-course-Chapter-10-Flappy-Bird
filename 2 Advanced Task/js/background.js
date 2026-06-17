class Background {
  constructor() {
    this.x = 0;
    this.y = CONFIG.CANVAS.HEIGHT - CONFIG.BACKGROUND.HEIGHT - CONFIG.GROUND.HEIGHT;
  }

  reset() {
    this.x = 0;
  }
}
