class Sound {
  constructor() {
    this.ctx = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized) return;
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.initialized = true;
    } catch (e) {
    }
  }

  _play(freq, type, duration, volume, ramp) {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
    if (ramp) {
      osc.frequency.exponentialRampToValueAtTime(freq * ramp, this.ctx.currentTime + duration);
    }

    gain.gain.setValueAtTime(volume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + duration);
  }

  flap() {
    this._play(600, 'square', 0.08, 0.15, 1.5);
  }

  score() {
    this._play(880, 'square', 0.1, 0.12, null);
    setTimeout(() => this._play(1100, 'square', 0.1, 0.1, null), 60);
  }

  hit() {
    this._play(150, 'sawtooth', 0.15, 0.18, 0.3);
    this._play(100, 'triangle', 0.2, 0.15, null);
  }

  swoosh() {
    this._play(300, 'sawtooth', 0.03, 0.35, 2.0);
  }
}
