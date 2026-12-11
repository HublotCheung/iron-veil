/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const model = root.MechModel || require("./model.js");
  const combat = root.MechCombat || require("./combat.js");
  const data = root.MechCampaignData || require("./campaign-data.js");
  const roster = root.MechRoster || require("./roster.js");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  class Campaign extends model.Battle {
    constructor(run) {
      super(run.difficulty, 6006 + run.chapter, run.player, 1, "campaign", {
        module: run.core,
        upgrades: run.upgrades,
      });
      this.level = data.levels[run.chapter];
      this.minX = 42;
      this.maxX = this.level.width - 42;
      this.fighters = [this.fighters[0]];
      this.fighters[0].x = run.checkpoint?.x || 130;
      this.fighters[0].charge = 45;
      this.level.enemies.forEach(([type, x], i) => {
        const spec = data.types[type],
          mech = combat.equip(
            roster[type === "boss" ? this.level.boss : spec.frame],
          );
        Object.assign(mech, {
          hp: Math.round(
            spec.hp *
              (run.difficulty === "easy"
                ? 0.78
                : run.difficulty === "hard"
                  ? 1.15
                  : 1),
          ),
          attack: spec.attack,
          shot: spec.shot,
          speed: spec.speed,
          armorScale: 1,
          name: spec.name,
        });
        const f = model.fighter(i + 1, x, mech, false);
        Object.assign(f, {
          type,
          originX: x,
          fireClock: 1.2 + i * 0.17,
          warning: 0,
          phase: 1,
          abilityClock: 3,
          dead: false,
          hitTargets: new Set(),
        });
        if (run.checkpoint?.defeated.includes(i)) {
          f.hp = 0;
          f.dead = true;
        }
        this.fighters.push(f);
      });
      for (const key of ["hits", "damage", "parries", "staggers", "maxCombo"])
        this[key] = this.fighters.map(() => 0);
      this.fighters[0].hitTargets = new Set();
      this.rescues = this.level.rescues.map(([x, y, name], id) => ({
        x,
        y,
        name,
        id,
        progress: 0,
        done: run.checkpoint?.rescued.includes(id) || false,
      }));
      this.checkpointActive = !!run.checkpoint;
      this.playerGrace = 0;
      this.jumpBuffer = 0;
      this.coyote = 0;
      this.previousJump = false;
      this.radioIndex = 0;
      this.hazards = [];
      this.cameraX = clamp(this.fighters[0].x - 280, 0, this.level.width - 960);
      this.time = 0;
      this.kills = 0;
      this.lastCause = "";
      this.checkpointSnapshot = run.checkpoint;
    }
    living() {
      return this.fighters.slice(1).filter((f) => f.hp > 0);
    }
    nearest() {
      const p = this.fighters[0];
      return (
        this.living().sort(
          (a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x),
        )[0] || this.fighters[1]
      );
    }
    snapshotCheckpoint() {
      return {
        x: this.level.checkpoint,
        defeated: this.fighters
          .slice(1)
          .flatMap((f, i) => (f.hp <= 0 ? [i] : [])),
        rescued: this.rescues.filter((r) => r.done).map((r) => r.id),
      };
    }
    hit(target, source, damage, sourceX, kind) {
      if (target.hp <= 0 || (target.id === 0 && this.playerGrace > 0))
        return false;
      const hp = target.hp;
      const ok = super.hit(
        target,
        source,
        damage *
          (target.id === 0
            ? this.difficulty === "easy"
              ? 0.6
              : this.difficulty === "hard"
                ? 1.2
                : 0.85
            : 1),
        sourceX,
        kind,
      );
      if (target.id === 0 && target.hp < hp && !target.guard) {
        this.playerGrace = 0.38;
        this.lastCause =
          source.type === "boss"
            ? "首领重击"
            : kind === "shot"
              ? "炮火命中"
              : "近战命中";
      }
      return ok;
    }
    cast(f, other) {
      // Reuse each chassis' established protocol, target geometry and timing.
      super.cast(f, other);
      for (const z of this.fields) {
        z.x = clamp(z.x, this.minX, this.maxX);
        if (z.kind === "hound")
          z.marks = [-150, -75, 0, 75, 150].map((v) =>
            clamp(other.x + v, this.minX, this.maxX),
          );
      }
    }
    updateCampaignField(z, dt) {
      z.age += dt;
      const f = this.fighters[z.owner],
        targets = z.owner === 0 ? this.living() : [this.fighters[0]];
      if (z.kind === "kestrel" && z.age >= 0.22 + z.tick * 0.22 && z.tick < 4) {
        z.tick++;
        targets.forEach((t) => {
          if (Math.abs(t.x - f.x) < 155 && Math.abs(t.y - f.y) < 110)
            this.hit(t, f, 13, f.x, "ultimate");
        });
        f.x = clamp(f.x + z.facing * 100, this.minX, this.maxX);
        this.events.push({ type: "arc", x: f.x, y: f.y - 50, id: f.id });
      } else if (
        z.kind === "hound" &&
        z.age >= 0.65 + z.tick * 0.32 &&
        z.tick < 5
      ) {
        const x = z.marks[z.tick++];
        targets.forEach((t) => {
          if (Math.abs(t.x - x) < 90 && t.y > 210)
            this.hit(t, f, 19, x, "ultimate");
        });
        this.events.push({ type: "explosion", x, y: 338, id: f.id });
      } else if (z.kind === "wraith") {
        if (z.age > 0.5)
          targets.forEach((t) => {
            if (Math.abs(t.x - z.x) < 230)
              t.x += Math.sign(z.x - t.x) * 70 * dt;
          });
        if (z.age >= 0.5 + z.tick * 0.35) {
          z.tick++;
          targets.forEach((t) => {
            if (Math.abs(t.x - z.x) < 130) this.hit(t, f, 7, z.x, "gravity");
          });
        }
      } else if (
        ["seraph", "boreal"].includes(z.kind) &&
        z.age >= (z.kind === "seraph" ? 0.9 : 0.4) &&
        !z.tick
      ) {
        z.tick++;
        targets.forEach((t) => {
          if (Math.abs(t.x - z.x) < (z.kind === "seraph" ? 85 : 240)) {
            if (
              this.hit(t, f, z.kind === "seraph" ? 54 : 38, z.x, "ultimate") &&
              z.kind === "boreal"
            )
              t.slow = 3;
          }
        });
        this.events.push({
          type: z.kind === "seraph" ? "beam" : "frost",
          x: z.x,
          y: 300,
          id: f.id,
        });
      }
    }
    enemyInput(f, dt, meleeOwner) {
      const p = this.fighters[0],
        dx = p.x - f.x,
        d = Math.abs(dx);
      // Distant enemies cannot attack the player from outside the viewport.
      if (d > 610 || f.x < this.cameraX - 30 || f.x > this.cameraX + 990) {
        f.warning = 0;
        return {};
      }
      if (f.type === "boss" && f.hp < f.mech.hp * 0.5 && f.phase === 1) {
        f.phase = 2;
        f.abilityClock = 1.8;
        this.events.push({
          type: "radio",
          text: "伊芙：它正在解除功率限制！先看预警，再找反击窗口。",
        });
      }
      f.fireClock -= dt;
      const input = {
        move:
          f.type === "gunner"
            ? 0
            : d > (f.type === "boss" ? 180 : 76)
              ? Math.sign(dx)
              : 0,
        melee:
          meleeOwner === f.id && d < f.mech.range && Math.abs(p.y - f.y) < 80,
      };
      if (
        ["gunner", "boss"].includes(f.type) &&
        f.fireClock <= 0 &&
        f.warning <= 0
      )
        f.warning = 0.75;
      if (f.warning > 0) {
        f.warning -= dt;
        input.move = 0;
        input.melee = false;
        if (f.warning <= 0) {
          input.shoot = true;
          f.fireClock = f.phase === 2 ? 1.6 : 2.3;
        }
      }
      if (f.type === "boss") {
        f.abilityClock -= dt;
        if (f.abilityClock <= 0 && d < 580) {
          this.hazards.push({
            x: p.x,
            owner: f.id,
            age: 0,
            warning: 0.95,
            radius: f.phase === 2 ? 78 : 64,
            fired: false,
          });
          f.abilityClock = f.phase === 2 ? 2.6 : 4.5;
        }
      }
      return input;
    }
    step(dt, input = {}) {
      if (this.state !== "playing") return;
      dt = clamp(dt, 0, 0.04);
      this.events = [];
      const p = this.fighters[0];
      if (input.jump && !this.previousJump) this.jumpBuffer = 0.13;
      this.previousJump = !!input.jump;
      if (this.hitstop > 0) {
        this.hitstop = Math.max(0, this.hitstop - dt);
        if (input.melee) p.meleeBuffer = combat.buffer;
        return;
      }
      this.elapsed += dt;
      this.time = this.elapsed;
      this.playerGrace = Math.max(0, this.playerGrace - dt);
      this.coyote = p.grounded ? 0.09 : Math.max(0, this.coyote - dt);
      this.jumpBuffer = Math.max(0, this.jumpBuffer - dt);
      const nearest = this.nearest(),
        previousY = p.y;
      const jump =
        this.jumpBuffer > 0 &&
        (p.grounded || this.coyote > 0) &&
        p.stun <= 0 &&
        !input.guard &&
        p.ultimate <= 0;
      if (jump) {
        p.grounded = true;
        p.lastJump = false;
      }
      super.move(p, nearest, { ...input, jump }, dt);
      if (jump) {
        p.vy = -450;
        this.jumpBuffer = 0;
        this.coyote = 0;
      }
      if (Math.abs(nearest.x - p.x) > 270 || nearest.hp <= 0) {
        if (input.move) p.facing = Math.sign(input.move);
      }
      let supported = p.y >= model.FLOOR;
      for (const [x, width, y] of this.level.platforms) {
        if (
          p.x >= x &&
          p.x <= x + width &&
          p.vy >= 0 &&
          previousY <= y + 0.5 &&
          p.y >= y
        ) {
          p.y = y;
          p.vy = 0;
          p.grounded = supported = true;
        }
      }
      if (!supported && !jump) p.grounded = false;
      const meleeOwner = this.living()
        .filter((f) => Math.abs(f.x - p.x) < 135)
        .sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x))[0]?.id;
      for (const f of this.living()) {
        const next = this.enemyInput(f, dt, meleeOwner);
        super.move(f, p, next, dt);
        // Enemy energy recovers, but AI never receives free untelegraphed ultimates.
        f.x = clamp(f.x, f.originX - 380, f.originX + 380);
      }
      // Snapshot all active contacts before resolving to preserve simultaneous trades.
      const contacts = [];
      for (const f of this.fighters.filter((f) => f.hp > 0)) {
        if (f.attackPhase === "windup") f.hitTargets.clear();
        if (f.attackPhase !== "active") continue;
        const targets = f.id === 0 ? this.living() : [p];
        for (const other of targets) {
          if (
            f.hitTargets.has(other.id) ||
            Math.abs(f.x - other.x) > f.mech.range + (f.combo === 3 ? 16 : 0) ||
            Math.abs(f.y - other.y) > 80 ||
            (other.x - f.x) * f.facing < 0
          )
            continue;
          f.hitTargets.add(other.id);
          contacts.push([
            other,
            f,
            f.mech.attack *
              (f.combo === 3 ? 1.4 : f.combo === 2 ? 0.85 : 1) *
              (f.riposte > 0 ? 1.2 : 1),
            f.x,
          ]);
        }
      }
      for (const [target, source, damage, x] of contacts)
        this.hit(target, source, damage, x, "slash");
      this.projectiles = this.projectiles.filter((b) => {
        const old = b.x;
        b.x += b.vx * dt;
        b.life -= dt;
        const targets = b.owner === 0 ? this.living() : [p];
        for (const target of targets.sort(
          (a, b) => Math.abs(a.x - old) - Math.abs(b.x - old),
        )) {
          if (
            Math.min(old, b.x) <= target.x + 25 &&
            Math.max(old, b.x) >= target.x - 25 &&
            b.y > target.y - (target.crouch ? 45 : 93) &&
            b.y < target.y
          ) {
            this.hit(target, this.fighters[b.owner], b.damage, old, "shot");
            return false;
          }
        }
        return b.life > 0 && b.x > 0 && b.x < this.level.width;
      });
      for (const z of this.fields) this.updateCampaignField(z, dt);
      this.fields = this.fields.filter((z) => z.age < z.duration);
      for (const h of this.hazards) {
        h.age += dt;
        if (h.age >= h.warning && !h.fired) {
          h.fired = true;
          if (this.fighters[h.owner].hp > 0) {
            this.events.push({ type: "beam", x: h.x, y: 315, id: h.owner });
            if (Math.abs(p.x - h.x) < h.radius)
              this.hit(p, this.fighters[h.owner], 19, h.x, "ultimate");
          }
        }
      }
      this.hazards = this.hazards.filter((h) => h.age < h.warning + 0.35);
      for (const f of this.fighters.slice(1)) {
        if (f.hp <= 0 && !f.dead) {
          f.dead = true;
          this.kills++;
          p.charge = Math.min(100, p.charge + 9);
          this.events.push({
            type: "explosion",
            x: f.x,
            y: f.y - 35,
            id: f.id,
          });
        }
      }
      for (const r of this.rescues) {
        if (r.done) continue;
        const inRange = Math.abs(p.x - r.x) < 65 && Math.abs(p.y - r.y) < 30;
        r.progress =
          inRange && p.guard
            ? Math.min(1, r.progress + dt / 0.85)
            : Math.max(0, r.progress - dt * 0.5);
        if (r.progress >= 1) {
          r.done = true;
          this.events.push({
            type: "rescue",
            x: r.x,
            y: r.y - 35,
            id: 0,
            text: "伊芙：收到救援坐标。我们会带他们回家。",
          });
          if (this.checkpointActive) {
            this.checkpointSnapshot = this.snapshotCheckpoint();
            this.events.push({
              type: "checkpoint",
              snapshot: this.checkpointSnapshot,
            });
          }
        }
      }
      if (
        !this.checkpointActive &&
        Math.abs(p.x - this.level.checkpoint) < 70 &&
        !this.living().some((f) => f.originX < this.level.checkpoint)
      ) {
        this.checkpointActive = true;
        p.hp = p.mech.hp;
        p.energy = 100;
        this.checkpointSnapshot = this.snapshotCheckpoint();
        this.events.push({
          type: "checkpoint",
          snapshot: this.checkpointSnapshot,
          text: "中继站已连接 · 装甲修复 · 进度已保存",
        });
      }
      while (
        this.radioIndex < this.level.radio.length &&
        p.x > this.level.radio[this.radioIndex][0]
      ) {
        this.events.push({
          type: "radio",
          text: this.level.radio[this.radioIndex++][1],
        });
      }
      this.cameraX +=
        (clamp(p.x - 340, 0, this.level.width - 960) - this.cameraX) *
        Math.min(1, dt * 6);
      if (
        p.hp <= 0 ||
        (p.x > this.level.width - 165 && !this.living().length)
      ) {
        this.state = "ended";
        this.winner = p.hp > 0 ? 0 : 1;
        this.events.push({ type: "end", winner: this.winner });
      }
    }
  }
  root.MechCampaign = Campaign;
  if (typeof module !== "undefined") module.exports = Campaign;
})(globalThis);
