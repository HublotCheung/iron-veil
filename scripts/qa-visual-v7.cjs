/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
// Screenshot review and UI contract checks; gameplay remains covered by existing QA.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const url = process.env.QA_URL || "http://127.0.0.1:8765/";
const out = process.env.QA_OUTPUT || path.resolve(__dirname, "../docs");
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  const p = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  const errors = [],
    failed = [];
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("requestfailed", (r) => failed.push(r.url()));
  for (const locale of ["en", "zh-CN", "zh-TW"]) {
    await p.goto(url + "?lang=" + locale);
    await p.waitForFunction(
      () => window.IRON_VEIL && document.querySelector("#game canvas"),
    );
    assert.equal(await p.locator("html").getAttribute("lang"), locale);
    assert.equal(await p.locator("#pilot1").isVisible(), false);
    assert.equal(await p.locator("#campaign-launch").isEnabled(), true);
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
    );
    if (locale !== "zh-TW") {
      await p.screenshot({
        path: path.join(out, `v7-ready-${locale}.png`),
        fullPage: true,
      });
      await p
        .locator("#hangar")
        .screenshot({ path: path.join(out, `v7-hangar-${locale}.png`) });
    }
    await p.locator("#start").click();
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
    await p.waitForFunction(
      () => document.querySelector("#combat-note").textContent === "",
    );
    await p.keyboard.down("KeyD");
    await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[0].x > 380);
    await p.keyboard.up("KeyD");
    if (locale !== "zh-TW")
      await p
        .locator("#machine")
        .screenshot({ path: path.join(out, `v7-playing-${locale}.png`) });
    await p.keyboard.press("KeyO");
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "paused");
    await p.locator("#controls-open").click();
    assert.equal(await p.locator("[data-bind]").count(), 48);
    await p.keyboard.press("Escape");
    await p.locator("#mode").selectOption("training");
    assert.equal(await p.locator("#pilot1").isVisible(), true);
    for (const theme of ["dunes", "rust", "ash"]) {
      await p.locator("#map").selectOption(theme);
      if (locale === "en")
        await p
          .locator("#game canvas")
          .screenshot({ path: path.join(out, `v7-sector-${theme}-en.png`) });
    }
    if (locale === "en") {
      const leaks = await p.evaluate(() => {
        const out = [],
          w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        while (w.nextNode())
          if (
            !w.currentNode.parentElement.closest(
              "script,style,noscript,#language",
            ) &&
            /[\u3400-\u9fff]/.test(w.currentNode.textContent)
          )
            out.push(w.currentNode.textContent.trim());
        return out.filter(Boolean);
      });
      assert.deepEqual(leaks, []);
    }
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
    assert.equal(
      await p.evaluate(() => document.documentElement.scrollWidth > innerWidth),
      false,
    );
    await p.locator("#start").click();
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
    await p.waitForFunction(
      () => document.querySelector("#combat-note").textContent === "",
    );
    await p.waitForFunction(
      () => document.querySelector("#round-label").textContent === "ENGAGE",
    );
    const canvas = await p.locator("#game canvas").boundingBox();
    assert.ok(canvas.width <= width + 1 && canvas.height <= height);
    const button = await p.locator('[data-control="guard"]').boundingBox();
    assert.ok(
      button &&
        button.x >= 0 &&
        button.y >= 0 &&
        button.x + button.width <= width + 1 &&
        button.y + button.height <= height + 1,
    );
    if (width === 390 || width === 844)
      await p.screenshot({ path: path.join(out, `v7-mobile-${width}-en.png`) });
    await p.keyboard.press("KeyO");
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "paused");
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(failed, []);
  console.log(
    JSON.stringify({
      locales: 3,
      mobileLayouts: 4,
      themePreviews: 3,
      bindings: 48,
      errors,
      failed,
      screenshots: out,
    }),
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
