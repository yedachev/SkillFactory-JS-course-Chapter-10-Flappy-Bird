const CONFIG = Object.freeze({
  CANVAS: Object.freeze({
    WIDTH: 320,
    HEIGHT: 480
  }),

  BIRD: Object.freeze({
    WIDTH: 34,
    HEIGHT: 26,
    X: 60,
    FRAMES: Object.freeze([
      { sx: 276, sy: 112 },
      { sx: 276, sy: 139 },
      { sx: 276, sy: 164 },
      { sx: 276, sy: 139 }
    ])
  }),

  PHYSICS: Object.freeze({
    GRAVITY: 900,
    JUMP_VELOCITY: 340,
    MAX_FALL_SPEED: 500,
    FRAME_INTERVAL: 150
  }),

  PIPES: Object.freeze({
    SPRITE_WIDTH: 53,
    SPRITE_HEIGHT: 400,
    WIDTH: 68,
    GAP: 130,
    SPACING: 204,
    SCROLL_SPEED: 204,
    GENERATE_INTERVAL: 1000,
    MIN_GAP_Y: 60,
    MAX_GAP_Y: 230
  }),

  BACKGROUND: Object.freeze({
    SX: 0,
    SY: 0,
    WIDTH: 275,
    HEIGHT: 226
  }),

  GROUND: Object.freeze({
    SX: 276,
    SY: 0,
    WIDTH: 224,
    HEIGHT: 112
  }),

  SPRITES: Object.freeze({
    GET_READY: Object.freeze({ sx: 0, sy: 228, w: 173, h: 152 }),
    GAME_OVER: Object.freeze({ sx: 175, sy: 228, w: 225, h: 202 })
  }),

  STATE: Object.freeze({
    MENU: 0,
    PLAYING: 1,
    GAMEOVER: 2
  }),

  DIFFICULTY: Object.freeze({
    THRESHOLDS: Object.freeze([
      { score: 1000, mult: 2.2 },
      { score: 100, mult: 1.8 },
      { score: 10, mult: 1.4 }
    ])
  }),

  COLORS: Object.freeze({
    SKY: '#70c5ce',
    GROUND_TOP: '#ded895',
    GROUND_BOTTOM: '#694423'
  }),

  STORAGE_KEY: 'flappyBirdBest'
});
