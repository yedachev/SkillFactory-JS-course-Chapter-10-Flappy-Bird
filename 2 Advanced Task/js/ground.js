class Ground {
  constructor() {
    this.x = 0;
    this.y = CONFIG.CANVAS.HEIGHT - CONFIG.GROUND.HEIGHT;
  }

  reset() {
    this.x = 0;
  }

  update(dt, state, scrollSpeed) {
    if (state !== CONFIG.STATE.PLAYING) return;
    const speed = scrollSpeed || CONFIG.PIPES.SCROLL_SPEED;
    this.x -= speed * dt;
    this.x %= CONFIG.GROUND.WIDTH / 2;
  }

  checkCollision(bird) {
    return bird.y + bird.height / 2 >= this.y;
  }
}
