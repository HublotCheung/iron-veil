/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  class Synth {
    constructor() {
      this.enabled = false;
      this.context = null;
      this.volume = 0.6;
    }
    unlock() {
      try {
        this.context ||= new (
          window.AudioContext || window.webkitAudioContext
        )();
        if (this.context.state === "suspended") this.context.resume();
      } catch {
        this.enabled = false;
      }
    }
    play(type) {
      if (!this.enabled || !this.context) return;
      const tones = {
        shoot: [360, 100, 0.09, "square"],
        swing: [180, 60, 0.12, "sawtooth"],
        hit: [90, 35, 0.15, "sawtooth"],
        block: [760, 330, 0.07, "triangle"],
        jump: [130, 320, 0.1, "square"],
        dash: [220, 50, 0.1, "sawtooth"],
        break: [150, 30, 0.3, "sawtooth"],
        end: [330, 660, 0.5, "triangle"],
        start: [220, 440, 0.24, "square"],
        ultimate: [110, 880, 0.6, "sawtooth"],
        explosion: [75, 20, 0.4, "sawtooth"],
        beam: [880, 180, 0.5, "sawtooth"],
        frost: [1200, 260, 0.5, "triangle"],
        arc: [500, 90, 0.15, "sawtooth"],
      };
      const [from, to, duration, wave] = tones[type] || tones.hit,
        t = this.context.currentTime;
      const osc = this.context.createOscillator(),
        gain = this.context.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(from, t);
      osc.frequency.exponentialRampToValueAtTime(to, t + duration);
      gain.gain.setValueAtTime(Math.max(0.001, 0.06 * this.volume), t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain);
      gain.connect(this.context.destination);
      osc.start(t);
      osc.stop(t + duration);
    }
  }
  root.MechSynth = Synth;
})(globalThis);
