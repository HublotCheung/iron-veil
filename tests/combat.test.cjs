/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
const { test } = require("node:test"),
  assert = require("node:assert/strict");
const { Battle, FLOOR, MIN_X, MAX_X } = require("../src/model.js");
const roster = require("../src/roster.js");
const run = (b, n, input = {}, other = {}) => {
  for (let i = 0; i < n; i++) b.step(1 / 60, input, other);
};
const battle = (i = 0, j = 1, mode = "duel") => {
  const b = new Battle("normal", 42, i, j, mode);
  b.start();
  return b;
};
test("crouching evades standing shots but low shots still hit", () => {
  const b = battle();
  b.fighters[1].x = 400;
  b.projectiles.push({
    x: 350,
    y: FLOOR - 56,
    vx: 4000,
    owner: 0,
    life: 2,
    damage: 8,
  });
  b.step(0.04, {}, { crouch: true });
  assert.equal(b.fighters[1].crouch, true);
  assert.equal(b.fighters[1].hp, 140);
  b.projectiles.push({
    x: 350,
    y: FLOOR - 28,
    vx: 4000,
    owner: 0,
    life: 2,
    damage: 8,
  });
  b.step(0.04, {}, { crouch: true });
  assert.equal(b.fighters[1].hp, 132);
});
test("crouch changes movement and firing height; jump and dash exit crouch", () => {
  const b = battle();
  b.step(1 / 60, { crouch: true, shoot: true, move: 1 }, {});
  assert.equal(b.fighters[0].vx, 40);
  assert.equal(b.projectiles[0].y, FLOOR - 28);
  b.step(1 / 60, { crouch: true, jump: true }, {});
  assert.equal(b.fighters[0].crouch, false);
  assert.ok(b.fighters[0].y < FLOOR);
  const d = battle();
  d.step(1 / 60, { crouch: true, dash: true }, {});
  assert.equal(d.fighters[0].crouch, false);
  assert.ok(d.fighters[0].dash > 0);
});
test("crouch does not evade melee or grant invulnerability", () => {
  const b = battle();
  b.fighters[1].x = 320;
  run(b, 25, { melee: true }, { crouch: true });
  assert.ok(b.fighters[1].hp < 140);
});
test("five distinct chassis and ultimate protocols", () => {
  assert.equal(roster.length, 5);
  assert.equal(new Set(roster.map((m) => m.ultimate)).size, 5);
  assert.equal(new Set(roster.map((m) => m.color)).size, 5);
});
test("ready and paused simulation stay frozen", () => {
  const b = new Battle();
  b.step(1, { move: 1 });
  assert.equal(b.time, 90);
  b.start();
  b.state = "paused";
  run(b, 60, { move: 1 });
  assert.equal(b.fighters[0].x, 245);
});
test("movement respects arena boundaries", () => {
  const b = battle();
  b.fighters[1].y = 0;
  run(b, 400, { move: -1 });
  assert.equal(b.fighters[0].x, MIN_X);
  run(b, 900, { move: 1 }, { move: 1 });
  assert.ok(b.fighters.every((f) => f.x >= MIN_X && f.x <= MAX_X));
});
test("jump lands and holding jump cannot auto-repeat", () => {
  const b = battle();
  run(b, 5, { jump: true });
  assert.ok(b.fighters[0].y < FLOOR);
  run(b, 100, { jump: true });
  assert.equal(b.fighters[0].y, FLOOR);
  b.step(1 / 60, {}, {});
  b.step(1 / 60, { jump: true }, {});
  assert.ok(b.fighters[0].y < FLOOR);
});
test("swept projectiles hit at large simulation timestep", () => {
  const b = battle();
  b.fighters[1].x = 400;
  b.projectiles.push({
    x: 310,
    y: FLOOR - 50,
    vx: 4000,
    owner: 0,
    life: 2,
    damage: 8,
  });
  b.step(0.04, {}, {});
  assert.equal(b.fighters[1].hp, 132);
  assert.equal(b.projectiles.length, 0);
});
test("melee only damages once per swing and requires range", () => {
  const b = battle();
  b.fighters[1].x = 320;
  b.step(1 / 60, { melee: true }, {});
  run(b, 25);
  assert.equal(b.fighters[1].hp, 127);
  const c = battle();
  run(c, 25, { melee: true });
  assert.equal(c.fighters[1].hp, 140);
});
test("front guard reduces damage and back attack bypasses", () => {
  const b = battle();
  const [a, c] = b.fighters;
  c.guard = true;
  b.hit(c, a, 20, a.x, "slash");
  assert.equal(c.hp, 136);
  b.hit(c, a, 20, c.x + 30, "slash");
  assert.equal(c.hp, 116);
});
test("depleted guard breaks and stuns", () => {
  const b = battle();
  const [a, c] = b.fighters;
  c.guard = true;
  c.energy = 5;
  b.hit(c, a, 20, a.x, "slash");
  assert.equal(c.guard, false);
  assert.equal(c.energy, 0);
  assert.ok(c.stun > 0.5);
});
test("dash costs energy and cannot repeat while key held", () => {
  const b = battle();
  b.step(1 / 60, { dash: true }, {});
  assert.ok(b.fighters[0].energy <= 78.5);
  run(b, 100, { dash: true });
  assert.equal(b.fighters[0].dash, 0);
});
test("insufficient energy prevents shooting", () => {
  const b = battle();
  b.fighters[0].energy = 0;
  b.step(1 / 60, { shoot: true }, {});
  assert.equal(b.projectiles.length, 0);
});
for (let i = 0; i < 5; i++)
  test(roster[i].key + " ultimate spends meter and damages in range", () => {
    const b = battle(i, 1),
      [a, c] = b.fighters;
    a.charge = 100;
    a.x = 300;
    c.x = 390;
    b.step(1 / 60, { ult: true }, {});
    assert.equal(a.charge, 0);
    assert.equal(b.fields[0].kind, roster[i].key);
    run(b, 210);
    assert.ok(c.hp < c.mech.hp, roster[i].key + " did not hit");
    assert.equal(b.fields.length, 0);
  });
