/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
// Optional browser QA: install Playwright separately, expose it through NODE_PATH.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const url = process.env.QA_URL || "http://127.0.0.1:8765/";
const frames = (p, count = 8) =>
  p.evaluate(
    (n) =>
      new Promise((resolve) => {
        function tick() {
          if (--n <= 0) resolve();
          else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      }),
    count,
  );
const snap = (p) => p.evaluate(() => IRON_VEIL.snapshot());
async function boot(p, locale = "en") {
  await p.goto(url + "?lang=" + locale);
  await p.waitForFunction(
    () => window.IRON_VEIL && document.querySelector("#game canvas"),
  );
}
async function training(p) {
  await p.locator("#mode").selectOption("training");
  await p.locator("#mode").blur();
  await p.locator("#start").click();
  await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
  await p.waitForFunction(
    () => document.querySelector("#combat-note").textContent === "",
  );
  await frames(p);
}
async function range(p, id, value) {
  await p.locator("#" + id).evaluate((el, value) => {
    el.value = value;
    el.dispatchEvent(new Event("input", { bubbles: true }));
  }, String(value));
}
(async () => {
  const b = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  const ctx = await b.newContext({ viewport: { width: 1440, height: 1100 } });
  const p = await ctx.newPage(),
    errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.addInitScript(() => {
    window.qaPads = [];
    Object.defineProperty(navigator, "getGamepads", {
      value: () => window.qaPads,
    });
  });
  await boot(p);
  await training(p);
  await p.keyboard.down("ArrowDown");
  await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].crouch);
  await p.keyboard.up("ArrowDown");
  await p.keyboard.press("ArrowUp");
  await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].y < 340);
  await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].y === 348);
  await p.locator("#controls-open").click();
  const bind = (a, source, slot = 0) =>
    p.locator(
      `[data-bind="${a}"][data-source="${source}"][data-slot="${slot}"]`,
    );
  await bind("shoot", "keyboard").click();
  await p.keyboard.press("KeyJ");
  assert.equal((await snap(p)).controls.config.keyboard.melee[0], "KeyK");
  await bind("shoot", "keyboard").click();
  await p.keyboard.press("KeyF");
  assert.match(await p.locator("#quick-controls").innerText(), /F/);
  await p.locator("#controls-done").click();
  await p.reload();
  await p.waitForFunction(() => window.IRON_VEIL);
  assert.equal((await snap(p)).controls.config.keyboard.shoot[0], "KeyF");
  await p.locator("#controls-open").click();
  await p.locator("#bindings-reset").click();
  await p.locator("#controls-done").click();
  await training(p);
  async function pad(id) {
    await p.evaluate((id) => {
      window.qaPads = [
        {
          id,
          index: 0,
          connected: true,
          mapping: "standard",
          buttons: Array.from({ length: 17 }, () => ({
            pressed: false,
            value: 0,
          })),
          axes: [0, 0, 0, 0],
        },
      ];
    }, id);
    await frames(p);
  }
  async function button(index, down) {
    await p.evaluate(
      ({ index, down }) => {
        qaPads[0].buttons[index] = { pressed: down, value: down ? 1 : 0 };
      },
      { index, down },
    );
    await frames(p);
  }
  for (const [id, family] of [
    ["Xbox Wireless Controller", "xbox"],
    ["Nintendo Switch Pro Controller", "nintendo"],
    ["Sony DualSense 054c", "playstation"],
  ]) {
    await pad(id);
    assert.equal((await snap(p)).controls.pad.id, id);
    if ((await snap(p)).state === "paused") await p.locator("#start").click();
    await frames(p);
    await p.evaluate(() => (qaPads[0].axes[1] = 1));
    await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].crouch);
    await p.evaluate(() => (qaPads[0].axes[1] = 0));
    await frames(p);
    await button(6, true);
    assert.equal((await snap(p)).fighters[0].guard, true);
    await button(6, false);
    await button(9, true);
    assert.equal((await snap(p)).state, "paused");
    await button(9, false);
    await button(8, true);
    assert.equal((await snap(p)).state, "playing");
    await button(8, false);
    assert.match(
      await p.locator("#pad-indicator").innerText(),
      new RegExp(family),
    );
  }
  await p.locator("#controls-open").click();
  await bind("shoot", "gamepad").click();
  await frames(p);
  await p.evaluate(() => (qaPads[0].axes[2] = 1));
  await frames(p);
  assert.equal((await snap(p)).controls.config.gamepad.shoot[0], "a2+");
  await p.evaluate(() => (qaPads[0].axes[2] = 0));
  await p.locator("#controls-done").click();
  await p.locator("#start").click();
  await frames(p);
  await p.evaluate(() => (qaPads = []));
  await frames(p);
  assert.equal((await snap(p)).state, "paused");
  await p.locator("#controls-open").click();
  await p.locator("#bindings-reset").click();
  await p.locator("#controls-done").click();
  console.log(
    "PASS keyboard rebinding, conflict swap, persistence, three simulated controller families, axis capture, disconnect pause",
  );

  await p.setViewportSize({ width: 390, height: 844 });
  await p.locator("#start").click();
  await frames(p, 15);
  const cdp = await ctx.newCDPSession(p);
  const stick = await p.locator("#touch-stick").boundingBox();
  const jump = await p.locator('[data-control="jump"]').boundingBox();
  const xBefore = (await snap(p)).fighters[0].x;
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchStart",
    touchPoints: [
      { id: 1, x: stick.x + stick.width * 0.82, y: stick.y + stick.height / 2 },
      { id: 2, x: jump.x + jump.width / 2, y: jump.y + jump.height / 2 },
    ],
  });
  await frames(p);
  assert.ok((await snap(p)).fighters[0].x > xBefore);
  assert.ok((await snap(p)).fighters[0].y < 348);
  await cdp.send("Input.dispatchTouchEvent", {
    type: "touchEnd",
    touchPoints: [],
  });
  await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].y === 348);
  const stopped = (await snap(p)).fighters[0].x;
  await frames(p);
  assert.equal((await snap(p)).fighters[0].x, stopped);
  await p.screenshot({ path: path.join(root, "docs/mobile-preview.png") });
  assert.equal(
    await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
    false,
  );
  await p.locator("#controls-open").click();
  await p.locator("#edit-touch").click();
  await p.locator("#touch-stick").scrollIntoViewIfNeeded();
  const box = await p.locator("#touch-stick").boundingBox();
  await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
  await p.mouse.down();
  await p.mouse.move(box.x + box.width / 2 + 25, box.y + box.height / 2, {
    steps: 5,
  });
  await p.mouse.up();
  assert.ok(Number(await p.locator("#layout-x").inputValue()) > 20);
  await range(p, "layout-size", 140);
  await p.locator("#layout-target").selectOption("shoot");
  await p.locator("#layout-action").selectOption("guard");
  await p.locator("#layout-save").click();
  const saved = (await snap(p)).controls.config.layouts;
  assert.equal(saved.portrait.stick.size, 140);
  assert.equal(saved.portrait.shoot.action, "guard");
  await p.locator("#layout-open").click();
  await range(p, "layout-size", 70);
  await p.locator("#layout-cancel").click();
  assert.deepEqual((await snap(p)).controls.config.layouts, saved);
  await p.locator("#layout-open").click();
  await p.locator("#layout-reset").click();
  await p.locator("#layout-save").click();
  assert.equal(
    (await snap(p)).controls.config.layouts.portrait.stick.size,
    116,
  );
  await p.locator("#start").click();
  await frames(p);
  await p.setViewportSize({ width: 844, height: 390 });
  await frames(p);
  assert.equal((await snap(p)).state, "paused");
  assert.equal((await snap(p)).controls.orientation, "landscape");
  await p.locator("#start").click();
  await frames(p);
  await p.screenshot({ path: path.join(root, "docs/mobile-landscape-en.png") });
  for (const size of [
    { width: 320, height: 568 },
    { width: 768, height: 1024 },
    { width: 1024, height: 768 },
  ]) {
    await p.setViewportSize(size);
    await frames(p);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
    );
    const bounds = await p.locator("#game canvas").boundingBox();
    assert.ok(bounds.width <= size.width + 1 && bounds.height <= size.height);
  }
  console.log(
    "PASS simultaneous joystick/jump, release, layout drag/resize/reassign/save/cancel/reset, rotation, five screen sizes",
  );
  await p.setViewportSize({ width: 1440, height: 1100 });
  for (const locale of ["en", "zh-CN", "zh-TW"]) {
    await boot(p, locale);
    await training(p);
    assert.equal((await snap(p)).locale, locale);
    if (locale !== "zh-TW")
      await p.screenshot({
        path: path.join(root, `docs/gameplay-${locale}.png`),
        fullPage: true,
      });
    await p.locator("#controls-open").click();
    if (locale === "en") {
      const leaks = await p.evaluate(() => {
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
          ),
          out = [];
        while (walker.nextNode()) {
          const n = walker.currentNode;
          if (
            !n.parentElement.closest("script,style,noscript,#language") &&
            /[\u3400-\u9fff]/.test(n.textContent)
          )
            out.push(n.textContent.trim());
        }
        return out.filter(Boolean);
      });
      assert.deepEqual(leaks, []);
      await p.screenshot({ path: path.join(root, "docs/controls-en.png") });
    }
  }
  await boot(p);
  await training(p);
  await p.screenshot({
    path: path.join(root, "docs/arena-preview.png"),
    fullPage: true,
  });
  for (const map of ["dunes", "rust", "ash"]) {
    await p.locator("#map").selectOption(map);
    await p.locator("#map").blur();
    await p.locator("#start").click();
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
    await p.waitForFunction(
      () => document.querySelector("#combat-note").textContent === "",
    );
    await frames(p);
    await p.screenshot({
      path: path.join(root, `docs/map-${map}.png`),
      fullPage: true,
    });
  }
  await p.locator(".frame-card").nth(3).click();
  await p.locator("#start").click();
  await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
  await p.keyboard.press("KeyI");
  await p.waitForFunction(() => IRON_VEIL.snapshot().fields[0]?.age >= 0.95);
  await p.screenshot({
    path: path.join(root, "docs/ultimate-preview.png"),
    fullPage: true,
  });
  await p.goto("file://" + path.join(root, "index.html") + "?lang=en");
  await p.waitForFunction(() => window.IRON_VEIL);
  await training(p);
  assert.deepEqual(errors, []);
  console.log(
    "PASS all locales, English text, refreshed EN/CN screenshots, maps, ultimate and offline play; no JS errors",
  );
  await b.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
