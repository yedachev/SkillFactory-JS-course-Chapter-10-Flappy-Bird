class Renderer {
  constructor(canvas, sprite) {
    this.ctx = canvas.getContext('2d');
    this.sprite = sprite;
    this.DEGREE = Math.PI / 180;
  }

  clear() {
    this.ctx.fillStyle = CONFIG.COLORS.SKY;
    this.ctx.fillRect(0, 0, CONFIG.CANVAS.WIDTH, CONFIG.CANVAS.HEIGHT);
  }

  drawBackground(bg) {
    const { WIDTH, HEIGHT } = CONFIG.BACKGROUND;
    const s = CONFIG.BACKGROUND;
    const x = Math.floor(bg.x);

    this.ctx.drawImage(this.sprite, s.SX, s.SY, WIDTH, HEIGHT, x, bg.y, WIDTH, HEIGHT);
    this.ctx.drawImage(this.sprite, s.SX, s.SY, WIDTH, HEIGHT, x + WIDTH, bg.y, WIDTH, HEIGHT);
  }

  drawGround(ground) {
    const { WIDTH, HEIGHT } = CONFIG.GROUND;
    const s = CONFIG.GROUND;
    const x = Math.floor(ground.x);

    this.ctx.drawImage(this.sprite, s.SX, s.SY, WIDTH, HEIGHT, x, ground.y, WIDTH, HEIGHT);
    this.ctx.drawImage(this.sprite, s.SX, s.SY, WIDTH, HEIGHT, x + WIDTH, ground.y, WIDTH, HEIGHT);
  }

  drawBird(bird) {
    const frame = CONFIG.BIRD.FRAMES[bird.currentFrame];

    this.ctx.save();
    this.ctx.translate(bird.x, bird.y);
    this.ctx.rotate(bird.rotation);

    this.ctx.drawImage(
      this.sprite,
      frame.sx, frame.sy,
      CONFIG.BIRD.WIDTH, CONFIG.BIRD.HEIGHT,
      -CONFIG.BIRD.WIDTH / 2, -CONFIG.BIRD.HEIGHT / 2,
      CONFIG.BIRD.WIDTH, CONFIG.BIRD.HEIGHT
    );

    this.ctx.restore();
  }

  drawPipes(pipes) {
    for (const pipe of pipes.list) {
      const topY = pipe.gapY - CONFIG.PIPES.SPRITE_HEIGHT;
      const bottomY = pipe.gapY + CONFIG.PIPES.GAP;

      this.ctx.drawImage(
        this.sprite,
        553, 0,
        CONFIG.PIPES.SPRITE_WIDTH, CONFIG.PIPES.SPRITE_HEIGHT,
        pipe.x, topY,
        CONFIG.PIPES.WIDTH, CONFIG.PIPES.SPRITE_HEIGHT
      );

      this.ctx.drawImage(
        this.sprite,
        502, 0,
        CONFIG.PIPES.SPRITE_WIDTH, CONFIG.PIPES.SPRITE_HEIGHT,
        pipe.x, bottomY,
        CONFIG.PIPES.WIDTH, CONFIG.PIPES.SPRITE_HEIGHT
      );
    }
  }

  drawGetReady() {
    const g = CONFIG.SPRITES.GET_READY;
    this.ctx.drawImage(
      this.sprite,
      g.sx, g.sy, g.w, g.h,
      CONFIG.CANVAS.WIDTH / 2 - g.w / 2, 80,
      g.w, g.h
    );
  }

  drawGameOver() {
    const g = CONFIG.SPRITES.GAME_OVER;
    this.ctx.drawImage(
      this.sprite,
      g.sx, g.sy, g.w, g.h,
      CONFIG.CANVAS.WIDTH / 2 - g.w / 2, 90,
      g.w, g.h
    );
  }

  drawScore(score) {
    this.ctx.fillStyle = '#FFF';
    this.ctx.strokeStyle = '#000';
    this.ctx.lineWidth = 2;

    this.ctx.font = 'bold 35px Arial';
    this.ctx.textAlign = 'center';

    const x = CONFIG.CANVAS.WIDTH / 2;
    const y = 50;

    this.ctx.fillText(score.current, x, y);
    this.ctx.strokeText(score.current, x, y);
  }

  drawScoreOnGameOver(score) {
    this.ctx.fillStyle = '#FFF';
    this.ctx.strokeStyle = '#000';
    this.ctx.lineWidth = 2;
    this.ctx.font = 'bold 25px Arial';
    this.ctx.textAlign = 'right';

    this.ctx.fillText(score.current, 225, 186);
    this.ctx.strokeText(score.current, 225, 186);

    this.ctx.fillText(score.best, 225, 228);
    this.ctx.strokeText(score.best, 225, 228);
  }
}
