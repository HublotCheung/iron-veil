/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const session = require("../src/campaign-session.js");
const url = process.env.QA_URL || "http://127.0.0.1:8765/";
const frames = (p, n = 8) =>
  p.evaluate(
    (n) =>
      new Promise((resolve) => {
        const tick = () => (--n <= 0 ? resolve() : requestAnimationFrame(tick));
        requestAnimationFrame(tick);
      }),
    n,
  );
const snap = (p) => p.evaluate(() => IRON_VEIL.snapshot());
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  const p = await browser.newPage({ viewport: { width: 1440, height: 1900 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  for (const locale of ["en", "zh-CN", "zh-TW"]) {
    await p.goto(url + "?lang=" + locale);
    await p.waitForFunction(() => window.IRON_VEIL);
    await p.locator("#start").click();
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
    await p.keyboard.down("KeyD");
    await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].x > 410);
    await p.keyboard.up("KeyD");
    if (locale !== "zh-TW")
      await p.screenshot({
        path: path.resolve(__dirname, `../docs/campaign-${locale}.png`),
      });
    await p.keyboard.press("KeyO");
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "paused");
    assert.equal((await snap(p)).state, "paused");
    await p.locator("#campaign-log").click();
    await p.locator("#campaign-dialog").waitFor({ state: "visible" });
    await p.keyboard.press("Escape");
    assert.equal(await p.locator("#campaign-dialog").isVisible(), false);
    await p.locator("#help").click();
    assert.equal((await snap(p)).state, "paused");
    if (locale === "en") {
      const leaks = await p.evaluate(() => {
        const walker = document.createTreeWalker(
            document.body,
            NodeFilter.SHOW_TEXT,
          ),
          out = [];
        while (walker.nextNode()) {
          const node = walker.currentNode;
          if (
            !node.parentElement.closest("script,style,noscript,#language") &&
            /[\u3400-\u9fff]/.test(node.textContent)
          )
            out.push(node.textContent.trim());
        }
        return out.filter(Boolean);
      });
      assert.deepEqual(leaks, []);
    }
    await p.keyboard.press("Escape");
  }
  await p.goto(url + "?lang=en");
  await p.waitForFunction(() => window.IRON_VEIL);
  for (const [width, height] of [
    [390, 844],
    [844, 390],
    [320, 568],
    [768, 1024],
  ]) {
    await p.setViewportSize({ width, height });
    await p.locator("#start").click();
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
    await frames(p);
    const bounds = await p.locator("#game canvas").boundingBox();
    assert.ok(bounds.width <= width + 1 && bounds.height <= height);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
    );
    const button = await p.locator('[data-control="guard"]').boundingBox();
    assert.ok(
      button &&
        button.x >= 0 &&
        button.y >= 0 &&
        button.x + button.width <= width + 1 &&
        button.y + button.height <= height + 1,
    );
    if (width === 390)
      await p.screenshot({
        path: path.resolve(__dirname, "../docs/campaign-mobile-en.png"),
      });
    await p.keyboard.press("KeyO");
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "paused");
  }
  console.log(
    "PASS campaign three locales, English manual, keyboard dialog dismissal, four focused mobile layouts",
  );
  // An explicitly seeded, schema-valid checkpoint fixture isolates failure/retry.
  const run = session.create(0, "balanced", "hard");
  run.checkpoint = { x: 1520, defeated: [0, 1, 2], rescued: [0] };
  assert.ok(session.restore(run));
  await p.evaluate(
    (run) => localStorage.setItem("iron-veil-campaign-v1", JSON.stringify(run)),
    run,
  );
  await p.setViewportSize({ width: 1440, height: 1100 });
  await p.reload();
  await p.waitForFunction(() => window.IRON_VEIL);
  await p.locator("#start").click();
  await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
  await p.keyboard.down("KeyD");
  await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].x > 2270);
  await p.keyboard.up("KeyD");
  await p.waitForFunction(() => IRON_VEIL.snapshot().state === "ended", null, {
    timeout: 120000,
  });
  assert.equal((await snap(p)).winner, 1);
  assert.match(await p.locator("#start").innerText(), /Retry from relay/);
  await p.locator("#start").click();
  await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
  const retry = await snap(p);
  assert.equal(retry.fighters[0].x, 1520);
  assert.equal(retry.fighters[0].hp, retry.fighters[0].hpMax);
  assert.equal(retry.campaign.rescues[0].done, true);
  assert.ok(retry.fighters.slice(1, 4).every((f) => f.hp === 0));
  assert.deepEqual(errors, []);
  console.log(
    "PASS actual defeat/retry from seeded valid checkpoint: armor restored, cleared approach and rescue preserved; zero JS errors",
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
