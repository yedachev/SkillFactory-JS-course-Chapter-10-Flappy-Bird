class Bird {
  constructor() {
    this.x = CONFIG.BIRD.X;
    this.y = 150;
    this.width = CONFIG.BIRD.WIDTH;
    this.height = CONFIG.BIRD.HEIGHT;
    this.velocity = 0;
    this.rotation = 0;
    this.currentFrame = 0;
    this.frameTimer = 0;
  }

  reset() {
    this.y = 150;
    this.velocity = 0;
    this.rotation = 0;
    this.currentFrame = 0;
    this.frameTimer = 0;
  }

  getBounds() {
    const margin = 4;
    return {
      x: this.x - this.width / 2 + margin,
      y: this.y - this.height / 2 + margin,
      w: this.width - margin * 2,
      h: this.height - margin * 2
    };
  }
}
