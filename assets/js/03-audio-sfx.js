/* 03-audio-sfx.js — Web Audio API Multi-Harmonic Sound Synthesizer */
window.SFX = {
  enabled: true,
  ctx: null,
  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) this.ctx = new AudioCtx();
    }
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  },
  tone(freq, dur, type = 'sine', vol = 0.14, delay = 0) {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;
    const now = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + dur);
  },
  click() { this.tone(640, 0.055, 'triangle', 0.09); },
  flip() { this.tone(460, 0.08, 'sine', 0.1); this.tone(690, 0.12, 'sine', 0.1, 0.06); },
  tick() { this.tone(920, 0.03, 'square', 0.06); },
  correct() {
    this.tone(523.25, 0.12, 'triangle', 0.16, 0);
    this.tone(659.25, 0.12, 'triangle', 0.16, 0.09);
    this.tone(783.99, 0.28, 'triangle', 0.18, 0.18);
  },
  wrong() {
    this.tone(240, 0.14, 'sawtooth', 0.1, 0);
    this.tone(185, 0.24, 'sawtooth', 0.1, 0.12);
  },
  fanfare() {
    [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => this.tone(f, 0.28, 'triangle', 0.15, i * 0.09));
  },
  bell() {
    this.tone(880, 0.5, 'sine', 0.2, 0);
    this.tone(1320, 0.6, 'sine', 0.15, 0.12);
  }
};
window.toggleSFX = function() {
  SFX.enabled = !SFX.enabled;
  const b = document.getElementById('btn-sfx');
  if (b) b.textContent = SFX.enabled ? '🔊' : '🔇';
  showToast(SFX.enabled ? '🔊 Đã bật âm thanh hiệu ứng' : '🔇 Đã tắt âm thanh hiệu ứng');
};
