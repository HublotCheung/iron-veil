/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { Battle } = require("../src/model.js");
const combat = require("../src/combat.js");
const op = require("../src/operation.js");
const roster = require("../src/roster.js");
const step = (b, n, input = {}, other = {}) => {
  for (let i = 0; i < n; i++) b.step(1 / 60, input, other);
};
function create(player = 0, enemy = 1, options) {
  const b = new Battle("normal", 42, player, enemy, "training", options);
  b.start();
  b.fighters[1].x = 310;
  return b;
}
test("windup telegraphs before damage, active hit confirms then recovery", () => {
  for (let i = 0; i < 5; i++) {
    const b = create(i),
      f = b.fighters[0],
      hp = b.fighters[1].hp;
    step(b, 1, { melee: true });
    assert.equal(f.attackPhase, "windup");
    assert.equal(b.fighters[1].hp, hp);
    step(b, Math.ceil(combat.profiles[f.mech.key].windup * 60) + 2);
    assert.ok(b.fighters[1].hp < hp);
    step(b, 80);
    assert.equal(f.attackPhase, "idle");
  }
});
test("three-hit chain finishes and idle clears combo", () => {
  const b = create();
  step(b, 110, { melee: true, move: 1 }, { move: 1 });
  assert.equal(b.maxCombo[0], 3);
  step(b, 90);
  assert.equal(b.fighters[0].combo, 0);
});
test("simultaneous melee contacts trade without player-slot advantage", () => {
  const b = create(0, 0);
  step(b, 12, { melee: true }, { melee: true });
  assert.equal(b.fighters[0].hp, b.fighters[1].hp);
  assert.ok(b.fighters[0].hp < 100);
});
test("moving into range during active frames can still connect", () => {
  const b = create();
  b.fighters[1].x = 600;
  step(b, 10, { melee: true });
  assert.equal(b.fighters[0].attackPhase, "active");
  assert.equal(b.fighters[0].meleeHit, false);
  b.fighters[1].x = 310;
  step(b, 1);
  assert.ok(b.fighters[1].hp < 140);
});
test("a press inside the final 140ms of recovery is buffered", () => {
  const b = create();
  b.fighters[1].x = 700;
  step(b, 1, { melee: true });
  step(b, 20);
  step(b, 1, { melee: true });
  step(b, 10);
  assert.equal(b.fighters[0].combo, 2);
  assert.notEqual(b.fighters[0].attackPhase, "idle");
});
test("perfect guard prevents damage, recovers energy and cannot be spammed", () => {
  const b = create(),
    [a, c] = b.fighters;
  a.energy = 60;
  step(b, 1, { guard: true });
  b.hit(a, c, 20, c.x, "slash");
  assert.equal(a.hp, a.mech.hp);
  assert.equal(b.parries[0], 1);
  assert.ok(a.energy > 70);
  assert.ok(c.stun >= 0.3);
  b.hitstop = 0;
  step(b, 1, {});
  step(b, 1, { guard: true });
  b.hit(a, c, 20, c.x, "slash");
  assert.equal(b.parries[0], 1);
  assert.ok(a.hp < a.mech.hp);
});
test("held guard becomes ordinary mitigation after perfect window", () => {
  const b = create(),
    [a, c] = b.fighters;
  step(b, 12, { guard: true });
  b.hit(a, c, 20, c.x, "slash");
  assert.equal(a.hp, 96);
  assert.equal(b.parries[0], 0);
});
test("impact creates an exposed window, then recovery prevents chain lock", () => {
  const b = create(),
    [a, c] = b.fighters;
  b.addImpact(c, a, 100);
  assert.equal(c.stagger, 0.8);
  b.hit(c, a, 8, a.x, "shot");
  assert.equal(c.hp, 130);
  b.addImpact(c, a, 100);
  assert.equal(b.staggers[0], 1);
  step(b, 70);
  assert.equal(c.stagger, 0);
  b.addImpact(c, a, 100);
  assert.equal(b.staggers[0], 1);
  step(b, 65);
  b.addImpact(c, a, 100);
  assert.equal(b.staggers[0], 2);
});
test("impact decays after 1.8s without damage", () => {
  const b = create(),
    [a, c] = b.fighters;
  b.addImpact(c, a, 50);
  step(b, 90);
  assert.equal(c.impact, 50);
  step(b, 140);
  assert.equal(c.impact, 0);
});
test("boost evade only covers the middle window and never ultimate fields", () => {
  const b = create(),
    [a, c] = b.fighters;
  a.dash = 0.1;
  b.hit(a, c, 10, c.x, "shot");
  assert.equal(a.hp, 100);
  b.hit(a, c, 10, c.x, "ultimate");
  assert.equal(a.hp, 90);
  a.dash = 0.15;
  b.hit(a, c, 10, c.x, "shot");
  assert.equal(a.hp, 80);
});
test("perfect guarding frost prevents both damage and freeze", () => {
  const b = create(0, 4),
    [a, c] = b.fighters;
  c.charge = 100;
  b.cast(c, a);
  b.fields[0].age = 0.4;
  a.guard = true;
  a.parryWindow = 0.1;
  b.updateField(b.fields[0], 0.016);
  assert.equal(a.hp, 100);
  assert.equal(a.slow, 0);
  assert.equal(a.stun, 0);
});
test("modules have visible tradeoffs and do not mutate shared roster", () => {
  const scout = combat.equip(roster[0], "skirmish"),
    siege = combat.equip(roster[0], "siege", ["breaker", "rescue"]);
  assert.equal(scout.hp, 88);
  assert.ok(scout.speed > roster[0].speed);
  assert.equal(siege.hp, 115);
  assert.ok(siege.speed < roster[0].speed);
  assert.equal(siege.impactScale, 1.5);
  assert.equal(siege.armorScale, 0.9);
  assert.equal(roster[0].hp, 100);
});
test("operation traverses three chapters, repairs, persists and records either ending", () => {
  for (const ending of ["people", "archive"]) {
    let run = op.create(2, "skirmish", "easy");
    assert.ok(op.victory(run, 30));
    assert.equal(op.victory(run, 80), false);
    assert.equal(op.salvage(run, "bogus", 84), false);
    assert.ok(op.salvage(run, "rescue", 84));
    assert.equal(run.health, 59);
    run = op.restore(JSON.parse(JSON.stringify(run)));
    assert.equal(run.stage, 1);
    assert.ok(op.victory(run, 44));
    assert.equal(op.salvage(run, "rescue", 84), false);
    assert.ok(op.salvage(run, "breaker", 84));
    assert.ok(op.victory(run, 12));
    assert.equal(run.phase, "decision");
    assert.ok(op.finish(run, ending));
    assert.equal(op.finish(run, ending), false);
    assert.equal(op.restore(run).ending, ending);
    assert.equal(run.cleared, 3);
  }
});
test("malformed or inconsistent saves safely fall back to a new operation", () => {
  for (const bad of [
    null,
    {},
    { ...op.create(), player: 7 },
    { ...op.create(), stage: 8 },
    { ...op.create(), health: Infinity },
    { ...op.create(), upgrades: ["rescue", "rescue"] },
    { ...op.create(), phase: "complete" },
    { ...op.create(), cleared: 3 },
  ])
    assert.equal(op.restore(bad), null);
});
test("defeat retry keeps chapter starting health and configuration", () => {
  const run = op.create();
  op.victory(run, 42);
  op.salvage(run, "rescue", 100);
  const b = create(0, 1, { health: run.health, upgrades: run.upgrades });
  b.fighters[0].hp = 1;
  const retry = create(0, 1, { health: run.health, upgrades: run.upgrades });
  assert.equal(retry.fighters[0].hp, 77);
  assert.equal(run.stage, 1);
});
test("seeded replay is identical with v5 rules", () => {
  const a = new Battle("hard", 143, 0, 4),
    b = new Battle("hard", 143, 0, 4);
  a.start();
  b.start();
  for (let i = 0; i < 1000; i++) {
    const input = {
      move: i % 120 < 80 ? 1 : -1,
      melee: true,
      shoot: true,
      guard: i % 120 > 100,
      dash: i % 90 === 0,
      ult: i % 180 === 0,
    };
    a.step(1 / 60, input);
    b.step(1 / 60, input);
  }
  assert.deepEqual(a.fighters, b.fighters);
  assert.equal(a.seed, b.seed);
});
