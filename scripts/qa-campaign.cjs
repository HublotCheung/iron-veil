/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
// Optional Playwright QA. NODE_PATH must expose an installed playwright.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const Pilot = require("./qa-campaign-pilot.cjs");
const url = process.env.QA_URL || "http://127.0.0.1:8765/";
const frames = (p, n = 4) =>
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
  const p = await browser.newPage({ viewport: { width: 1440, height: 1100 } });
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  await p.goto(url + "?lang=en");
  await p.waitForFunction(() => window.IRON_VEIL);
  await p.locator(".frame-card").nth(4).click();
  await p.locator("#module").selectOption("siege");
  await p.locator("#difficulty").selectOption("easy");
  const held = new Set();
  async function input(a = {}) {
    const keys = new Set(
      [
        a.move < 0 && "KeyA",
        a.move > 0 && "KeyD",
        a.jump && "KeyW",
        a.melee && "KeyJ",
        a.shoot && "KeyK",
        a.guard && "KeyL",
        a.ult && "KeyI",
      ].filter(Boolean),
    );
    for (const k of held)
      if (!keys.has(k)) {
        await p.keyboard.up(k);
        held.delete(k);
      }
    for (const k of keys)
      if (!held.has(k)) {
        await p.keyboard.down(k);
        held.add(k);
      }
  }
  let restored = false;
  for (let chapter = 0; chapter < 3; chapter++) {
    const pilot = new Pilot();
    await p.locator("#start").click();
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
    assert.equal((await snap(p)).campaign.chapter, chapter);
    for (let tick = 0; tick < 5000; tick++) {
      const s = await snap(p);
      if (s.state === "ended") break;
      assert.equal(s.state, "playing");
      if (tick % 200 === 0)
        console.log(
          JSON.stringify({
            chapter,
            tick,
            task: pilot.task,
            step: pilot.rescueStep,
            x: s.fighters[0].x,
            hp: s.fighters[0].hp,
          }),
        );
      if (chapter === 0 && s.campaign.checkpoint && !restored) {
        await input();
        await p.screenshot({
          path: path.resolve(__dirname, "../docs/campaign-relay-en.png"),
          fullPage: true,
        });
        const saved = s.campaign.saved.checkpoint;
        await p.reload();
        await p.waitForFunction(() => window.IRON_VEIL);
        const restoredState = await snap(p);
        assert.equal(restoredState.fighters[0].x, saved.x);
        assert.deepEqual(restoredState.campaign.saved.checkpoint, saved);
        await p.locator("#start").click();
        await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
        restored = true;
        console.log(
          "PASS checkpoint browser refresh preserves defeated enemies and rescued survivor",
        );
      } else {
        await input(pilot.next(s));
        await frames(p);
      }
    }
    await input();
    const result = await snap(p);
    assert.equal(result.winner, 0, JSON.stringify(result));
    assert.equal(result.campaign.rescues.filter((r) => r.done).length, 2);
    assert.equal(result.campaign.checkpoint, true);
    console.log(
      JSON.stringify({
        pass: "chapter",
        chapter,
        hp: result.fighters[0].hp,
        rescued: 2,
      }),
    );
    await p.locator("#start").click();
    await p
      .locator(
        `[data-campaign-choice="${chapter === 0 ? "rescue" : chapter === 1 ? "breaker" : "people"}"]`,
      )
      .click();
  }
  const end = await snap(p);
  assert.equal(end.campaign.saved.phase, "complete");
  assert.equal(
    end.campaign.saved.rescued + end.campaign.saved.result.rescued,
    6,
  );
  assert.equal(end.campaign.saved.ending, "people");
  await p.screenshot({
    path: path.resolve(__dirname, "../docs/campaign-ending-en.png"),
    fullPage: true,
  });
  await p.reload();
  await p.waitForFunction(() => window.IRON_VEIL);
  assert.equal((await snap(p)).campaign.saved.phase, "complete");
  assert.deepEqual(errors, []);
  console.log(
    "PASS campaign: keyboard clears three chapters, six rescues, two upgrades, saved ending; zero JS errors",
  );
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
