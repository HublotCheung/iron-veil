/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  class Synth {
    constructor() {
      this.enabled = false;
      this.context = null;
      this.volume = 0.6;
      this.voices = 0;
      this.last = {};
      this.serial = 0;
    }
    unlock() {
      try {
        this.context ||= new (
          window.AudioContext || window.webkitAudioContext
        )();
        if (!this.bus) {
          this.bus = this.context.createDynamicsCompressor();
          this.bus.threshold.value = -18;
          this.bus.ratio.value = 5;
          this.bus.connect(this.context.destination);
          this.noise = this.context.createBuffer(
            1,
            Math.ceil(this.context.sampleRate * 0.3),
            this.context.sampleRate,
          );
          const data = this.noise.getChannelData(0);
          let seed = 17;
          for (let i = 0; i < data.length; i++) {
            seed = (seed * 1664525 + 1013904223) >>> 0;
            data[i] = (seed / 4294967296) * 2 - 1;
          }
        }
        if (this.context.state === "suspended") this.context.resume();
      } catch {
        this.enabled = false;
      }
    }
    play(type) {
      if (!this.enabled || !this.context) return;
      const now = this.context.currentTime;
      if (this.voices >= 16 || now - (this.last[type] ?? -1) < 0.035) return;
      this.last[type] = now;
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
        parry: [1480, 620, 0.24, "sine"],
        stagger: [170, 28, 0.4, "sawtooth"],
        evade: [430, 220, 0.1, "triangle"],
      };
      const [from, to, duration, wave] = tones[type] || tones.hit,
        t = this.context.currentTime;
      const osc = this.context.createOscillator(),
        gain = this.context.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(
        from * [1, 1.035, 0.97][this.serial++ % 3],
        t,
      );
      osc.frequency.exponentialRampToValueAtTime(to, t + duration);
      gain.gain.setValueAtTime(Math.max(0.001, 0.06 * this.volume), t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + duration);
      osc.connect(gain);
      gain.connect(this.bus);
      osc.start(t);
      osc.stop(t + duration);
      this.voices++;
      osc.onended = () => {
        osc.disconnect();
        gain.disconnect();
        this.voices--;
      };
      // Short filtered noise carries the metal transient; the oscillator supplies body/tail.
      if (
        [
          "hit",
          "shoot",
          "block",
          "parry",
          "stagger",
          "explosion",
          "dash",
        ].includes(type)
      ) {
        const noise = this.context.createBufferSource(),
          filter = this.context.createBiquadFilter(),
          envelope = this.context.createGain();
        noise.buffer = this.noise;
        filter.type = "bandpass";
        filter.frequency.value = ["parry", "block"].includes(type)
          ? 2800
          : type === "explosion"
            ? 240
            : 1100;
        envelope.gain.setValueAtTime(0.05 * this.volume, t);
        envelope.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        noise.connect(filter);
        filter.connect(envelope);
        envelope.connect(this.bus);
        noise.start(t);
        noise.stop(t + 0.13);
        noise.onended = () => {
          noise.disconnect();
          filter.disconnect();
          envelope.disconnect();
        };
      }
    }
  }
  root.MechSynth = Synth;
})(globalThis);
