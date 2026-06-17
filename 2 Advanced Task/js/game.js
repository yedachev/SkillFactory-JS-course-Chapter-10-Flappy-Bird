class Game {
  constructor(canvas, sprite, currentScoreEl, bestScoreEl, restartButton, sound, input) {
    this.canvas = canvas;
    this.state = CONFIG.STATE.MENU;
    this.lastTimestamp = 0;

    this.bird = new Bird();
    this.physics = new BirdPhysics();
    this.pipes = new Pipes();
    this.bg = new Background();
    this.ground = new Ground();
    this.score = new Score();
    this.renderer = new Renderer(canvas, sprite);
    this.difficulty = new Difficulty();
    this.sound = sound;
    this.input = input;

    this.currentScoreEl = currentScoreEl;
    this.bestScoreEl = bestScoreEl;
    this.restartButton = restartButton;

    this._setupInput();
    this._updateScoreUI();
  }

  init() {
    this.lastTimestamp = performance.now();
    requestAnimationFrame((ts) => this._gameLoop(ts));
  }

  _gameLoop(timestamp) {
    const dt = this._getDeltaTime(timestamp);
    this.lastTimestamp = timestamp;

    this.input.pollGamepad();
    this._update(dt);
    this._draw();

    requestAnimationFrame((ts) => this._gameLoop(ts));
  }

  _getDeltaTime(timestamp) {
    const dt = (timestamp - this.lastTimestamp) / 1000;
    if (dt <= 0 || dt > 0.1) return 0.016;
    return dt;
  }

  _update(dt) {
    const isActive = this.state === CONFIG.STATE.PLAYING || this.state === CONFIG.STATE.GAMEOVER;

    if (isActive) {
      this.physics.applyGravity(this.bird, dt);

      if (this._checkCeiling()) {
        this.bird.y = this.bird.height / 2;
        if (this.bird.velocity < 0) {
          this.bird.velocity = 0;
        }
      }

      if (this.ground.checkCollision(this.bird)) {
        this.bird.y = this.ground.y - this.bird.height / 2;
        this.bird.velocity = 0;
        this.bird.rotation = 90 * (Math.PI / 180);
        if (this.state === CONFIG.STATE.PLAYING) {
          this._gameOver();
        }
      }
    }

    if (this.state === CONFIG.STATE.PLAYING) {
      this.difficulty.update(this.score.current);
      const speed = this.difficulty.getScrollSpeed();
      const interval = this.difficulty.getGenerateInterval();

      this.pipes.update(dt, this.state, speed, interval);
      this.ground.update(dt, this.state, speed);

      if (this.pipes.checkCollision(this.bird)) {
        this._gameOver();
      }

      if (this.pipes.checkPass(this.bird)) {
        this.score.increment();
        this._updateScoreUI();
        this.sound.score();
      }
    }

    this.physics.updateRotation(this.bird, this.state);
    this.physics.updateFrame(this.bird, dt, this.state);
  }

  _draw() {
    this.renderer.clear();
    this.renderer.drawBackground(this.bg);
    this.renderer.drawPipes(this.pipes);
    this.renderer.drawGround(this.ground);
    this.renderer.drawBird(this.bird);

    if (this.state === CONFIG.STATE.MENU) {
      this.renderer.drawGetReady();
    }

    if (this.state === CONFIG.STATE.GAMEOVER) {
      this.renderer.drawGameOver();
      this.renderer.drawScoreOnGameOver(this.score);
    }

    if (this.state === CONFIG.STATE.PLAYING) {
      this.renderer.drawScore(this.score);
    }
  }

  _checkCeiling() {
    return this.bird.y - this.bird.height / 2 <= 0;
  }

  _setupInput() {
    this.input.onAction = () => this._handleInput();
    this.restartButton.addEventListener('click', () => this._restart());
  }

  _handleInput() {
    this.sound.init();

    switch (this.state) {
      case CONFIG.STATE.MENU:
        this.state = CONFIG.STATE.PLAYING;
        this.pipes.genTimer = CONFIG.PIPES.GENERATE_INTERVAL;
        this.physics.flap(this.bird);
        this.sound.swoosh();
        break;

      case CONFIG.STATE.PLAYING:
        this.physics.flap(this.bird);
        this.sound.flap();
        break;

      case CONFIG.STATE.GAMEOVER:
        this._restart();
        break;
    }
  }

  _gameOver() {
    if (this.state === CONFIG.STATE.GAMEOVER) return;

    this.state = CONFIG.STATE.GAMEOVER;
    this.sound.hit();
    this.score.save();
    this._updateScoreUI();
  }

  _restart() {
    this.bird.reset();
    this.pipes.reset();
    this.bg.reset();
    this.ground.reset();
    this.score.reset();
    this.difficulty.reset();
    this.state = CONFIG.STATE.MENU;
    this._updateScoreUI();
  }

  _updateScoreUI() {
    this.score.updateUI(this.currentScoreEl, this.bestScoreEl);
  }
}