test("unfilled meter and held ultimate do not cast repeatedly", () => {
  const b = battle();
  run(b, 30, { ult: true });
  assert.equal(b.fields.length, 0);
  b.fighters[0].charge = 100;
  run(b, 1, { ult: true });
  assert.equal(b.fields.length, 0);
  b.step(1 / 60, {}, {});
  b.step(1 / 60, { ult: true }, {});
  assert.equal(b.fields.length, 1);
});
test("telegraphed orbital beam can be evaded", () => {
  const b = battle(3);
  b.fighters[0].charge = 100;
  b.step(1 / 60, { ult: true }, {});
  const c = b.fighters[1];
  c.x -= 180;
  run(b, 110);
  assert.equal(c.hp, c.mech.hp);
});
test("gravity cannot bank missed pulses into a damage burst", () => {
  const b = battle(2),
    [a, c] = b.fighters;
  a.charge = 100;
  b.step(1 / 60, { ult: true }, {});
  const center = b.fields[0].x;
  c.x = center - 350;
  run(b, 120);
  assert.equal(c.hp, c.mech.hp);
  c.x = center;
  run(b, 8);
  assert.ok(c.mech.hp - c.hp <= 5);
});
test("frost applies slow and expires", () => {
  const b = battle(4);
  b.fighters[0].charge = 100;
  b.fighters[1].x = 360;
  b.step(1 / 60, { ult: true }, {});
  run(b, 30);
  assert.ok(b.fighters[1].slow > 0);
  run(b, 240);
  assert.equal(b.fighters[1].slow, 0);
});
test("timeout compares health percentage across different max HP", () => {
  const b = battle(0, 1);
  b.fighters[0].hp = 80;
  b.fighters[1].hp = 100;
  b.time = 0.001;
  b.step(1 / 60, {}, {});
  assert.equal(b.winner, 0);
  assert.equal(b.state, "ended");
});
test("knockout finishes round and equal percentages draw", () => {
  const b = battle();
  b.fighters[1].hp = 0;
  b.step(1 / 60, {}, {});
  assert.equal(b.winner, 0);
  const d = battle();
  d.time = 0.001;
  d.step(1 / 60, {}, {});
  assert.equal(d.winner, "draw");
});
test("training restores defeated target and uses unlimited time", () => {
  const b = battle(0, 1, "training");
  b.fighters[1].hp = 0;
  run(b, 60);
  assert.equal(b.fighters[1].hp, 140);
  assert.equal(b.time, 90);
  assert.equal(b.state, "playing");
  assert.equal(b.fighters[0].charge, 100);
});
test("seeded AI simulations remain finite across all matchups", () => {
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 5; j++) {
      const b = battle(i, j);
      for (let t = 0; t < 1800 && b.state === "playing"; t++)
        b.step(1 / 60, {
          move: t % 180 < 90 ? 1 : -1,
          melee: true,
          shoot: true,
          ult: t % 90 === 0,
          jump: t % 120 === 0,
        });
      assert.ok(
        b.fighters.every(
          (f) =>
            Number.isFinite(f.hp) &&
            f.hp >= 0 &&
            f.energy >= 0 &&
            f.charge <= 100,
        ),
      );
    }
});
