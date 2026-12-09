/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
const { test } = require("node:test"),
  assert = require("node:assert/strict"),
  I = require("../src/input.js");
const pad = () => ({
  connected: true,
  mapping: "standard",
  id: "Xbox",
  axes: [0, 0],
  buttons: Array.from({ length: 17 }, () => ({ pressed: false, value: 0 })),
});
test("WASD and arrows include jump and crouch; combat uses JKLUIO", () => {
  assert.deepEqual(I.keyboard.crouch, ["KeyS", "ArrowDown"]);
  assert.deepEqual(
    ["melee", "shoot", "guard", "dash", "ult", "pause"].map(
      (a) => I.keyboard[a][0],
    ),
    ["KeyJ", "KeyK", "KeyL", "KeyU", "KeyI", "KeyO"],
  );
});
test("rebinding swaps conflicting keyboard inputs without losing actions", () => {
  const keys = I.clone(I.keyboard);
  I.bind(keys, "shoot", 0, "KeyJ");
  assert.equal(keys.shoot[0], "KeyJ");
  assert.equal(keys.melee[0], "KeyK");
  I.bind(keys, "jump", 1, "");
  assert.equal(keys.jump[1], "");
  assert.equal(keys.jump[0], "KeyW");
});
test("saved controls reject malformed bindings and clamp layout bounds", () => {
  const c = I.settings({
    keyboard: { jump: ["malformed", null] },
    gamepad: { shoot: ["b999", ""] },
    deadzone: 8,
    layouts: { portrait: { stick: { x: -5, y: 500, size: 999 } } },
  });
  assert.deepEqual(c.keyboard.jump, I.keyboard.jump);
  assert.deepEqual(c.gamepad.shoot, I.gamepad.shoot);
  assert.equal(c.deadzone, 0.5);
  assert.deepEqual(c.layouts.portrait.stick, {
    x: 0,
    y: 100,
    size: 180,
    action: "stick",
  });
});
test("analog deadzone removes drift and rescales full travel", () => {
  const p = pad();
  p.axes[0] = 0.15;
  assert.equal(I.readPad(p, I.gamepad).right, 0);
  p.axes[0] = 0.6;
  assert.ok(Math.abs(I.readPad(p, I.gamepad).right - 0.5) < 1e-6);
  p.axes[0] = -1;
  assert.equal(I.readPad(p, I.gamepad).left, 1);
  assert.equal(I.readPad(p, I.gamepad).right, 0);
});
test("Xbox Nintendo and PlayStation standard buttons drive same actions", () => {
  for (const id of [
    "Xbox Wireless Controller",
    "Nintendo Switch Pro Controller",
    "Sony DualSense",
  ]) {
    const p = pad();
    p.id = id;
    p.buttons[2] = { pressed: true, value: 1 };
    p.buttons[7] = { pressed: false, value: 0.9 };
    const value = I.readPad(p, I.gamepad);
    assert.equal(value.melee, 1);
    assert.equal(value.shoot, 0.9);
  }
  assert.equal(I.family("DualSense"), "playstation");
  assert.equal(I.family("Switch Pro Controller"), "nintendo");
  assert.equal(I.padLabel("b0", "nintendo"), "B");
  assert.equal(I.padLabel("b0", "playstation"), "×");
});
test("custom gamepad button and axis capture supports nonstandard hardware", () => {
  const p = pad();
  p.axes = [0, 0, 0, 0.95];
  assert.equal(I.capturePad(p), "a3+");
  const binds = I.clone(I.gamepad);
  I.bind(binds, "shoot", 0, "a3+");
  assert.ok(I.readPad(p, binds).shoot > 0.9);
  p.axes[3] = 0;
  p.buttons[16] = { pressed: true, value: 1 };
  assert.equal(I.capturePad(p), "b16");
});
test("neutral gate rejects held controls and disconnect produces no actions", () => {
  const p = pad();
  assert.equal(I.neutral(p), true);
  p.buttons[9].pressed = true;
  assert.equal(I.neutral(p), false);
  assert.ok(Object.values(I.readPad(null, I.gamepad)).every((v) => v === 0));
});
test("touch placement stays inside portrait landscape and narrow surfaces", () => {
  for (const [w, h] of [
    [296, 244],
    [820, 142],
    [1280, 150],
  ]) {
    for (const item of Object.values(I.layout(w > h))) {
      const p = I.placement(item, w, h);
      assert.ok(p.x - p.size / 2 >= 0 && p.x + p.size / 2 <= w);
      assert.ok(p.y - p.size / 2 >= 0 && p.y + p.size / 2 <= h);
    }
  }
});
test("portrait and landscape layouts persist independently", () => {
  const settings = I.settings();
  settings.layouts.portrait.melee.x = 60;
  settings.layouts.landscape.melee.size = 68;
  const restored = I.settings(JSON.parse(JSON.stringify(settings)));
  assert.equal(restored.layouts.portrait.melee.x, 60);
  assert.equal(restored.layouts.landscape.melee.size, 68);
  assert.notEqual(restored.layouts.landscape.melee.x, 60);
});
