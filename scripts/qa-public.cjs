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
  assert.match(await page.locator("footer").innerText(), /V5\.0/);
  assert.equal(
    (await page.evaluate(() => IRON_VEIL.snapshot())).version,
    "5.0.0",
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
  assert.equal(assets.length, 15);
  assert.ok(assets.every((a) => a.status === 200));
  assert.deepEqual(errors, []);
  assert.deepEqual(failed, []);
  if (url.startsWith("file:")) assert.deepEqual(requests, []);
  else assert.equal(response.status(), 200);
  console.log(
    JSON.stringify({
      url,
      anonymous: true,
      version: "5.0",
      scripts: assets.length,
      start: "pass",
      crouch: "pass",
      ultimate: "pass",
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
