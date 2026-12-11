/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const data = root.MechCampaignData || require("./campaign-data.js");
  function create(player = 0, core = "balanced", difficulty = "normal") {
    return {
      version: 1,
      player,
      core,
      difficulty,
      chapter: 0,
      phase: "mission",
      upgrades: [],
      rescued: 0,
      checkpoint: null,
      result: null,
      ending: null,
    };
  }
  function validIds(ids, count) {
    return (
      Array.isArray(ids) &&
      new Set(ids).size === ids.length &&
      ids.every((id) => Number.isInteger(id) && id >= 0 && id < count)
    );
  }
  function checkpoint(raw, level) {
    if (
      !raw ||
      raw.x !== level.checkpoint ||
      !validIds(raw.defeated, level.enemies.length) ||
      !validIds(raw.rescued, level.rescues.length)
    )
      return null;
    // A relay only activates after its approach has been cleared.
    if (
      level.enemies.some(
        (e, i) => e[1] < level.checkpoint && !raw.defeated.includes(i),
      )
    )
      return null;
    return { x: raw.x, defeated: [...raw.defeated], rescued: [...raw.rescued] };
  }
  function restore(raw) {
    if (
      !raw ||
      raw.version !== 1 ||
      !Number.isInteger(raw.player) ||
      raw.player < 0 ||
      raw.player > 4 ||
      !["balanced", "skirmish", "siege"].includes(raw.core) ||
      !["easy", "normal", "hard"].includes(raw.difficulty) ||
      !Number.isInteger(raw.chapter) ||
      raw.chapter < 0 ||
      raw.chapter > 2 ||
      !["mission", "recovery", "decision", "complete"].includes(raw.phase) ||
      !Array.isArray(raw.upgrades) ||
      raw.upgrades.length !== raw.chapter ||
      new Set(raw.upgrades).size !== raw.upgrades.length ||
      raw.upgrades.some(
        (x) => !["rescue", "capacitor", "breaker"].includes(x),
      ) ||
      !Number.isInteger(raw.rescued) ||
      raw.rescued < 0 ||
      raw.rescued > raw.chapter * 2 ||
      (raw.phase === "recovery" && raw.chapter === 2) ||
      (["decision", "complete"].includes(raw.phase) && raw.chapter !== 2) ||
      (raw.phase === "complete" && !["people", "archive"].includes(raw.ending))
    )
      return null;
    const level = data.levels[raw.chapter],
      saved =
        raw.checkpoint === null ? null : checkpoint(raw.checkpoint, level);
    if (raw.checkpoint !== null && !saved) return null;
    const result = raw.result;
    if (
      raw.phase !== "mission" &&
      (!result ||
        !Number.isInteger(result.rescued) ||
        result.rescued < 0 ||
        result.rescued > 2)
    )
      return null;
    return {
      ...create(raw.player, raw.core, raw.difficulty),
      chapter: raw.chapter,
      phase: raw.phase,
      upgrades: [...raw.upgrades],
      rescued: raw.rescued,
      checkpoint: saved,
      result: raw.phase === "mission" ? null : { rescued: result.rescued },
      ending: raw.phase === "complete" ? raw.ending : null,
    };
  }
  function victory(run, rescued) {
    if (
      run.phase !== "mission" ||
      !Number.isInteger(rescued) ||
      rescued < 0 ||
      rescued > 2
    )
      return false;
    run.result = { rescued };
    run.phase = run.chapter === 2 ? "decision" : "recovery";
    return true;
  }
  function upgrade(run, id) {
    if (
      run.phase !== "recovery" ||
      !["rescue", "capacitor", "breaker"].includes(id) ||
      run.upgrades.includes(id)
    )
      return false;
    run.rescued += run.result.rescued;
    run.upgrades.push(id);
    run.chapter++;
    run.phase = "mission";
    run.checkpoint = run.result = null;
    return true;
  }
  function finish(run, ending) {
    if (run.phase !== "decision" || !["people", "archive"].includes(ending))
      return false;
    run.ending = ending;
    run.phase = "complete";
    return true;
  }
  root.MechCampaignSession = {
    create,
    restore,
    checkpoint,
    victory,
    upgrade,
    finish,
  };
  if (typeof module !== "undefined") module.exports = root.MechCampaignSession;
})(globalThis);
