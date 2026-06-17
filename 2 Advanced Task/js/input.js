class InputManager {
  constructor(canvas) {
    this.canvas = canvas;
    this.onAction = null;
    this._gamepadIndex = -1;
    this._gamepadPressed = false;

    this._setupMouse(canvas);
    this._setupKeyboard();
    this._setupGamepad();
  }

  _setupMouse(canvas) {
    canvas.addEventListener('click', (e) => this._emit());
    canvas.addEventListener('touchstart', (e) => {
      e.preventDefault();
      this._emit();
    });
  }

  _setupKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'ArrowUp' || e.code === 'KeyW') {
        e.preventDefault();
        this._emit();
      }
    });
  }

  _setupGamepad() {
    window.addEventListener('gamepadconnected', (e) => {
      this._gamepadIndex = e.gamepad.index;
    });

    window.addEventListener('gamepaddisconnected', (e) => {
      if (this._gamepadIndex === e.gamepad.index) {
        this._gamepadIndex = -1;
      }
    });
  }

  pollGamepad() {
    if (this._gamepadIndex < 0) return;

    const gamepads = navigator.getGamepads();
    const gp = gamepads[this._gamepadIndex];
    if (!gp) return;

    const pressed = gp.buttons.some(b => b.pressed);
    if (pressed && !this._gamepadPressed) {
      this._emit();
    }
    this._gamepadPressed = pressed;
  }

  _emit() {
    if (this.onAction) this.onAction();
  }
}
