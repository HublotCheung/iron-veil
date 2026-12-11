/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const missions = [
    {
      id: "signal",
      map: "dunes",
      enemy: 1,
      title: "01 / 沙海回声",
      callsign: "信使 · 伊芙",
      text: "铁幕将在黎明封闭。护送车队的信标失联了。穿过赤獒的封锁，把第一座中继站重新点亮。",
      hint: "赤獒擅长地面炮击。跳过弹道，趁重击收招切入。",
    },
    {
      id: "memory",
      map: "rust",
      enemy: 2,
      title: "02 / 失落的名字",
      callsign: "档案员 · 诺尔",
      text: "信号来自旧城的救援频道。夜魇仍在执行一百年前的隔离命令。夺回记忆核心，我们才能找到平民的出口。",
      hint: "夜魇的引力井锁定施放位置。保留冲刺能量，及时离开核心。",
    },
    {
      id: "dawn",
      map: "ash",
      enemy: 3,
      title: "03 / 黎明之前",
      callsign: "信使 · 伊芙",
      text: "最后一道门就在眼前。炽天使把每个幸存者都标记为入侵者。击破守门协议，然后决定这座城的未来。",
      hint: "炽天使的光柱有预警。离开标记区，在失衡窗口释放终结技。",
    },
  ];
  const rewards = [
    {
      id: "rescue",
      title: "护送救援队",
      text: "修复 35% 最大生命；后续受到伤害 −10%。让更多人抵达城门。",
    },
    {
      id: "capacitor",
      title: "回收反应堆",
      text: "修复 20% 最大生命；后续能量恢复 +25%。留住旧城的能源。",
    },
    {
      id: "breaker",
      title: "拆解冲击阵列",
      text: "修复 20% 最大生命；后续冲击 +25%。为下一场战斗创造破绽。",
    },
  ];
  const create = (player = 0, module = "balanced", difficulty = "normal") => ({
    version: 1,
    player,
    module,
    difficulty,
    stage: 0,
    phase: "briefing",
    upgrades: [],
    health: null,
    cleared: 0,
    ending: null,
  });
  function restore(raw) {
    if (
      !raw ||
      raw.version !== 1 ||
      !Number.isInteger(raw.player) ||
      raw.player < 0 ||
      raw.player > 4 ||
      !["balanced", "skirmish", "siege"].includes(raw.module) ||
      !["easy", "normal", "hard"].includes(raw.difficulty) ||
      !Number.isInteger(raw.stage) ||
      raw.stage < 0 ||
      raw.stage > 2 ||
      !["briefing", "salvage", "decision", "complete"].includes(raw.phase) ||
      !Array.isArray(raw.upgrades) ||
      raw.upgrades.length > 2 ||
      new Set(raw.upgrades).size !== raw.upgrades.length ||
      raw.upgrades.some((x) => !rewards.some((r) => r.id === x)) ||
      !(
        raw.health === null ||
        (Number.isFinite(raw.health) && raw.health > 0 && raw.health <= 200)
      ) ||
      raw.upgrades.length !== raw.stage ||
      raw.cleared !== raw.stage + (raw.phase === "briefing" ? 0 : 1) ||
      (raw.phase === "salvage" && raw.stage > 1) ||
      (["decision", "complete"].includes(raw.phase) && raw.stage !== 2) ||
      (raw.phase === "complete" && !["people", "archive"].includes(raw.ending))
    )
      return null;
    return {
      ...create(raw.player, raw.module, raw.difficulty),
      stage: raw.stage,
      phase: raw.phase,
      upgrades: [...raw.upgrades],
      health: raw.health,
      cleared: raw.cleared,
      ending: raw.ending || null,
    };
  }
  function victory(run, hp) {
    if (run.phase !== "briefing") return false;
    run.health = Math.max(1, hp);
    run.cleared = run.stage + 1;
    run.phase = run.stage === missions.length - 1 ? "decision" : "salvage";
    return true;
  }
  function salvage(run, id, maxHp) {
    if (
      run.phase !== "salvage" ||
      run.upgrades.includes(id) ||
      !rewards.some((r) => r.id === id)
    )
      return false;
    run.upgrades.push(id);
    run.health = Math.min(
      maxHp,
      Math.round(run.health + maxHp * (id === "rescue" ? 0.35 : 0.2)),
    );
    run.stage++;
    run.phase = "briefing";
    return true;
  }
  function finish(run, ending) {
    if (run.phase !== "decision" || !["people", "archive"].includes(ending))
      return false;
    run.phase = "complete";
    run.ending = ending;
    return true;
  }
  root.MechOperation = {
    missions,
    rewards,
    create,
    restore,
    victory,
    salvage,
    finish,
  };
  if (typeof module !== "undefined") module.exports = root.MechOperation;
})(globalThis);
