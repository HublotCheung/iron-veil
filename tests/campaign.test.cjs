/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
const { test } = require("node:test"),
  assert = require("node:assert/strict");
const Campaign = require("../src/campaign.js"),
  session = require("../src/campaign-session.js");
const data = require("../src/campaign-data.js");
function make() {
  const b = new Campaign(session.create());
  b.start();
  return b;
}
function step(b, n, input = {}) {
  for (let i = 0; i < n; i++) b.step(1 / 60, input);
}
function quiet(b) {
  for (const f of b.fighters.slice(1)) {
    f.hp = 0;
    f.dead = true;
  }
}
test("campaign has a full scrolling world and no ninety-second failure", () => {
  const b = make();
  quiet(b);
  step(b, 6000);
  assert.equal(b.state, "playing");
  assert.ok(b.elapsed > 99);
  assert.equal(b.level.width, 3200);
  step(b, 300, { move: 1 });
  assert.ok(b.fighters[0].x > 918);
  assert.ok(b.cameraX > 300);
});
test("shared knockback respects campaign bounds beyond the old arena", () => {
  const b = make(),
    p = b.fighters[0],
    enemy = b.fighters[1];
  p.x = 2000;
  enemy.x = 2060;
  b.hit(p, enemy, 5, enemy.x, "slash");
  assert.ok(p.x > 1900);
});
test("jump lands on a one-way platform without hitting its underside", () => {
  const b = make();
  quiet(b);
  const p = b.fighters[0];
  p.x = 430;
  step(b, 1, { jump: true });
  step(b, 55);
  assert.equal(p.y, 275);
  assert.equal(p.grounded, true);
  step(b, 1, { jump: true });
  assert.ok(p.y < 275);
});
test("walking off a ledge allows a brief coyote jump", () => {
  const b = make();
  quiet(b);
  const p = b.fighters[0];
  p.x = 629;
  p.y = 275;
  p.grounded = true;
  step(b, 1, { move: 1 });
  assert.equal(p.grounded, false);
  step(b, 2);
  step(b, 1, { jump: true });
  assert.ok(p.vy < -400);
});
test("jump press just before landing is buffered", () => {
  const b = make();
  quiet(b);
  const p = b.fighters[0];
  p.x = 150;
  p.y = 343;
  p.vy = 180;
  p.grounded = false;
  step(b, 1, { jump: true });
  step(b, 4);
  assert.ok(p.vy < 0);
  assert.ok(p.y < 330);
});
test("holding guard does not trigger a jump through the jump buffer", () => {
  const b = make();
  quiet(b);
  step(b, 5, { jump: true, guard: true });
  assert.equal(b.fighters[0].y, 348);
});
test("one melee swing hits multiple foes once each", () => {
  const b = make(),
    p = b.fighters[0];
  p.x = 650;
  const a = b.fighters[1],
    c = b.fighters[2];
  a.x = 710;
  c.x = 725;
  a.mech.speed = c.mech.speed = 0;
  a.fireClock = c.fireClock = 99;
  const hp = [a.hp, c.hp];
  step(b, 1, { melee: true });
  step(b, 17);
  assert.ok(a.hp < hp[0]);
  assert.ok(c.hp < hp[1]);
  assert.equal(b.hits[0], 2);
});
test("player damage grace prevents overlapping enemy hits from chain locking", () => {
  const b = make(),
    p = b.fighters[0],
    a = b.fighters[1],
    c = b.fighters[2];
  p.x = 200;
  b.hit(p, a, 10, 250, "shot");
  const hp = p.hp;
  b.hit(p, c, 10, 250, "slash");
  assert.equal(p.hp, hp);
  step(b, 30);
  b.hit(p, c, 10, 250, "shot");
  assert.ok(p.hp < hp);
});
test("offscreen enemies cannot begin shooting or boss hazards", () => {
  const b = make();
  for (const f of b.fighters.slice(1)) f.fireClock = f.abilityClock = 0;
  step(b, 80);
  assert.equal(b.projectiles.length, 0);
  assert.equal(b.hazards.length, 0);
});
test("sentry warning precedes its projectile", () => {
  const b = make(),
    p = b.fighters[0],
    f = b.fighters[2];
  p.x = 900;
  b.cameraX = 550;
  f.fireClock = 0;
  step(b, 1);
  assert.ok(f.warning > 0.6);
  assert.equal(b.projectiles.length, 0);
  step(b, 46);
  assert.ok(b.projectiles.length > 0);
});
test("boss second phase telegraphs a hazard before dealing damage", () => {
  const b = make(),
    p = b.fighters[0],
    f = b.fighters.at(-1);
  p.x = 2700;
  b.cameraX = 2240;
  f.hp = f.mech.hp * 0.45;
  step(b, 1);
  assert.equal(f.phase, 2);
  assert.equal(b.hazards.length, 0);
  f.abilityClock = 0;
  step(b, 1);
  assert.equal(b.hazards.length, 1);
  assert.equal(b.hazards[0].fired, false);
  p.x = 2400;
  step(b, 59);
  assert.equal(b.hazards[0].fired, true);
});
test("rescue needs sustained guard at the correct platform height", () => {
  const b = make();
  quiet(b);
  const p = b.fighters[0],
    r = b.rescues[0];
  p.x = r.x;
  step(b, 70, { guard: true });
  assert.equal(r.done, false);
  p.y = r.y;
  p.grounded = true;
  step(b, 55, { guard: true });
  assert.equal(r.done, true);
  assert.equal(b.rescues.filter((r) => r.done).length, 1);
});
test("relay requires approach clear and restores hull at a saved checkpoint", () => {
  const b = make(),
    p = b.fighters[0];
  p.x = b.level.checkpoint;
  p.hp = 10;
  step(b, 1);
  assert.equal(b.checkpointActive, false);
  for (const f of b.fighters.slice(1))
    if (f.originX < b.level.checkpoint) {
      f.hp = 0;
      f.dead = true;
    }
  step(b, 1);
  assert.equal(b.checkpointActive, true);
  assert.equal(p.hp, p.mech.hp);
  const raw = session.create();
  raw.checkpoint = b.checkpointSnapshot;
  const restored = session.restore(JSON.parse(JSON.stringify(raw)));
  assert.ok(restored);
  const retry = new Campaign(restored);
  assert.equal(retry.fighters[0].x, b.level.checkpoint);
  assert.ok(retry.fighters.slice(1, 4).every((f) => f.hp === 0));
});
test("clearing enemies is insufficient until the player reaches extraction", () => {
  const b = make();
  quiet(b);
  step(b, 1);
  assert.equal(b.state, "playing");
  b.fighters[0].x = b.level.width - 140;
  step(b, 1);
  assert.equal(b.winner, 0);
});
test("campaign schema rejects corrupt checkpoints and progression states", () => {
  for (const raw of [
    null,
    {},
    { ...session.create(), chapter: 9 },
    { ...session.create(), rescued: 6 },
    { ...session.create(), checkpoint: { x: 1520, defeated: [], rescued: [] } },
    { ...session.create(), phase: "complete" },
    { ...session.create(), upgrades: ["rescue"] },
  ])
    assert.equal(session.restore(raw), null);
});
test("three chapters preserve rescues and upgrades through either ending", () => {
  for (const ending of ["people", "archive"]) {
    let run = session.create(4, "siege", "easy");
    for (let i = 0; i < 3; i++) {
      assert.ok(session.victory(run, 2));
      assert.equal(session.victory(run, 2), false);
      if (i < 2) {
        assert.ok(session.upgrade(run, ["rescue", "breaker"][i]));
        run = session.restore(JSON.parse(JSON.stringify(run)));
        assert.ok(run);
      }
    }
    assert.equal(run.rescued + run.result.rescued, 6);
    assert.ok(session.finish(run, ending));
    assert.equal(session.finish(run, ending), false);
    assert.equal(session.restore(run).ending, ending);
  }
});
test("all upper routes have reachable platform steps and rescue support", () => {
  for (const level of data.levels) {
    for (const [, y] of level.rescues)
      assert.ok(level.platforms.some((p) => p[2] === y));
    for (const [x, , y] of level.platforms)
      assert.ok(
        348 - y < 97 ||
          level.platforms.some(
            (p) => p[0] < x && p[0] + p[1] >= x - 120 && p[2] - y < 97,
          ),
      );
  }
});
