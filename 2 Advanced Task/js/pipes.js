class Pipes {
  constructor() {
    this.list = [];
    this.genTimer = 0;
  }

  reset() {
    this.list = [];
    this.genTimer = 0;
  }

  update(dt, state, scrollSpeed, genInterval) {
    if (state !== CONFIG.STATE.PLAYING) return;

    const speed = scrollSpeed || CONFIG.PIPES.SCROLL_SPEED;
    const interval = genInterval || CONFIG.PIPES.GENERATE_INTERVAL;

    this.genTimer += dt * 1000;
    if (this.genTimer >= interval) {
      this.genTimer -= interval;
      this.generate();
    }

    for (let i = this.list.length - 1; i >= 0; i--) {
      this.list[i].x -= speed * dt;

      if (this.list[i].x + CONFIG.PIPES.WIDTH <= 0) {
        this.list.splice(i, 1);
      }
    }
  }

  generate() {
    const range = CONFIG.PIPES.MAX_GAP_Y - CONFIG.PIPES.MIN_GAP_Y;
    const gapY = CONFIG.PIPES.MIN_GAP_Y + Math.random() * range;

    this.list.push({
      x: CONFIG.CANVAS.WIDTH,
      gapY: gapY,
      passed: false
    });
  }

  checkCollision(bird) {
    const bounds = bird.getBounds();

    for (const pipe of this.list) {
      const topPipe = {
        x: pipe.x,
        y: pipe.gapY - CONFIG.PIPES.SPRITE_HEIGHT,
        w: CONFIG.PIPES.WIDTH,
        h: CONFIG.PIPES.SPRITE_HEIGHT
      };

      const bottomPipe = {
        x: pipe.x,
        y: pipe.gapY + CONFIG.PIPES.GAP,
        w: CONFIG.PIPES.WIDTH,
        h: CONFIG.PIPES.SPRITE_HEIGHT
      };

      if (this._aabb(bounds, topPipe) || this._aabb(bounds, bottomPipe)) {
        return true;
      }
    }

    return false;
  }

  checkPass(bird) {
    for (const pipe of this.list) {
      if (!pipe.passed && bird.x > pipe.x + CONFIG.PIPES.WIDTH / 2) {
        pipe.passed = true;
        return true;
      }
    }
    return false;
  }

  _aabb(a, b) {
    return (
      a.x + a.w > b.x &&
      a.x < b.x + b.w &&
      a.y + a.h > b.y &&
      a.y < b.y + b.h
    );
  }
}
