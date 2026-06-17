class BirdPhysics {
  applyGravity(bird, dt) {
    bird.velocity += CONFIG.PHYSICS.GRAVITY * dt;

    if (bird.velocity > CONFIG.PHYSICS.MAX_FALL_SPEED) {
      bird.velocity = CONFIG.PHYSICS.MAX_FALL_SPEED;
    }
    if (bird.velocity < -CONFIG.PHYSICS.MAX_FALL_SPEED) {
      bird.velocity = -CONFIG.PHYSICS.MAX_FALL_SPEED;
    }

    bird.y += bird.velocity * dt;
  }

  flap(bird) {
    bird.velocity = -CONFIG.PHYSICS.JUMP_VELOCITY;
  }

  updateRotation(bird, state) {
    const v = bird.velocity;
    const DEGREE = Math.PI / 180;

    if (state === CONFIG.STATE.MENU) {
      bird.rotation = 0;
      return;
    }

    if (state === CONFIG.STATE.GAMEOVER && v === 0) {
      bird.rotation = 90 * DEGREE;
      return;
    }

    const jumpV = CONFIG.PHYSICS.JUMP_VELOCITY;

    if (v >= jumpV * 0.7) {
      bird.rotation = Math.min(90 * DEGREE, (v / CONFIG.PHYSICS.MAX_FALL_SPEED) * 90 * DEGREE);
    } else if (v <= 0) {
      bird.rotation = -25 * DEGREE;
    } else {
      bird.rotation = (-25 + (v / (jumpV * 0.7)) * 25) * DEGREE;
    }
  }

  updateFrame(bird, dt, state) {
    const interval = state === CONFIG.STATE.MENU
      ? CONFIG.PHYSICS.FRAME_INTERVAL * 2
      : CONFIG.PHYSICS.FRAME_INTERVAL;

    bird.frameTimer += dt * 1000;

    if (bird.frameTimer >= interval) {
      bird.frameTimer -= interval;
      bird.currentFrame = (bird.currentFrame + 1) % CONFIG.BIRD.FRAMES.length;
    }
  }
}
