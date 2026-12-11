/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  // Seconds, logical pixels and EN. Shared by simulation, animation and manual.
  const profiles = {
    kestrel: {
      windup: 0.12,
      active: 0.09,
      recovery: 0.22,
      impact: 22,
      shotImpact: 9,
      shotSpeed: 600,
      shotInterval: 0.42,
      dashSpeed: 610,
      style: "blade",
    },
    hound: {
      windup: 0.24,
      active: 0.12,
      recovery: 0.36,
      impact: 36,
      shotImpact: 23,
      shotSpeed: 440,
      shotInterval: 0.65,
      dashSpeed: 440,
      style: "shell",
    },
    wraith: {
      windup: 0.18,
      active: 0.12,
      recovery: 0.25,
      impact: 25,
      shotImpact: 14,
      shotSpeed: 390,
      shotInterval: 0.48,
      dashSpeed: 570,
      style: "orb",
    },
    seraph: {
      windup: 0.2,
      active: 0.08,
      recovery: 0.28,
      impact: 20,
      shotImpact: 19,
      shotSpeed: 820,
      shotInterval: 0.64,
      dashSpeed: 540,
      style: "lance",
    },
    boreal: {
      windup: 0.22,
      active: 0.12,
      recovery: 0.3,
      impact: 34,
      shotImpact: 16,
      shotSpeed: 480,
      shotInterval: 0.52,
      dashSpeed: 470,
      style: "frost",
    },
  };
  const modules = {
    balanced: {
      name: "标准核心",
      info: "无属性修正。稳定、均衡的出击配置。",
      hp: 1,
      speed: 1,
      regen: 1,
      impact: 1,
    },
    skirmish: {
      name: "游击核心",
      info: "机动 +12%，能量恢复 +20%；最大生命 −12%。",
      hp: 0.88,
      speed: 1.12,
      regen: 1.2,
      impact: 1,
    },
    siege: {
      name: "攻坚核心",
      info: "最大生命 +15%，冲击 +20%；机动 −12%，能量恢复 −15%。",
      hp: 1.15,
      speed: 0.88,
      regen: 0.85,
      impact: 1.2,
    },
  };
  function equip(mech, key = "balanced", upgrades = []) {
    const mod = modules[key] || modules.balanced;
    return {
      ...mech,
      hp: Math.round(mech.hp * mod.hp),
      speed: mech.speed * mod.speed,
      regen: mod.regen * (upgrades.includes("capacitor") ? 1.25 : 1),
      impactScale: mod.impact * (upgrades.includes("breaker") ? 1.25 : 1),
      armorScale: upgrades.includes("rescue") ? 0.9 : 1,
    };
  }
  root.MechCombat = {
    profiles,
    modules,
    equip,
    buffer: 0.14,
    parryWindow: 0.12,
    staggerLimit: 100,
    staggerDuration: 0.8,
  };
  if (typeof module !== "undefined") module.exports = root.MechCombat;
})(globalThis);
