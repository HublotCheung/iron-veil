/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const roster =
    root.MechRoster ||
    (typeof require === "function" ? require("./roster.js") : []);
  const FLOOR = 348,
    MIN_X = 42,
    MAX_X = 918;
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  function fighter(id, x, mech, training) {
    return {
      id,
      mech,
      x,
      y: FLOOR,
      vx: 0,
      vy: 0,
      facing: id ? -1 : 1,
      hp: mech.hp,
      energy: 100,
      charge: training ? 100 : 20,
      guard: false,
      crouch: false,
      grounded: true,
      moving: false,
      stun: 0,
      flash: 0,
      melee: 0,
      meleeHit: false,
      meleeCooldown: 0,
      shotCooldown: 0,
      dash: 0,
      dashDir: 1,
      dashCooldown: 0,
      ultimate: 0,
      slow: 0,
      lastJump: false,
      lastDash: false,
      lastUlt: false,
    };
  }
  class Battle {
    constructor(
      difficulty = "normal",
      seed = 92,
      player = 0,
      enemy = 1,
      mode = "duel",
    ) {
      this.mode = mode;
      this.fighters = [
        fighter(0, 245, roster[player] || roster[0], mode === "training"),
        fighter(1, 715, roster[enemy] || roster[1], false),
      ];
      this.time = 90;
      this.elapsed = 0;
      this.state = "ready";
      this.winner = null;
      this.projectiles = [];
      this.fields = [];
      this.events = [];
      this.difficulty = difficulty;
      this.seed = seed;
      this.aiClock = 0;
      this.aiIntent = {};
      this.hits = [0, 0];
      this.damage = [0, 0];
    }
    random() {
      this.seed = (this.seed * 1664525 + 1013904223) >>> 0;
      return this.seed / 4294967296;
    }
    start() {
      if (this.state === "ready") this.state = "playing";
    }
    ai(dt) {
      if (this.mode === "training") return {};
      this.aiClock -= dt;
      const [p, c] = this.fighters,
        d = Math.abs(p.x - c.x),
        dir = Math.sign(p.x - c.x);
      const hard = this.difficulty === "hard",
        easy = this.difficulty === "easy";
      if (this.aiClock <= 0) {
        this.aiClock = easy ? 0.5 : hard ? 0.15 : 0.3;
        const threat =
          p.melee > 0 ||
          this.projectiles.some(
            (b) => b.owner === 0 && Math.abs(b.x - c.x) < 180,
          );
        this.aiIntent = {
          move: d > c.mech.range - 15 ? dir : d < 45 ? -dir : 0,
          guard: threat && this.random() < (easy ? 0.2 : hard ? 0.85 : 0.55),
          melee: d < c.mech.range && this.random() < (easy ? 0.4 : 0.8),
          shoot: d > 120 && this.random() < (easy ? 0.25 : 0.6),
          jump: threat && this.random() < 0.22,
          dash: hard && d > 300 && this.random() < 0.25,
          ult:
            c.charge >= 100 &&
            (c.mech.key !== "boreal" || d < 225) &&
            (c.mech.key !== "kestrel" || d < 370),
        };
      }
      return this.aiIntent;
    }
    step(dt, input = {}, opponentInput) {
      if (this.state !== "playing") return;
      dt = clamp(dt, 0, 0.04);
      this.events = [];
      this.elapsed += dt;
      if (this.mode !== "training") this.time = Math.max(0, this.time - dt);
      const inputs = [
        input,
        opponentInput === undefined ? this.ai(dt) : opponentInput,
      ];
      this.fighters.forEach((f, i) =>
        this.move(f, this.fighters[1 - i], inputs[i], dt),
      );
      const [a, b] = this.fighters;
      if (Math.abs(a.y - b.y) < 70 && Math.abs(a.x - b.x) < 48) {
        const sign = a.x <= b.x ? 1 : -1,
          overlap = (48 - Math.abs(a.x - b.x)) / 2;
        a.x = clamp(a.x - overlap * sign, MIN_X, MAX_X);
        b.x = clamp(b.x + overlap * sign, MIN_X, MAX_X);
      }
      this.fighters.forEach((f, i) => {
        const other = this.fighters[1 - i];
        if (f.melee > 0.12 && f.melee < 0.28 && !f.meleeHit) {
          f.meleeHit = true;
          if (
            Math.abs(f.x - other.x) < f.mech.range &&
            Math.abs(f.y - other.y) < 75 &&
            (other.x - f.x) * f.facing > 0
          )
            this.hit(other, f, f.mech.attack, f.x, "slash");
        }
      });
      this.projectiles = this.projectiles.filter((p) => {
        const old = p.x;
        p.x += p.vx * dt;
        p.life -= dt;
        const target = this.fighters[1 - p.owner];
        if (
          Math.min(old, p.x) <= target.x + 25 &&
          Math.max(old, p.x) >= target.x - 25 &&
          p.y > target.y - (target.crouch ? 45 : 93) &&
          p.y < target.y
        ) {
          this.hit(target, this.fighters[p.owner], p.damage, old, "shot");
          return false;
        }
        return p.life > 0 && p.x > -30 && p.x < 990;
      });
      this.fields.forEach((field) => this.updateField(field, dt));
      this.fields = this.fields.filter((f) => f.age < f.duration);
      if (this.mode === "training") {
        for (const f of this.fighters) {
          if (f.hp <= 0) f.hp = f.mech.hp;
        }
      } else if (a.hp <= 0 || b.hp <= 0 || this.time <= 0) {
        this.state = "ended";
        const ah = a.hp / a.mech.hp,
          bh = b.hp / b.mech.hp;
        this.winner = Math.abs(ah - bh) < 0.0001 ? "draw" : ah > bh ? 0 : 1;
        this.events.push({ type: "end", winner: this.winner });
      }
    }
    move(f, other, input, dt) {
      for (const key of [
        "stun",
        "flash",
        "melee",
        "meleeCooldown",
        "shotCooldown",
        "dashCooldown",
        "dash",
        "ultimate",
        "slow",
      ])
        f[key] = Math.max(0, f[key] - dt);
      f.facing = other.x >= f.x ? 1 : -1;
      f.charge = Math.min(
        100,
        f.charge + dt * (this.mode === "training" && f.id === 0 ? 30 : 2.8),
      );
      f.guard =
        !!input.guard &&
        f.energy > 0 &&
        f.stun <= 0 &&
        f.melee <= 0 &&
        f.dash <= 0 &&
        f.ultimate <= 0;
      if (f.guard) {
        f.energy = Math.max(0, f.energy - 17 * dt);
        if (!f.energy) this.breakGuard(f);
      } else f.energy = Math.min(100, f.energy + (f.stun > 0 ? 8 : 22) * dt);
      const canAct = f.stun <= 0 && !f.guard && f.ultimate <= 0;
      f.crouch =
        !!input.crouch &&
        f.grounded &&
        f.stun <= 0 &&
        f.dash <= 0 &&
        f.ultimate <= 0;
      const movement = clamp(input.move || 0, -1, 1);
      if (canAct && input.ult && !f.lastUlt && f.charge >= 100)
        this.cast(f, other);
      if (canAct && f.ultimate <= 0) {
        if (input.jump && !f.lastJump && f.grounded) {
          f.vy = -395;
          f.grounded = false;
          f.crouch = false;
          this.events.push({ type: "jump", x: f.x, y: f.y, id: f.id });
        }
        if (
          input.dash &&
          !f.lastDash &&
          f.energy >= 22 &&
          f.dashCooldown <= 0 &&
          f.melee <= 0
        ) {
          f.energy -= 22;
          f.dash = 0.16;
          f.crouch = false;
          f.dashDir = movement || f.facing;
          f.dashCooldown = 0.72;
          this.events.push({ type: "dash", x: f.x, y: f.y - 40, id: f.id });
        }
        if (f.dash <= 0 && input.melee && f.meleeCooldown <= 0) {
          f.melee = 0.4;
          f.meleeCooldown = f.mech.cooldown;
          f.meleeHit = false;
          this.events.push({ type: "swing", x: f.x, y: f.y - 50, id: f.id });
        }
        if (
          f.dash <= 0 &&
          f.melee <= 0 &&
          input.shoot &&
          f.shotCooldown <= 0 &&
          f.energy >= 12
        ) {
          f.energy -= 12;
          f.shotCooldown = 0.46;
          this.projectiles.push({
            x: f.x + f.facing * 38,
            y: f.y - (f.crouch ? 28 : 56),
            vx: f.facing * 530,
            owner: f.id,
            life: 2,
            damage: f.mech.shot,
          });
          this.events.push({
            type: "shoot",
            x: f.x + f.facing * 40,
            y: f.y - (f.crouch ? 28 : 56),
            id: f.id,
          });
        }
      }
      f.lastJump = !!input.jump;
      f.lastDash = !!input.dash;
      f.lastUlt = !!input.ult;
      f.vx =
        f.stun > 0 || f.ultimate > 0
          ? 0
          : f.dash > 0
            ? f.dashDir * 560
            : movement *
              (f.crouch ? 40 : f.guard ? 55 : f.melee > 0 ? 65 : f.mech.speed) *
              (f.slow > 0 ? 0.45 : 1);
      f.moving = Math.abs(f.vx) > 0;
      f.x = clamp(f.x + f.vx * dt, MIN_X, MAX_X);
      f.vy += 1040 * dt;
      f.y += f.vy * dt;
      if (f.y >= FLOOR) {
        f.y = FLOOR;
        f.vy = 0;
        f.grounded = true;
      }
    }
    cast(f, other) {
      f.charge = 0;
      f.crouch = false;
      f.ultimate = 0.65;
      f.melee = 0;
      f.dash = 0;
      const kind = f.mech.key;
      this.fields.push({
        kind,
        owner: f.id,
        x: kind === "boreal" || kind === "kestrel" ? f.x : other.x,
        y: kind === "wraith" ? FLOOR - 70 : FLOOR,
        age: 0,
        duration: kind === "wraith" ? 3.1 : kind === "hound" ? 2.6 : 1.5,
        tick: 0,
        origin: f.x,
        facing: f.facing,
        marks:
          kind === "hound"
            ? [-150, -75, 0, 75, 150].map((v) =>
                clamp(other.x + v, MIN_X, MAX_X),
              )
            : [],
      });
      this.events.push({
        type: "ultimate",
        x: f.x,
        y: f.y - 55,
        id: f.id,
        name: f.mech.ultimate,
      });
    }
    updateField(z, dt) {
      z.age += dt;
      const f = this.fighters[z.owner],
        t = this.fighters[1 - z.owner],
        kind = z.kind;
      if (kind === "kestrel") {
        const index = Math.min(3, Math.floor((z.age - 0.22) / 0.22));
        if (index >= z.tick && z.tick < 4) {
          z.tick++;
          const destination = clamp(f.x + z.facing * 100, MIN_X, MAX_X);
          if (Math.abs(t.x - f.x) < 145 && Math.abs(t.y - f.y) < 100)
            this.hit(t, f, 10, f.x, "ultimate");
          this.events.push({
            type: "arc",
            x: destination,
            y: f.y - 55,
            id: f.id,
          });
          f.x = destination;
        }
      } else if (kind === "hound") {
        const index = Math.floor((z.age - 0.65) / 0.32);
        if (index >= z.tick && z.tick < z.marks.length) {
          const x = z.marks[z.tick++];
          this.events.push({ type: "explosion", x, y: FLOOR - 12, id: f.id });
          if (Math.abs(t.x - x) < 82 && t.y > FLOOR - 130)
            this.hit(t, f, 15, x, "ultimate");
        }
      } else if (kind === "wraith") {
        if (z.age > 0.5 && Math.abs(t.x - z.x) < 230) {
          t.x = clamp(
            t.x + Math.sign(z.x - t.x) * Math.min(Math.abs(t.x - z.x), 85 * dt),
            MIN_X,
            MAX_X,
          );
        }
        if (z.age > 0.5 + z.tick * 0.35) {
          z.tick++;
          if (Math.abs(t.x - z.x) < 125) this.hit(t, f, 5, z.x, "gravity");
        }
      } else if (kind === "seraph" && z.age >= 0.9 && !z.tick) {
        z.tick = 1;
        this.events.push({ type: "beam", x: z.x, y: FLOOR - 60, id: f.id });
        if (Math.abs(t.x - z.x) < 68) this.hit(t, f, 42, z.x, "ultimate");
      } else if (kind === "boreal" && z.age >= 0.4 && !z.tick) {
        z.tick = 1;
        this.events.push({ type: "frost", x: z.x, y: FLOOR - 40, id: f.id });
        if (Math.abs(t.x - z.x) < 230 && t.y > FLOOR - 155) {
          this.hit(t, f, 28, z.x, "ultimate");
          t.slow = 3;
          t.stun = 0.65;
        }
      }
    }
    breakGuard(f) {
      f.guard = false;
      f.stun = 0.72;
      this.events.push({ type: "break", x: f.x, y: f.y - 50, id: f.id });
    }
    hit(target, source, damage, sourceX, kind) {
      const blocked = target.guard && (sourceX - target.x) * target.facing >= 0;
      const dealt = damage * (blocked ? 0.2 : 1);
      target.hp = Math.max(0, Math.round((target.hp - dealt) * 10) / 10);
      target.flash = 0.12;
      this.hits[source.id]++;
      this.damage[source.id] += dealt;
      if (kind !== "ultimate" && kind !== "gravity")
        source.charge = Math.min(100, source.charge + dealt * 0.7);
      target.charge = Math.min(100, target.charge + dealt * 0.4);
      if (blocked) {
        target.energy = Math.max(0, target.energy - damage * 1.6);
        if (!target.energy) this.breakGuard(target);
      } else {
        target.stun =
          kind === "slash" ? 0.22 : kind === "gravity" ? 0.035 : 0.1;
        target.melee = 0;
        target.x = clamp(
          target.x + Math.sign(target.x - sourceX) * (kind === "slash" ? 8 : 3),
          MIN_X,
          MAX_X,
        );
      }
      this.events.push({
        type: blocked ? "block" : "hit",
        x: target.x,
        y: target.y - 52,
        damage: dealt,
        id: target.id,
        source: source.id,
      });
    }
  }
  root.MechModel = { Battle, FLOOR, MIN_X, MAX_X };
  if (typeof module !== "undefined") module.exports = root.MechModel;
})(globalThis);
