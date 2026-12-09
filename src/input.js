/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const actions = [
    "left",
    "right",
    "jump",
    "crouch",
    "melee",
    "shoot",
    "guard",
    "dash",
    "ult",
    "pause",
    "start",
    "restart",
  ];
  const names = {
    left: "向左移动",
    right: "向右移动",
    jump: "跳跃",
    crouch: "下蹲",
    melee: "斩击",
    shoot: "射击",
    guard: "防御",
    dash: "冲刺",
    ult: "终结技",
    pause: "暂停游戏",
    start: "开始 / 继续",
    restart: "重开本局",
  };
  const keyboard = {
    left: ["KeyA", "ArrowLeft"],
    right: ["KeyD", "ArrowRight"],
    jump: ["KeyW", "ArrowUp"],
    crouch: ["KeyS", "ArrowDown"],
    melee: ["KeyJ", ""],
    shoot: ["KeyK", ""],
    guard: ["KeyL", ""],
    dash: ["KeyU", "ShiftLeft"],
    ult: ["KeyI", ""],
    pause: ["KeyO", "Escape"],
    start: ["Enter", ""],
    restart: ["KeyR", ""],
  };
  const gamepad = {
    left: ["a0-", "b14"],
    right: ["a0+", "b15"],
    jump: ["b0", "a1-"],
    crouch: ["a1+", "b13"],
    melee: ["b2", ""],
    shoot: ["b7", ""],
    guard: ["b6", ""],
    dash: ["b1", ""],
    ult: ["b3", ""],
    pause: ["b9", ""],
    start: ["b8", ""],
    restart: ["b10", ""],
  };
  const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
  const clone = (o) => JSON.parse(JSON.stringify(o));
  const keyValid = (k) =>
    k === "" ||
    /^(Key[A-Z]|Digit[0-9]|Arrow(Left|Right|Up|Down)|Space|Enter|Escape|Tab|Backspace|Shift(Left|Right)|Control(Left|Right)|Alt(Left|Right)|Numpad[0-9]|Bracket(Left|Right)|Semicolon|Quote|Comma|Period|Slash|Backslash|Minus|Equal)$/.test(
      k,
    );
  const padValid = (k) =>
    k === "" || /^b([0-9]|[12][0-9]|3[01])$/.test(k) || /^a[0-7][+-]$/.test(k);
  function bindings(saved, defaults, valid) {
    const result = clone(defaults);
    for (const action of actions)
      if (
        Array.isArray(saved?.[action]) &&
        saved[action].length === 2 &&
        saved[action].every((k) => typeof k === "string" && valid(k))
      )
        result[action] = [...saved[action]];
    return result;
  }
  function bind(map, action, slot, value) {
    if (!actions.includes(action) || ![0, 1].includes(slot)) return;
    // Each input belongs to one action: rebinding swaps occupied slots.
    const previous = map[action][slot];
    if (value)
      for (const a of actions)
        for (let s = 0; s < 2; s++)
          if ((a !== action || s !== slot) && map[a][s] === value)
            map[a][s] = previous;
    map[action][slot] = value;
  }
  function keyLabel(code) {
    return (
      code
        ?.replace(/^Key|^Digit/, "")
        .replace("ArrowLeft", "←")
        .replace("ArrowRight", "→")
        .replace("ArrowUp", "↑")
        .replace("ArrowDown", "↓")
        .replace("ShiftLeft", "L Shift")
        .replace("ShiftRight", "R Shift") || "—"
    );
  }
  function padValue(pad, token, deadzone = 0.2) {
    if (!pad || !token) return 0;
    if (token[0] === "b") {
      const b = pad.buttons?.[Number(token.slice(1))];
      return b?.pressed ? 1 : clamp(Number(b?.value) || 0, 0, 1);
    }
    const raw = Number(pad.axes?.[Number(token[1])]) || 0,
      v = raw * (token.endsWith("-") ? -1 : 1);
    return v <= deadzone ? 0 : clamp((v - deadzone) / (1 - deadzone), 0, 1);
  }
  function readPad(pad, map, deadzone = 0.2) {
    return Object.fromEntries(
      actions.map((a) => [
        a,
        Math.max(...map[a].map((v) => padValue(pad, v, deadzone))),
      ]),
    );
  }
  function neutral(pad, dz = 0.2) {
    return (
      !pad ||
      (!(pad.buttons || []).some((b) => b.pressed || b.value > 0.3) &&
        !(pad.axes || []).some((a) => Math.abs(a) > dz))
    );
  }
  function capturePad(pad) {
    if (!pad) return "";
    for (let i = 0; i < (pad.buttons?.length || 0); i++)
      if (pad.buttons[i].pressed || pad.buttons[i].value > 0.7) return "b" + i;
    for (let i = 0; i < (pad.axes?.length || 0); i++)
      if (Math.abs(pad.axes[i]) > 0.7)
        return "a" + i + (pad.axes[i] > 0 ? "+" : "-");
    return "";
  }
  function family(id = "") {
    return /nintendo|switch|joy-con|pro controller/i.test(id)
      ? "nintendo"
      : /playstation|dualshock|dualsense|sony|054c/i.test(id)
        ? "playstation"
        : "xbox";
  }
  function padLabel(token, style = "xbox") {
    const face = {
      xbox: [
        "A",
        "B",
        "X",
        "Y",
        "LB",
        "RB",
        "LT",
        "RT",
        "View",
        "Menu",
        "LS",
        "RS",
        "↑",
        "↓",
        "←",
        "→",
      ],
      playstation: [
        "×",
        "○",
        "□",
        "△",
        "L1",
        "R1",
        "L2",
        "R2",
        "Share",
        "Options",
        "L3",
        "R3",
        "↑",
        "↓",
        "←",
        "→",
      ],
      nintendo: [
        "B",
        "A",
        "Y",
        "X",
        "L",
        "R",
        "ZL",
        "ZR",
        "−",
        "+",
        "LS",
        "RS",
        "↑",
        "↓",
        "←",
        "→",
      ],
    };
    if (!token) return "—";
    if (token[0] === "b")
      return (face[style] || face.xbox)[Number(token.slice(1))] || token;
    return "Axis " + token[1] + " " + token.slice(2);
  }
  function layout(landscape = false) {
    const points = landscape
      ? [
          [62, 23],
          [62, 76],
          [74, 23],
          [87, 23],
          [74, 76],
          [87, 76],
          [97, 50],
        ]
      : [
          [51, 22],
          [51, 68],
          [70, 22],
          [89, 22],
          [70, 53],
          [89, 68],
          [70, 84],
        ];
    const items = {
      stick: {
        x: landscape ? 12 : 20,
        y: 55,
        size: landscape ? 104 : 116,
        action: "stick",
      },
    };
    ["jump", "crouch", "melee", "shoot", "guard", "dash", "ult"].forEach(
      (a, i) =>
        (items[a] = {
          x: points[i][0],
          y: points[i][1],
          size: landscape ? 48 : 52,
          action: a,
        }),
    );
    return items;
  }
  function cleanLayout(saved, fallback) {
    const out = clone(fallback);
    for (const id of Object.keys(out)) {
      const v = saved?.[id];
      if (!v) continue;
      for (const key of ["x", "y", "size"])
        if (Number.isFinite(v[key]))
          out[id][key] = clamp(
            v[key],
            key === "size" ? (id === "stick" ? 80 : 44) : 0,
            key === "size" ? (id === "stick" ? 180 : 100) : 100,
          );
      if (id !== "stick" && actions.includes(v.action))
        out[id].action = v.action;
    }
    return out;
  }
  function settings(saved = {}) {
    return {
      keyboard: bindings(saved.keyboard, keyboard, keyValid),
      gamepad: bindings(saved.gamepad, gamepad, padValid),
      deadzone: clamp(Number(saved.deadzone) || 0.2, 0.1, 0.5),
      padStyle: ["auto", "xbox", "playstation", "nintendo"].includes(
        saved.padStyle,
      )
        ? saved.padStyle
        : "auto",
      touch: ["auto", "on", "off"].includes(saved.touch) ? saved.touch : "auto",
      opacity: clamp(Number(saved.opacity) || 0.8, 0.35, 1),
      layouts: {
        portrait: cleanLayout(saved.layouts?.portrait, layout()),
        landscape: cleanLayout(saved.layouts?.landscape, layout(true)),
      },
    };
  }
  function placement(item, width, height) {
    const size = Math.min(item.size, width, height),
      half = size / 2;
    return {
      size,
      x: clamp((item.x / 100) * width, half, width - half),
      y: clamp((item.y / 100) * height, half, height - half),
    };
  }
  root.MechInput = {
    actions,
    names,
    keyboard,
    gamepad,
    clone,
    clamp,
    bind,
    keyLabel,
    keyValid,
    padValid,
    readPad,
    neutral,
    capturePad,
    family,
    padLabel,
    settings,
    layout,
    placement,
  };
  if (typeof module !== "undefined") module.exports = root.MechInput;
})(globalThis);
