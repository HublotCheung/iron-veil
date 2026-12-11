/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
// Optional Playwright smoke check; use a file:// URL to verify an extracted ZIP.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  const page = await browser.newPage();
  await page.addInitScript(() => {
    const NativeAudioContext = window.AudioContext;
    window.qaAudioNotes = 0;
    window.AudioContext = class extends NativeAudioContext {
      createOscillator() {
        window.qaAudioNotes++;
        return super.createOscillator();
      }
    };
  });
  const errors = [],
    failed = [],
    requests = [],
    assets = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("requestfailed", (r) => failed.push(r.url()));
  page.on("request", (r) => {
    if (/^https?:/.test(r.url())) requests.push(r.url());
  });
  page.on("response", (r) => {
    if (r.url().includes("/src/") || r.url().includes("/vendor/"))
      assets.push({ url: r.url(), status: r.status() });
  });
  const url =
    process.argv[2] || "https://hublotcheung.github.io/iron-veil/?lang=en";
  const response = await page.goto(url, { waitUntil: "load", timeout: 60000 });
  await page.waitForFunction(
    () => window.IRON_VEIL && document.querySelector("#game canvas"),
  );
  assert.match(await page.locator("footer").innerText(), /V6\.0/);
  assert.equal(
    (await page.evaluate(() => IRON_VEIL.snapshot())).version,
    "6.0.0",
  );
  assert.equal(
    (await page.evaluate(() => IRON_VEIL.snapshot())).mode,
    "campaign",
  );
  await page.locator("#start").click();
  await page.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
  await page.keyboard.down("KeyD");
  await page.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].x > 180);
  await page.keyboard.up("KeyD");
  await page.locator("#sound").click();
  const beforeMusic = await page.evaluate(() => window.qaAudioNotes);
  await page.waitForFunction(
    (before) => window.qaAudioNotes > before,
    beforeMusic,
  );
  assert.equal(
    (await page.evaluate(() => IRON_VEIL.snapshot())).preferences.sound,
    true,
  );
  await page.locator("#mode").selectOption("training");
  await page.locator("#start").click();
  await page.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
  await page.keyboard.down("KeyS");
  await page.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].crouch);
  await page.keyboard.up("KeyS");
  await page.keyboard.press("KeyI");
  await page.waitForFunction(
    () => IRON_VEIL.snapshot().fighters[0].charge < 100,
  );
  await page.locator("#controls-open").click();
  assert.equal(await page.locator("[data-bind]").count(), 48);
  assert.equal(assets.length, 23);
  assert.ok(assets.every((a) => a.status === 200));
  assert.deepEqual(errors, []);
  assert.deepEqual(failed, []);
  if (url.startsWith("file:")) assert.deepEqual(requests, []);
  else assert.equal(response.status(), 200);
  console.log(
    JSON.stringify({
      url,
      anonymous: true,
      version: "6.0",
      scripts: assets.length,
      start: "pass",
      crouch: "pass",
      ultimate: "pass",
      musicScheduling: "pass",
      bindings: 48,
      offline: url.startsWith("file:"),
      errors,
      failed,
    }),
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
