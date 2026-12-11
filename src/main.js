/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function () {
  "use strict";
  const t = MechI18n.t;
  const $ = (id) => document.getElementById(id),
    sound = new MechSynth();
  let controls;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let preferences = {
    quality: reduceMotion ? "low" : "high",
    volume: 60,
    music: 25,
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
    if (Number.isFinite(saved.music))
      preferences.music = Math.max(0, Math.min(100, saved.music));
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
  const campaign = new MechCampaignUI({
    launch: () => {
      $("mode").value = "campaign";
      selectFrame(campaign.run?.player ?? selected);
      start();
      $("machine").scrollIntoView({
        behavior: reduceMotion ? "instant" : "smooth",
        block: "start",
      });
    },
    reset: () => selectFrame(campaign.run?.player ?? selected),
    pause: () => {
      if (["playing", "countdown"].includes(battle?.state)) pause();
      clearInput();
    },
  });
  let operation = null,
    endings = [],
    storageAvailable = true;
  try {
    operation = MechOperation.restore(
      JSON.parse(localStorage.getItem("iron-veil-operation-v1") || "null"),
    );
    const stored = JSON.parse(
      localStorage.getItem("iron-veil-endings-v1") || "[]",
    );
    if (Array.isArray(stored))
      endings = [
        ...new Set(stored.filter((e) => ["people", "archive"].includes(e))),
      ];
  } catch {
    storageAvailable = false;
  }
  function saveOperation() {
    try {
      localStorage.setItem("iron-veil-operation-v1", JSON.stringify(operation));
      localStorage.setItem("iron-veil-endings-v1", JSON.stringify(endings));
    } catch {
      storageAvailable = false;
    }
  }
  function operationUI() {
    const active = $("mode").value === "operation";
    const mission = MechOperation.missions[operation?.stage || 0];
    $("operation-route").replaceChildren();
    MechOperation.missions.forEach((m, i) => {
      const item = document.createElement("li");
      item.textContent = t(m.title);
      item.className =
        operation && i < operation.cleared
          ? "cleared"
          : active && i === operation?.stage
            ? "current"
            : "";
      $("operation-route").append(item);
    });
    $("operation-launch").textContent =
      t(
        !operation
          ? "开始远征"
          : operation.phase === "complete"
            ? "重新远征"
            : "继续远征",
      ) + " ↗";
    $("intel-kicker").textContent = active
      ? t(mission.callsign)
      : t("任务简报");
    $("intel-title").textContent = active
      ? t(mission.title)
      : t("读招、格挡、失衡、追击。");
    $("intel-copy").textContent = active
      ? t(mission.text)
      : t("连按或按住斩击可接三段连招；第三段冲击更强。");
    $("intel-hint").textContent = active
      ? t(mission.hint)
      : t("冲击积满会失衡 0.8 秒，承受伤害提高 25%。停止受击后冲击逐渐消退。");
    for (const id of ["enemy", "map", "module"]) $(id).disabled = active;
    $("difficulty").disabled = active || $("mode").value === "training";
    document
      .querySelectorAll(".frame-card")
      .forEach((card) => (card.disabled = active));
    document
      .querySelectorAll(".training-only")
      .forEach((el) => (el.hidden = $("mode").value !== "training"));
    $("module-info").textContent = t(
      MechCombat.modules[$("module").value].info,
    );
    $("storage-note").textContent = storageAvailable
      ? ""
      : t("存储不可用：本次进度仅在当前页面保留。");
    campaign.configure($("mode").value === "campaign");
  }
  function newOperation() {
    operation = MechOperation.create(
      selected,
      $("module").value,
      $("difficulty").value,
    );
    saveOperation();
  }
  function operationDialog() {
    if (["playing", "countdown"].includes(battle.state)) pause();
    clearInput();
    const options = $("operation-options");
    options.replaceChildren();
    function choice(title, copy, action, id) {
      const button = document.createElement("button");
      button.className = "recovery-choice";
      if (id) button.dataset.choice = id;
      const strong = document.createElement("strong"),
        small = document.createElement("span");
      strong.textContent = t(title);
      small.textContent = t(copy);
      button.append(strong, small);
      button.addEventListener("click", action);
      options.append(button);
    }
    const phase = $("mode").value === "operation" ? operation?.phase : null;
    $("operation-title").textContent = t("战地记录");
    $("operation-copy").textContent =
      t("已记录结局") + " · " + endings.length + " / 2";
    if (phase === "salvage") {
      $("operation-title").textContent = t("选择整备方案");
      $("operation-copy").textContent = t(
        "远征期间锁定机体与核心；失败可重试本章，战间进度自动保存。",
      );
      MechOperation.rewards
        .filter((r) => !operation.upgrades.includes(r.id))
        .forEach((r) =>
          choice(
            r.title,
            r.text,
            () => {
              if (
                !MechOperation.salvage(
                  operation,
                  r.id,
                  battle.fighters[0].mech.hp,
                )
              )
                return;
              saveOperation();
              $("operation-dialog").close();
              reset();
            },
            r.id,
          ),
        );
    } else if (phase === "decision") {
      $("operation-title").textContent = t("城门已打开");
      $("operation-copy").textContent = t(
        "最后的供能只够维持一个系统。把能源交给撤离列车，或向荒原广播失落的档案。",
      );
      for (const ending of ["people", "archive"])
        choice(
          ending === "people" ? "点亮撤离列车" : "广播旧城档案",
          "",
          () => {
            if (!MechOperation.finish(operation, ending)) return;
            if (!endings.includes(ending)) endings.push(ending);
            saveOperation();
            operationUI();
            operationDialog();
          },
          ending,
        );
    } else {
      const endingTitles = {
        people: "结局 / 载着黎明",
        archive: "结局 / 不再遗忘",
      };
      const endingTexts = {
        people: "最后一班列车驶出铁幕。城市沉入寂静，但幸存者记得你的呼号。",
        archive:
          "旧城的名字传遍荒原。列车停在站台，幸存者带着地图踏上漫长的归途。",
      };
      if (phase === "complete") {
        $("operation-title").textContent = t(endingTitles[operation.ending]);
        $("operation-copy").textContent = t(endingTexts[operation.ending]);
      }
      for (const ending of endings) {
        const entry = document.createElement("p");
        entry.textContent =
          t(endingTitles[ending]) + " — " + t(endingTexts[ending]);
        options.append(entry);
      }
      if (operation && phase !== "complete")
        choice(
          "继续远征",
          MechOperation.missions[operation.stage].title,
          () => {
            $("operation-dialog").close();
            $("mode").value = "operation";
            selectFrame(operation.player);
          },
        );
      if (!operation || operation.phase === "complete")
        choice("开始远征", "三道防线，一次黎明。", () => {
          $("operation-dialog").close();
          newOperation();
          $("mode").value = "operation";
          reset();
        });
    }
    $("storage-note").textContent = storageAvailable
      ? ""
      : t("存储不可用：本次进度仅在当前页面保留。");
    if (!$("operation-dialog").open) $("operation-dialog").showModal();
  }
  function save() {
    try {
      localStorage.setItem("iron-veil-v2", JSON.stringify(preferences));
    } catch {}
  }
  function applyPreferences() {
    $("quality").value = preferences.quality;
    $("volume").value = preferences.volume;
    $("music-volume").value = preferences.music;
    $("shake").checked = preferences.shake;
    sound.volume = preferences.volume / 100;
    sound.musicVolume = preferences.music / 100;
    sound.enabled = preferences.sound;
    $("sound").textContent = t("音效") + " " + (sound.enabled ? "ON" : "OFF");
    $("sound").setAttribute("aria-pressed", String(sound.enabled));
    $("sound").setAttribute(
      "aria-label",
      t(sound.enabled ? "关闭音效" : "开启音效"),
    );
  }
  function input() {
    return controls.read();
  }
  function clearInput() {
    controls?.clear();
  }
  function updateHints() {
    if (!controls) return;
    document
      .querySelectorAll("kbd[data-action]")
      .forEach((el) => (el.textContent = controls.label(el.dataset.action)));
    $("quick-controls").replaceChildren();
    $("manual-controls").replaceChildren();
    for (const a of MechInput.actions) {
      const keys =
        controls.config.keyboard[a]
          .filter(Boolean)
          .map(MechInput.keyLabel)
          .join(" / ") || "—";
      const dt = document.createElement("dt"),
        dd = document.createElement("dd");
      dt.textContent = keys;
      dd.textContent = t(MechInput.names[a]);
      $("manual-controls").append(dt, dd);
      if (
        [
          "left",
          "right",
          "jump",
          "crouch",
          "melee",
          "shoot",
          "guard",
          "dash",
          "ult",
        ].includes(a)
      ) {
        const span = document.createElement("span"),
          kbd = document.createElement("kbd");
        kbd.textContent = controls.label(a);
        span.append(kbd, document.createTextNode(" " + t(MechInput.names[a])));
        $("quick-controls").append(span);
      }
    }
    if (battle) updateBattleTip();
  }
  function updateBattleTip() {
    $("battle-tip").replaceChildren();
    if (battle.mode === "training") {
      $("battle-tip").textContent =
        t("靶机行为") +
        " · " +
        t(
          { idle: "静止", guard: "持续防御", attack: "近战练习" }[
            battle.trainingBehavior
          ],
        ) +
        " / " +
        controls.label("melee") +
        " ×3";
      return;
    }
    const kbd = document.createElement("kbd");
    kbd.dataset.action = "ult";
    kbd.textContent = controls.label("ult");
    $("battle-tip").append(
      document.createTextNode(
        controls.label("melee") +
          " ×3 · " +
          controls.label("guard") +
          " " +
          t("精准格挡") +
          " · ",
      ),
      kbd,
      document.createTextNode(" ULT"),
    );
  }
  function panel(kicker, title, copy, action, hint) {
    $("overlay-kicker").textContent = t(kicker);
    $("overlay-title").textContent = t(title);
    $("overlay-copy").textContent = copy;
    $("start").innerHTML = t(action) + " <span>↗</span>";
    $("overlay-hint").textContent = t(hint).replace(
      /ENTER/g,
      controls?.label("start") || "Enter",
    );
    $("overlay").hidden = false;
  }
  function reset() {
    const active = $("mode").value === "operation";
    const exploring = $("mode").value === "campaign";
    if (active && !operation) newOperation();
    if (active) {
      selected = operation.player;
      $("module").value = operation.module;
      $("difficulty").value = operation.difficulty;
      $("enemy").value = MechOperation.missions[operation.stage].enemy;
      preferences.map = MechOperation.missions[operation.stage].map;
      $("map").value = preferences.map;
      updateMap();
    }
    if (exploring) {
      battle = campaign.prepare(
        selected,
        $("module").value,
        $("difficulty").value,
      );
      selected = campaign.preview.player;
      $("module").value = campaign.preview.core;
      $("difficulty").value = campaign.preview.difficulty;
      preferences.map = battle.level.map;
      $("map").value = preferences.map;
      updateMap();
    } else
      battle = new MechModel.Battle(
        $("difficulty").value,
        Math.floor(Math.random() * 1e6),
        selected,
        Number($("enemy").value),
        $("mode").value,
        {
          module: $("module").value,
          upgrades: active ? operation.upgrades : [],
          health: active ? operation.health : null,
          trainingBehavior: $("training-target").value,
        },
      );
    $("ult-description").textContent = exploring
      ? t(
          [
            "战役协议：四段突进斩，每段基础伤害 13，可命中多个近处目标。",
            "战役协议：五次标记轰炸，每次基础伤害 19，覆盖目标周围区域。",
            "战役协议：引力井牵引附近敌军，每次脉冲基础伤害 7。",
            "战役协议：预警 0.9 秒后轰击标记区域，基础伤害 54。",
            "战役协议：半径 240 的寒潮，基础伤害 38，命中后减速 3 秒。",
          ][selected],
        )
      : MechRoster[selected].ultInfo;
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
    updateBattleTip();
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
    operationUI();
    if (exploring) {
      panel(
        "THE LONG WAY HOME",
        battle.level.name,
        t(battle.level.intro),
        campaign.run?.phase && campaign.run.phase !== "mission"
          ? "查看战役结算"
          : "启动归途",
        "无时限 · 探索／救援／突破",
      );
      $("mode-label").textContent = " / " + t("归途战役");
      campaign.briefing(battle, controls);
    }
    if (active) {
      panel(
        MechOperation.missions[operation.stage].callsign,
        MechOperation.missions[operation.stage].title,
        t(MechOperation.missions[operation.stage].text),
        operation.phase === "salvage"
          ? "进行整备"
          : operation.phase === "decision"
            ? "作出选择"
            : operation.phase === "complete"
              ? "战地记录"
              : "启动对战",
        "远征期间锁定机体与核心；失败可重试本章，战间进度自动保存。",
      );
      $("mode-label").textContent =
        " / " + t("远征行动") + " 0" + (operation.stage + 1);
    }
  }
  function start() {
    if (controls?.blocked()) return;
    if ($("mode").value === "campaign" && campaign.start()) return;
    if ($("mode").value === "operation" && operation?.phase !== "briefing") {
      operationDialog();
      return;
    }
    sound.unlock();
    if (matchMedia("(pointer: coarse)").matches || innerWidth < 850)
      controls.focus(true);
    clearInput();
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
    campaign.configure($("mode").value === "campaign");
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
      controls.label("pause") +
        " / " +
        controls.label("start") +
        " · " +
        t("开始 / 继续"),
    );
    $("status").textContent = t("战斗暂停");
    $("pause").textContent = "▶";
    $("pause").setAttribute("aria-label", t("继续游戏"));
  }
  function hud() {
    const hudFighters =
      battle.mode === "campaign"
        ? [battle.fighters[0], battle.nearest()]
        : battle.fighters;
    hudFighters.forEach((f, i) => {
      $("pilot" + i).style.setProperty("--mech", f.mech.color);
      $("name" + i).innerHTML =
        t(f.mech.name) + " <small>" + f.mech.en + "</small>";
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
        (i === 0 ? controls.label("ult") : "ULT") +
        " · " +
        (f.charge >= 100 ? t("READY") : Math.floor(f.charge) + "%");
      $("charge" + i).parentElement.parentElement.classList.toggle(
        "ready",
        f.charge >= 100,
      );
      $("impact" + i).style.width = (f.stagger > 0 ? 100 : f.impact) + "%";
      $("impact" + i).parentElement.setAttribute(
        "aria-valuenow",
        String(Math.round(f.stagger > 0 ? 100 : f.impact)),
      );
      $("impact-label" + i).textContent = t(f.stagger > 0 ? "破绽" : "失衡");
      $("pilot" + i).classList.toggle("exposed", f.stagger > 0);
    });
    $("timer").textContent =
      battle.mode === "campaign"
        ? String(campaign.preview.chapter + 1).padStart(2, "0")
        : battle.mode === "training"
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
    if (battle.mode === "campaign") campaign.hud(battle, controls);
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
      const angle = e.direction
          ? (e.direction > 0 ? 0 : Math.PI) + (Math.random() - 0.5) * 2.1
          : Math.random() * Math.PI * 2,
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
    if (["hit", "parry", "stagger", "block"].includes(e.type)) {
      particles.push({
        x: e.x,
        y: e.y,
        vx: 0,
        vy: 0,
        life: 0.19,
        duration: 0.19,
        flash: true,
        direction: e.direction || 1,
        color: e.type === "parry" ? "#c8f3e4" : "#fff0ce",
      });
      particles.push({
        x: e.x,
        y: e.y,
        vx: 0,
        vy: 0,
        life: 0.24,
        duration: 0.24,
        radius: e.type === "stagger" ? 65 : 34,
        ring: true,
        color: col,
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
      if (battle.mode === "campaign") campaign.event(e, battle);
      if (
        !["radio", "checkpoint"].includes(e.type) &&
        (e.type !== "hit" || Math.random() > 0.35)
      )
        sound.play(e.type);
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
      if (["parry", "stagger", "evade"].includes(e.type)) {
        $("combat-note").textContent = t(
          { parry: "精准格挡", stagger: "破绽", evade: "推进闪避" }[e.type],
        );
        noteTime = 0.7;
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
          `${battle.fighters[0].mech.name} · ${t("造成")} ${Math.round(battle.damage[0])} · ${t("命中")} ${battle.hits[0]} · ${t("格挡")} ${battle.parries[0]} · ${t("击破")} ${battle.staggers[0]} · ${t("连段")} ${battle.maxCombo[0]}`,
          "再战一局",
          `${t("本次战绩")} ${wins} ${t("胜")} / ${losses} ${t("负")} · ${controls.label("start")}`,
        );
        if (battle.mode === "operation") {
          if (win) {
            MechOperation.victory(operation, battle.fighters[0].hp);
            saveOperation();
          }
          $("start").textContent =
            t(
              win
                ? operation.phase === "decision"
                  ? "作出选择"
                  : "进行整备"
                : "重试本章",
            ) + " ↗";
          operationUI();
        }
        if (battle.mode === "campaign") {
          $("start").textContent =
            t(
              win
                ? "查看战役结算"
                : battle.checkpointActive
                  ? "从检查点重试"
                  : "重试当前任务",
            ) + " ↗";
          $("overlay-copy").textContent = win
            ? t("已救援") +
              " " +
              battle.rescues.filter((r) => r.done).length +
              " / 2"
            : t(battle.lastCause) +
              " · " +
              t("靠近救援信标并保持防御；清理中继站前的敌军可恢复装甲并保存。");
        }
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
  $("operation-launch").addEventListener("click", () => {
    if (!operation || operation.phase === "complete") newOperation();
    $("mode").value = "operation";
    selectFrame(operation.player);
    $("machine").scrollIntoView({
      behavior: reduceMotion ? "instant" : "smooth",
      block: "start",
    });
  });
  $("journal-open").addEventListener("click", operationDialog);
  controls = new MechControls({
    command: (action) => {
      if (action === "start") start();
      else if (action === "pause") pause();
      else if (action === "restart") reset();
    },
    interrupt: () => {
      if (battle && ["playing", "countdown"].includes(battle.state)) pause();
    },
    change: updateHints,
    unlock: () => sound.unlock(),
  });
  updateHints();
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
  selectFrame(campaign.run?.player ?? 0);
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
      this.worldImage = this.add.image(0, 0, "world").setOrigin(0);
      this.viewportHeight = 420;
      new ResizeObserver(() => {
        const box = $("game").getBoundingClientRect();
        if (!box.width || !box.height) return;
        const height = Math.max(1, Math.round((960 * box.height) / box.width));
        if (height === this.viewportHeight) return;
        this.viewportHeight = height;
        this.scale.resize(960, height);
        this.texture.setSize(960, height);
        this.worldImage.setDisplaySize(960, height);
        this.context.imageSmoothingEnabled = false;
      }).observe($("game"));
      this.bg = document.createElement("canvas");
      this.bg.width = 960;
      this.bg.height = 420;
      MechArt.background(this.bg.getContext("2d"), preferences.map);
      this.game.canvas.setAttribute("aria-label", t("像素机甲对战画面"));
      this.game.canvas.setAttribute("role", "img");
    }
    update(_, delta) {
      controls.poll();
      const dt = Math.min(delta / 1000, 0.05);
      if (battle.state !== "paused") {
        visualTime += battle.hitstop > 0 ? 0 : dt;
        particles = particles.filter((p) => {
          p.life -= dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          if (!p.text && !p.ring && !p.flash) p.vy += 200 * dt;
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
          controls.consume();
          events();
          accumulator -= 1 / 60;
        }
        if (noteTime > 0) {
          noteTime -= dt;
          if (noteTime <= 0) $("combat-note").textContent = "";
        }
      }
      sound.updateMusic(battle);
      (battle.mode === "campaign" ? MechCampaignView.render : MechArt.render)(
        this.context,
        battle,
        visualTime,
        particles,
        this.bg,
        preferences.quality,
        this.viewportHeight,
        preferences.map,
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
  for (const id of ["enemy", "difficulty", "mode", "module", "training-target"])
    $(id).addEventListener("change", () => {
      if (id === "mode" && $("mode").value === "operation" && operation)
        selectFrame(operation.player);
      else if (id === "mode" && $("mode").value === "campaign" && campaign.run)
        selectFrame(campaign.run.player);
      else reset();
      $(id).blur();
    });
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
  ["quality", "volume", "music-volume", "shake"].forEach((id) =>
    $(id).addEventListener("input", () => {
      preferences.quality = $("quality").value;
      preferences.volume = Number($("volume").value);
      preferences.music = Number($("music-volume").value);
      preferences.shake = $("shake").checked && !reduceMotion;
      applyPreferences();
      save();
    }),
  );
  $("fullscreen").addEventListener("click", async () => {
    controls.focus(true);
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await $("machine").requestFullscreen();
    } catch {
      $("battle-tip").textContent = t("此浏览器不支持全屏；可横屏游玩。");
    }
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
          fields: battle.fields.map((z) => ({
            kind: z.kind,
            age: z.age,
            x: z.x,
          })),
          fighters: battle.fighters.map((f) => ({
            key: f.mech.key,
            x: f.x,
            y: f.y,
            hp: f.hp,
            energy: f.energy,
            charge: f.charge,
            guard: f.guard,
            crouch: f.crouch,
            slow: f.slow,
            impact: f.impact,
            stagger: f.stagger,
            combo: f.combo,
            attackPhase: f.attackPhase,
            parryWindow: f.parryWindow,
            hpMax: f.mech.hp,
            type: f.type || "frame",
            warning: f.warning || 0,
            phase: f.phase || 1,
            grounded: f.grounded,
            vy: f.vy,
            originX: f.originX ?? f.x,
          })),
          preferences: { ...preferences },
          controls: controls.snapshot(),
          winner: battle.winner,
          version: "6.0.0",
          campaign:
            battle.mode === "campaign"
              ? {
                  chapter: campaign.preview.chapter,
                  phase: campaign.run?.phase || "mission",
                  cameraX: battle.cameraX,
                  width: battle.level.width,
                  platforms: battle.level.platforms,
                  rescues: battle.rescues.map((r) => ({ ...r })),
                  checkpoint: battle.checkpointActive,
                  hazards: battle.hazards.map((h) => ({ ...h })),
                  saved: campaign.run
                    ? JSON.parse(JSON.stringify(campaign.run))
                    : null,
                }
              : null,
          operation: operation ? JSON.parse(JSON.stringify(operation)) : null,
          endings: [...endings],
          combat: {
            parries: [...battle.parries],
            staggers: [...battle.staggers],
            maxCombo: [...battle.maxCombo],
          },
        }),
      }),
      writable: false,
    });
  }
})();
