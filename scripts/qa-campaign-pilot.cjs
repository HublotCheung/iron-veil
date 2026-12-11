/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
// Read-only observations -> ordinary input actions; never changes runtime state.
class Pilot {
  constructor() {
    this.task = 0;
    this.rescueStep = 0;
  }
  next(s) {
    const p = s.fighters[0],
      level = s.campaign;
    const remaining = s.fighters.slice(1).filter((f) => f.hp > 0);
    const relay = [1520, 1720, 1850][level.chapter];
    const rescue = level.rescues[this.task === 1 ? 0 : 1];
    const go = (x) => (Math.abs(p.x - x) > 5 ? Math.sign(x - p.x) : 0);
    const hazard = level.hazards.find(
      (h) => !h.fired && Math.abs(p.x - h.x) < h.radius + 30,
    );
    if (hazard) return { move: p.x < hazard.x ? -1 : 1, shoot: true };
    if (this.task === 0 || this.task === 3) {
      const enemies = remaining
        .filter((f) => (this.task === 0 ? f.originX < relay : true))
        .sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x));
      if (!enemies.length) {
        this.task++;
        this.rescueStep = 0;
        return {};
      }
      const e = enemies[0],
        d = Math.abs(p.x - e.x);
      if (e.attackPhase === "windup" && d < 115) return { guard: true };
      return {
        move: d > 76 ? Math.sign(e.x - p.x) : 0,
        melee: d < 125,
        shoot: d >= 125,
        ult: p.charge >= 100 && d < 195,
      };
    }
    if (this.task === 1 || this.task === 4) {
      if (rescue.done) {
        this.task++;
        this.rescueStep = 0;
        return {};
      }
      const upper = level.platforms.find(
        (a) => a[2] === rescue.y && rescue.x >= a[0] && rescue.x <= a[0] + a[1],
      );
      const lower = level.platforms
        .filter(
          (a) =>
            a[2] > upper[2] && a[0] < upper[0] && a[0] + a[1] >= upper[0] - 120,
        )
        .at(-1);
      const first = lower[0] + 50,
        second = Math.min(lower[0] + lower[1] - 20, upper[0] + 25);
      if (this.rescueStep === 0) {
        if (Math.abs(p.x - first) < 8) {
          this.rescueStep = 1;
          return {};
        }
        return { move: go(first) };
      }
      if (this.rescueStep === 1) {
        if (p.grounded && Math.abs(p.y - lower[2]) < 1) {
          this.rescueStep = 2;
          return {};
        }
        return { jump: p.grounded };
      }
      if (this.rescueStep === 2) {
        if (Math.abs(p.x - second) < 8) {
          this.rescueStep = 3;
          return {};
        }
        return { move: go(second) };
      }
      if (this.rescueStep === 3) {
        if (p.grounded && Math.abs(p.y - upper[2]) < 1) {
          this.rescueStep = 4;
          return {};
        }
        return { jump: p.grounded };
      }
      return { move: go(rescue.x), guard: Math.abs(p.x - rescue.x) < 8 };
    }
    if (this.task === 2) {
      if (level.checkpoint) {
        this.task++;
        return {};
      }
      return { move: go(relay) };
    }
    return { move: go(level.width - 130) };
  }
}
module.exports = Pilot;
