/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function () {
  "use strict";
  const t = MechI18n.t;
  const $ = (id) => document.getElementById(id),
    sound = new MechSynth(),
    keys = new Set(),
    taps = new Set(),
    touches = new Map();
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let preferences = {
    quality: reduceMotion ? "low" : "high",
    volume: 60,
    shake: !reduceMotion,
    sound: false,
    map: "dunes",
  };
  try {
    const saved = JSON.parse(localStorage.getItem("iron-veil-v2") || "{}");
    if (["high", "low"].includes(saved.quality))
      preferences.quality = saved.quality;
    if (Number.isFinite(saved.volume))
      preferences.volume = Math.max(0, Math.min(100, saved.volume));
    if (typeof saved.shake === "boolean")
      preferences.shake = saved.shake && !reduceMotion;
    if (typeof saved.sound === "boolean") preferences.sound = saved.sound;
    if (["dunes", "rust", "ash"].includes(saved.map))
      preferences.map = saved.map;
  } catch {
    /* Private/file browsing may deny storage; gameplay still works. */
  }
  let selected = 0,
    battle,
    scene,
    accumulator = 0,
    visualTime = 0,
    countdown = 0,
    noteTime = 0,
    particles = [],
    round = 1,
    wins = 0,
    losses = 0;
  let hudClock = 0;
  const controlCodes = [
    "KeyA",
    "KeyD",
    "KeyW",
    "KeyJ",
    "KeyK",
    "KeyL",
    "KeyQ",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "Space",
    "ShiftLeft",
    "ShiftRight",
  ];
  function save() {
    try {
      localStorage.setItem("iron-veil-v2", JSON.stringify(preferences));
    } catch {}
  }
  function applyPreferences() {
    $("quality").value = preferences.quality;
    $("volume").value = preferences.volume;
    $("shake").checked = preferences.shake;
    sound.volume = preferences.volume / 100;
    sound.enabled = preferences.sound;
    $("sound").textContent = t("音效") + " " + (sound.enabled ? "ON" : "OFF");
    $("sound").setAttribute("aria-pressed", String(sound.enabled));
    $("sound").setAttribute(
      "aria-label",
      t(sound.enabled ? "关闭音效" : "开启音效"),
    );
  }
  function input() {
    const has = (...codes) =>
      codes.some(
        (c) => keys.has(c) || taps.has(c) || [...touches.values()].includes(c),
      );
    return {
      move:
        Number(has("KeyD", "ArrowRight")) - Number(has("KeyA", "ArrowLeft")),
      jump: has("KeyW", "ArrowUp", "Space"),
      melee: has("KeyJ"),
      shoot: has("KeyK"),
      guard: has("KeyL"),
      dash: has("ShiftLeft", "ShiftRight"),
      ult: has("KeyQ"),
    };
  }
  function clearInput() {
    keys.clear();
    taps.clear();
    touches.clear();
    document
      .querySelectorAll(".pressed")
      .forEach((b) => b.classList.remove("pressed"));
  }
  function panel(kicker, title, copy, action, hint) {
    $("overlay-kicker").textContent = t(kicker);
    $("overlay-title").textContent = t(title);
    $("overlay-copy").textContent = copy;
    $("start").innerHTML = t(action) + " <span>↗</span>";
    $("overlay-hint").textContent = t(hint);
    $("overlay").hidden = false;
  }
  function reset() {
    battle = new MechModel.Battle(
      $("difficulty").value,
      Math.floor(Math.random() * 1e6),
      selected,
      Number($("enemy").value),
      $("mode").value,
    );
    particles = [];
    accumulator = 0;
    countdown = 0;
    noteTime = 0;
    clearInput();
    $("combat-note").textContent = "";
    $("status").textContent = t("系统就绪");
    $("pause").textContent = "Ⅱ";
    $("pause").setAttribute("aria-label", t("暂停游戏"));
    $("mode-label").textContent = t(
      battle.mode === "training" ? " / TRAINING" : " / SOLO VS CPU",
    );
    $("difficulty").disabled = battle.mode === "training";
    $("battle-tip").innerHTML =
      battle.mode === "training"
        ? t("训练场：敌人静止，终结技快速充能。")
        : t("终结技能量充满后，按") + " <kbd>Q</kbd> " + t("释放。");
    panel(
      battle.mode === "training"
        ? "TRAINING SIMULATION"
        : "ALL SYSTEMS NOMINAL",
      "准备出击",
      battle.fighters[0].mech.name +
        t("已整备。") +
        t(
          battle.mode === "training"
            ? "自由试验你的终结协议。"
            : "唤醒引擎，踏入荒原。",
        ),
      "启动" + (battle.mode === "training" ? "训练" : "对战"),
      battle.mode === "training"
        ? "ENTER 开始 · 无时限 / 快速充能"
        : "ENTER 开始 · 每局 90 秒",
    );
    hud();
  }
  function start() {
    sound.unlock();
    if (battle.state === "paused") {
      battle.state = countdown > 0 ? "countdown" : "playing";
      $("overlay").hidden = true;
      $("status").textContent = t(
        battle.mode === "training" ? "训练进行中" : "战斗进行中",
      );
      $("pause").textContent = "Ⅱ";
      $("pause").setAttribute("aria-label", t("暂停游戏"));
      return;
    }
    if (battle.state === "ended") {
      round++;
      reset();
    }
    if (battle.state === "ready") {
      battle.state = "countdown";
      countdown = 1.8;
      $("overlay").hidden = true;
      $("status").textContent = t("引擎启动中");
      sound.play("start");
    }
  }
  function pause() {
    if (battle.state === "paused") {
      start();
      return;
    }
    if (!["playing", "countdown"].includes(battle.state)) return;
    battle.state = "paused";
    clearInput();
    $("combat-note").textContent = "";
    panel(
      "COMBAT SUSPENDED",
      "战斗暂停",
      t("下一次出击，更精准。"),
      "继续战斗",
      "P / ESC / ENTER 继续",
    );
    $("status").textContent = t("战斗暂停");
    $("pause").textContent = "▶";
    $("pause").setAttribute("aria-label", t("继续游戏"));
  }
  function hud() {
    battle.fighters.forEach((f, i) => {
      $("pilot" + i).style.setProperty("--mech", f.mech.color);
      $("name" + i).innerHTML =
        f.mech.name + " <small>" + f.mech.en + "</small>";
      $("hp" + i).innerHTML =
        Math.ceil(f.hp) + " <small>/ " + f.mech.hp + "</small>";
      const health = $("health" + i);
      health.style.width = (f.hp / f.mech.hp) * 100 + "%";
      health.parentElement.setAttribute("aria-valuenow", String(f.hp));
      health.parentElement.setAttribute("aria-valuemax", String(f.mech.hp));
      $("energy" + i).style.width = f.energy + "%";
      $("en" + i).textContent = Math.round(f.energy);
      $("charge" + i).style.width = f.charge + "%";
      $("ult" + i).textContent =
        (i === 0 ? "Q" : "ULT") +
        " · " +
        (f.charge >= 100 ? t("READY") : Math.floor(f.charge) + "%");
      $("charge" + i).parentElement.parentElement.classList.toggle(
        "ready",
        f.charge >= 100,
      );
    });
    $("timer").textContent =
      battle.mode === "training"
        ? "∞"
        : String(Math.ceil(battle.time)).padStart(2, "0");
    $("round").textContent = String(round).padStart(2, "0");
    $("round-label").textContent = t(
      {
        ready: "STANDBY",
        countdown: "IGNITION",
        playing: "ENGAGE",
        paused: "PAUSED",
        ended: "COMPLETE",
      }[battle.state],
    );
  }
  function burst(e) {
    const col =
      battle.fighters[e.source === undefined ? e.id : e.source]?.mech.color ||
      "#f8dfa9";
    const big = ["ultimate", "explosion", "beam", "frost", "arc"].includes(
      e.type,
    );
    const count =
      (big ? 90 : e.type === "hit" ? 28 : 12) *
      (preferences.quality === "low" ? 0.35 : 1);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2,
        speed = (big ? 210 : 110) * (Math.random() + 0.2);
      particles.push({
        x: e.x,
        y: e.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (big ? 80 : 40),
        life: 0.25 + Math.random() * (big ? 0.85 : 0.45),
        size: 1 + Math.floor(Math.random() * 2),
        color: Math.random() > 0.35 ? col : "#fff0ce",
      });
    }
    if (e.damage)
      particles.push({
        x: e.x + 10,
        y: e.y - 18,
        vx: (Math.random() - 0.5) * 20,
        vy: -35,
        life: 0.85,
        text: String(Math.round(e.damage)),
        color: e.type === "block" ? "#a0c8c1" : "#f8dfb0",
      });
    const max = preferences.quality === "low" ? 180 : 850;
    if (particles.length > max) particles.splice(0, particles.length - max);
  }
  function events() {
    for (const e of battle.events) {
      if (e.type !== "hit" || Math.random() > 0.35) sound.play(e.type);
      if (e.x !== undefined) burst(e);
      if (
        ["hit", "explosion", "beam", "frost"].includes(e.type) &&
        preferences.shake &&
        !reduceMotion
      )
        scene?.cameras.main.shake(
          e.type === "hit" ? 55 : 120,
          e.type === "hit" ? 0.0018 : 0.004,
        );
      if (e.type === "break") {
        $("combat-note").textContent = t("护盾过载");
        noteTime = 0.8;
      }
      if (e.type === "ultimate") {
        $("combat-note").textContent = e.name;
        noteTime = 1.3;
      }
      if (e.type === "end") {
        const win = battle.winner === 0,
          draw = battle.winner === "draw";
        if (win) wins++;
        else if (!draw) losses++;
        panel(
          draw
            ? "DRAW / REMATCH?"
            : win
              ? "MISSION COMPLETE"
              : "SYSTEM OFFLINE",
          draw ? "势均力敌" : win ? "战斗胜利" : "机甲损毁",
          `${battle.fighters[0].mech.name} · ${t("造成")} ${Math.round(battle.damage[0])} ${t("伤害 / 命中")} ${battle.hits[0]} ${t("次")}`,
          "再战一局",
          `${t("本次战绩")} ${wins} ${t("胜")} / ${losses} ${t("负 · ENTER 再战")}`,
        );
        $("status").textContent = t(
          draw ? "战斗平局" : win ? "任务完成" : "战斗结束",
        );
        clearInput();
        $("combat-note").textContent = "";
      }
    }
    battle.events = [];
  }
  function selectFrame(i) {
    selected = i;
    const m = MechRoster[i];
    $("selected-name").textContent = m.name;
    $("selected-en").textContent = m.en;
    $("selected-serial").textContent = m.serial;
    $("selected-role").textContent = m.role;
    $("ult-name").textContent = m.ultimate;
    $("ult-description").textContent = m.ultInfo;
    $("frame-description").textContent = m.serial + " / " + m.description;
    document.querySelector(".inspector").style.setProperty("--mech", m.color);
    $("stats").innerHTML = m.stats
      .map(
        (s, i) =>
          '<div class="stat">' +
          t(["机动", "火力", "装甲"][i]) +
          "<div>" +
          Array.from(
            { length: 5 },
            (_, j) => '<i class="' + (j < s ? "on" : "") + '"></i>',
          ).join("") +
          "</div></div>",
      )
      .join("");
    document
      .querySelectorAll(".frame-card")
      .forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)));
    MechArt.portrait($("portrait"), m);
    reset();
  }
  MechRoster.forEach((m, i) => {
    const option = document.createElement("option");
    option.value = i;
    option.textContent =
      MechI18n.locale === "en" ? m.name : m.name + " / " + m.en;
    $("enemy").append(option);
    const card = document.createElement("button");
    card.className = "frame-card";
    card.style.setProperty("--mech", m.color);
    card.setAttribute("aria-pressed", String(i === 0));
    card.setAttribute("aria-label", t("选择") + m.name + " · " + m.role);
    card.innerHTML =
      '<span class="serial">' +
      m.serial +
      '</span><canvas width="220" height="150" aria-hidden="true"></canvas><span class="card-title"><strong>' +
      m.name +
      '</strong><span class="en">' +
      m.en +
      '</span></span><span class="card-role">' +
      m.role +
      "</span>";
    card.addEventListener("click", () => {
      selectFrame(i);
      card.blur();
    });
    $("roster").append(card);
    MechArt.portrait(card.querySelector("canvas"), m);
  });
  $("enemy").value = "1";
  $("map").value = preferences.map;
  function updateMap() {
    const names = { dunes: "沙海残骸", rust: "铁锈墓场", ash: "灰烬荒原" };
    $("map-label").textContent =
      "SECTOR 0" +
      (["dunes", "rust", "ash"].indexOf(preferences.map) + 1) +
      " / " +
      t(names[preferences.map]);
    if (scene?.bg)
      MechArt.background(scene.bg.getContext("2d"), preferences.map);
  }
  updateMap();
  $("map").addEventListener("change", () => {
    preferences.map = $("map").value;
    updateMap();
    save();
    reset();
    $("map").blur();
  });
  applyPreferences();
  selectFrame(0);
  class Arena extends Phaser.Scene {
    constructor() {
      super("Arena");
    }
    create() {
      scene = this;
      const texture = this.textures.createCanvas("world", 960, 420);
      this.context = texture.getContext();
      this.context.imageSmoothingEnabled = false;
      this.texture = texture;
      this.add.image(0, 0, "world").setOrigin(0);
      this.bg = document.createElement("canvas");
      this.bg.width = 960;
      this.bg.height = 420;
      MechArt.background(this.bg.getContext("2d"), preferences.map);
      this.game.canvas.setAttribute("aria-label", t("像素机甲对战画面"));
      this.game.canvas.setAttribute("role", "img");
    }
    update(_, delta) {
      const dt = Math.min(delta / 1000, 0.05);
      if (battle.state !== "paused") {
        visualTime += dt;
        particles = particles.filter((p) => {
          p.life -= dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (!p.text) p.vy += 200 * dt;
          return p.life > 0;
        });
      }
      if (battle.state === "countdown") {
        countdown -= dt;
        $("combat-note").textContent =
          countdown > 0.35 ? String(Math.ceil(countdown - 0.35)) : t("交战！");
        if (countdown <= 0) {
          battle.state = "playing";
          $("status").textContent = t(
            battle.mode === "training" ? "训练进行中" : "战斗进行中",
          );
          noteTime = 0.35;
        }
      } else if (battle.state === "playing") {
        accumulator += dt;
        while (accumulator >= 1 / 60 && battle.state === "playing") {
          battle.step(1 / 60, input());
          taps.clear();
          events();
          accumulator -= 1 / 60;
        }
        if (noteTime > 0) {
          noteTime -= dt;
          if (noteTime <= 0) $("combat-note").textContent = "";
        }
      }
      MechArt.render(
        this.context,
        battle,
        visualTime,
        particles,
        this.bg,
        preferences.quality,
      );
      this.texture.refresh();
      hudClock += dt;
      if (hudClock > 0.05) {
        hud();
        hudClock = 0;
      }
    }
  }
  if (typeof Phaser === "undefined") {
    panel(
      "ENGINE MISSING",
      "引擎未加载",
      t("请确认 vendor/phaser.min.js 随游戏一起解压。"),
      "引擎未加载",
      "",
    );
    $("start").disabled = true;
    return;
  }
  new Phaser.Game({
    type: Phaser.CANVAS,
    width: 960,
    height: 420,
    parent: "game",
    pixelArt: true,
    roundPixels: true,
    backgroundColor: "#0b1722",
    scene: Arena,
    banner: false,
    audio: { noAudio: true },
    fps: { target: 60 },
    input: { keyboard: false, mouse: false, touch: false },
    render: { antialias: false },
  });
  $("start").addEventListener("click", () => {
    start();
    $("start").blur();
  });
  $("pause").addEventListener("click", () => {
    pause();
    $("pause").blur();
  });
  $("restart").addEventListener("click", () => {
    reset();
    $("restart").blur();
  });
  for (const id of ["enemy", "difficulty", "mode"])
    $(id).addEventListener("change", reset);
  $("sound").addEventListener("click", () => {
    sound.unlock();
    preferences.sound = !!sound.context && !preferences.sound;
    applyPreferences();
    save();
    sound.play("start");
    $("sound").blur();
  });
  function showDialog(id) {
    if (["playing", "countdown"].includes(battle.state)) pause();
    clearInput();
    $(id).showModal();
  }
  $("help").addEventListener("click", () => showDialog("manual"));
  $("settings-open").addEventListener("click", () => showDialog("settings"));
  $("manual-done").addEventListener("click", () => $("manual").close());
  $("settings-done").addEventListener("click", () => $("settings").close());
  ["quality", "volume", "shake"].forEach((id) =>
    $(id).addEventListener("input", () => {
      preferences.quality = $("quality").value;
      preferences.volume = Number($("volume").value);
      preferences.shake = $("shake").checked && !reduceMotion;
      applyPreferences();
      save();
    }),
  );
  $("fullscreen").addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await $("machine").requestFullscreen();
    } catch {
      $("battle-tip").textContent = t("此浏览器不支持全屏；可横屏游玩。");
    }
  });
  document.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]")) return;
    if (
      ["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(
        document.activeElement?.tagName,
      )
    )
      return;
    if (controlCodes.includes(e.code)) {
      e.preventDefault();
      keys.add(e.code);
      if (!e.repeat) taps.add(e.code);
    }
    if (e.repeat) return;
    if (e.code === "Enter") {
      e.preventDefault();
      start();
    }
    if (e.code === "KeyP" || e.code === "Escape") {
      e.preventDefault();
      pause();
    }
    if (e.code === "KeyR") reset();
  });
  document.addEventListener("keyup", (e) => keys.delete(e.code));
  document.querySelectorAll("[data-key]").forEach((button) => {
    button.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      sound.unlock();
      button.setPointerCapture(e.pointerId);
      touches.set(e.pointerId, button.dataset.key);
      taps.add(button.dataset.key);
      button.classList.add("pressed");
    });
    const release = (e) => {
      touches.delete(e.pointerId);
      button.classList.remove("pressed");
    };
    button.addEventListener("pointerup", release);
    button.addEventListener("pointercancel", release);
    button.addEventListener("lostpointercapture", release);
  });
  window.addEventListener("blur", () => {
    clearInput();
    if (["playing", "countdown"].includes(battle.state)) pause();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      clearInput();
      if (["playing", "countdown"].includes(battle.state)) pause();
    }
  });
  // Read-only diagnostics: no test-only controls or runtime dependencies.
  rootSnapshot();
  function rootSnapshot() {
    Object.defineProperty(window, "IRON_VEIL", {
      value: Object.freeze({
        snapshot: () => ({
          state: battle.state,
          locale: MechI18n.locale,
          mode: battle.mode,
          time: battle.time,
          particles: particles.length,
          fields: battle.fields.map((z) => ({ kind: z.kind, age: z.age })),
          fighters: battle.fighters.map((f) => ({
            key: f.mech.key,
            x: f.x,
            y: f.y,
            hp: f.hp,
            energy: f.energy,
            charge: f.charge,
            guard: f.guard,
            slow: f.slow,
          })),
          preferences: { ...preferences },
          winner: battle.winner,
        }),
      }),
      writable: false,
    });
  }
})();
