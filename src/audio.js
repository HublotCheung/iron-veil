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
      this.musicVolume = 0.25;
      this.musicBeat = 0;
      this.nextBeat = 0;
    }
    updateMusic(battle) {
      if (!this.context || !this.bus) return;
      if (!this.musicBus) {
        this.musicBus = this.context.createGain();
        this.musicBus.gain.value = 0;
        this.musicBus.connect(this.bus);
      }
      const active =
        this.enabled &&
        battle.mode === "campaign" &&
        battle.state === "playing";
      const now = this.context.currentTime;
      this.musicBus.gain.setTargetAtTime(
        active ? this.musicVolume * 0.12 : 0,
        now,
        0.035,
      );
      if (!active || now < this.nextBeat) return;
      const nearby = battle
        .living()
        .filter((f) => Math.abs(f.x - battle.fighters[0].x) < 520);
      const boss = nearby.some((f) => f.type === "boss"),
        intense = nearby.length > 0;
      const beat = boss ? 0.31 : intense ? 0.4 : 0.65;
      this.nextBeat = now + beat;
      const notes = [55, 65.406, 73.416, 82.407, 98, 82.407, 73.416, 65.406];
      const serial = this.musicBeat++;
      const tone = (frequency, length, volume, type) => {
        const osc = this.context.createOscillator(),
          envelope = this.context.createGain();
        osc.type = type;
        osc.frequency.value = frequency;
        envelope.gain.setValueAtTime(0.001, now);
        envelope.gain.linearRampToValueAtTime(volume, now + 0.025);
        envelope.gain.exponentialRampToValueAtTime(0.001, now + length);
        osc.connect(envelope);
        envelope.connect(this.musicBus);
        osc.start(now);
        osc.stop(now + length + 0.01);
        osc.onended = () => {
          osc.disconnect();
          envelope.disconnect();
        };
      };
      if (intense || serial % 2 === 0)
        tone(notes[serial % notes.length], beat * 0.9, 0.38, "triangle");
      if (serial % 4 === 0)
        tone(
          notes[Math.floor(serial / 4) % notes.length] * 4,
          beat * 1.8,
          0.14,
          "sine",
        );
      if (boss) tone(serial % 2 ? 180 : 48, 0.11, 0.26, "triangle");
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
        rescue: [660, 990, 0.45, "sine"],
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
