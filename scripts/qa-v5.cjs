/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
// Optional Playwright QA. Inputs use real buttons/keyboard; only restore tests seed storage.
const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const path = require("node:path");
const url = process.env.QA_URL || "http://127.0.0.1:8765/";
const root = path.resolve(__dirname, "..");
const frames = (p, n = 6) =>
  p.evaluate(
    (n) =>
      new Promise((resolve) => {
        function next() {
          if (--n <= 0) resolve();
          else requestAnimationFrame(next);
        }
        requestAnimationFrame(next);
      }),
    n,
  );
const snap = (p) => p.evaluate(() => IRON_VEIL.snapshot());
async function boot(p, lang = "en") {
  await p.goto(url + "?lang=" + lang);
  await p.waitForFunction(
    () => window.IRON_VEIL && document.querySelector("#game canvas"),
  );
}
(async () => {
  const browser = await chromium.launch({
    executablePath:
      process.env.CHROME_PATH ||
      "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    headless: true,
  });
  const ctx = await browser.newContext({
    viewport: { width: 1512, height: 1150 },
  });
  const p = await ctx.newPage(),
    errors = [],
    report = {};
  p.on("pageerror", (e) => errors.push(e.message));
  await boot(p);
  assert.equal((await snap(p)).version, "5.0.0");
  await p.locator("#module").selectOption("siege");
  assert.equal((await snap(p)).fighters[0].hpMax, 115);
  await p.locator("#module").selectOption("skirmish");
  assert.equal((await snap(p)).fighters[0].hpMax, 88);
  await p.locator("#module").selectOption("balanced");
  report.modules = "pass";
  await p.locator("#mode").selectOption("training");
  await p.locator("#training-target").selectOption("attack");
  await p.locator("#start").click();
  await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
  await p.waitForFunction(() => IRON_VEIL.snapshot().fighters[1].x < 680);
  await p.keyboard.press("o");
  assert.equal((await snap(p)).state, "paused");
  report.sparringAndPause = "pass";
  // Start a full expedition through the visible interface.
  await p.locator("#mode").selectOption("duel");
  await p.locator(".frame-card").nth(4).click();
  await p.locator("#module").selectOption("siege");
  await p.locator("#difficulty").selectOption("easy");
  await p.locator("#operation-launch").click();
  assert.equal((await snap(p)).operation.player, 4);
  assert.equal(await p.locator("#map").isDisabled(), true);
  await p.screenshot({
    path: path.join(root, "docs/operation-en.png"),
    fullPage: true,
  });
  const held = new Set();
  async function keys(next) {
    for (const key of [...held])
      if (!next.includes(key)) {
        await p.keyboard.up(key);
        held.delete(key);
      }
    for (const key of next)
      if (!held.has(key)) {
        await p.keyboard.down(key);
        held.add(key);
      }
  }
  for (let stage = 0; stage < 3; stage++) {
    await p.locator("#start").click();
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
    let lastDash = -100,
      lastUlt = -100;
    let count = 0;
    while (count++ < 1800) {
      const s = await snap(p);
      if (s.state === "ended") break;
      const [a, b] = s.fighters,
        d = Math.abs(a.x - b.x),
        next = [];
      const beam = s.fields.find((f) => f.kind === "seraph" && f.age < 1);
      const well = s.fields.find((f) => f.kind === "wraith" && f.age < 3);
      const hazard =
        beam && Math.abs(a.x - beam.x) < 100
          ? beam
          : well && Math.abs(a.x - well.x) < 145
            ? well
            : null;
      if (hazard) {
        next.push(a.x < hazard.x ? "a" : "d");
        if (count - lastDash > 12 && a.energy > 24) {
          next.push("u");
          lastDash = count;
        }
      } else {
        if (d > 87) next.push(a.x < b.x ? "d" : "a");
        if (d < 118) next.push("j");
        else next.push("k");
        if (b.attackPhase === "windup" && d < 125) {
          next.splice(0, next.length, "l");
        }
        if (d > 230 && a.energy > 45 && count - lastDash > 18) {
          next.push("u");
          lastDash = count;
        }
        if (a.charge >= 100 && d < 205 && count - lastUlt > 15) {
          next.push("i");
          lastUlt = count;
        }
      }
      await keys(next);
      await frames(p, 4);
      if (count === 35 && stage === 0)
        await p
          .locator("#machine")
          .screenshot({ path: path.join(root, "docs/combat-v5-en.png") });
    }
    await keys([]);
    const result = await snap(p);
    console.log(
      JSON.stringify({
        stage,
        state: result.state,
        winner: result.winner,
        hp: result.fighters.map((f) => f.hp),
        combat: result.combat,
      }),
    );
    assert.equal(result.state, "ended", "Expedition fight did not finish");
    assert.equal(
      result.winner,
      0,
      "QA pilot lost; inspect balance/retry instead of seeding victory",
    );
    assert.equal(result.operation.phase, stage === 2 ? "decision" : "salvage");
    await p.locator("#start").click();
    assert.equal(await p.locator("#operation-dialog").isVisible(), true);
    if (stage < 2) {
      await p.screenshot({
        path: path.join(root, `docs/recovery-${stage + 1}-en.png`),
        fullPage: true,
      });
      await p
        .locator(`[data-choice="${stage === 0 ? "rescue" : "breaker"}"]`)
        .click();
      assert.equal((await snap(p)).operation.stage, stage + 1);
      const before = (await snap(p)).operation;
      await p.reload();
      await p.waitForFunction(() => window.IRON_VEIL);
      await p.locator("#operation-launch").click();
      assert.deepEqual((await snap(p)).operation, before);
    } else {
      await p.locator('[data-choice="people"]').click();
      assert.equal((await snap(p)).operation.ending, "people");
      await p.screenshot({
        path: path.join(root, "docs/ending-en.png"),
        fullPage: true,
      });
      await p.locator("#operation-dialog .close").click();
    }
  }
  report.operation =
    "3 chapters won through keyboard input; rewards, reload-resume, ending verified";
  // Translation and layout checks for the actual new content.
  for (const lang of ["en", "zh-CN", "zh-TW"]) {
    await boot(p, lang);
    await p.locator("#journal-open").click();
    assert.ok(await p.locator("#operation-copy").innerText());
    const text = await p.locator("#operation-dialog").innerText();
    if (lang === "en") assert.doesNotMatch(text, /[\u3400-\u9fff]/);
    await p.locator("#operation-dialog .close").click();
  }
  for (const size of [
    { width: 390, height: 844 },
    { width: 844, height: 390 },
    { width: 768, height: 1024 },
    { width: 320, height: 640 },
  ]) {
    await p.setViewportSize(size);
    await boot(p);
    assert.ok(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      `Overflow ${JSON.stringify(size)}`,
    );
    await p.locator("#operation-launch").click();
    await p.locator("#start").click();
    await p.waitForFunction(() => IRON_VEIL.snapshot().state === "playing");
    await p.keyboard.press("o");
    assert.equal((await snap(p)).state, "paused");
    if (size.width === 390)
      await p.screenshot({
        path: path.join(root, "docs/operation-mobile-en.png"),
      });
    await p.locator("#exit-focus").click();
  }
  report.languages = ["en", "zh-CN", "zh-TW"];
  report.viewports = ["390×844", "844×390", "768×1024", "320×640"];
  report.errors = errors;
  assert.deepEqual(errors, []);
  console.log(JSON.stringify(report, null, 2));
  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
