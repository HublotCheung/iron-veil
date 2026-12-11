/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const entries = [
    ["ACTIVE FRAME", "目前機體", "ACTIVE FRAME"],
    ["ORIGINAL CHASSIS / 2026", "原創機體 / 2026", "ORIGINAL CHASSIS / 2026"],
    ["CHOOSE YOUR FRAME", "選擇你的機甲", "CHOOSE YOUR FRAME"],
    ["PILOT CONTROLS", "駕駛操作", "PILOT CONTROLS"],
    ["FIELD MANUAL", "戰地手冊", "FIELD MANUAL"],
    ["SYSTEM PREFERENCES", "系統偏好", "SYSTEM PREFERENCES"],
    ["铁 幕 决 斗", "鐵 幕 決 鬥", "W A S T E L A N D"],
    ["竞技场", "競技場", "Arena"],
    ["机库", "機庫", "Hangar"],
    ["操作手册 ↗", "操作手冊 ↗", "Field manual ↗"],
    ["主导航", "主導覽", "Main navigation"],
    ["系统设置", "系統設定", "Settings"],
    ["打开游戏设置", "開啟遊戲設定", "Open settings"],
    ["文明已逝，", "文明已逝，", "Civilization fell."],
    ["钢铁未熄。", "鋼鐵未熄。", "Steel endures."],
    [
      "五种战争遗物，三片末日荒原。驾驶你的机甲，穿越最后一道铁幕。",
      "五種戰爭遺物，三片末日荒原。駕駛你的機甲，穿越最後一道鐵幕。",
      "Five relics of war. Three broken frontiers. Pilot your machine beyond the last iron veil.",
    ],
    ["战区选择", "戰區選擇", "Select sector"],
    ["选择战场", "選擇戰場", "Choose battlefield"],
    ["01 / 沙海残骸", "01 / 沙海殘骸", "01 / Dune Wreckage"],
    ["02 / 铁锈墓场", "02 / 鐵鏽墓場", "02 / Rust Graveyard"],
    ["03 / 灰烬荒原", "03 / 灰燼荒原", "03 / Ash Expanse"],
    ["沙海残骸", "沙海殘骸", "Dune Wreckage"],
    ["铁锈墓场", "鐵鏽墓場", "Rust Graveyard"],
    ["灰烬荒原", "灰燼荒原", "Ash Expanse"],
    ["机甲竞技场", "機甲競技場", "Mech arena"],
    ["系统就绪", "系統就緒", "Systems ready"],
    ["音效", "音效", "Audio"],
    ["开启音效", "開啟音效", "Enable audio"],
    ["关闭音效", "關閉音效", "Disable audio"],
    ["暂停游戏", "暫停遊戲", "Pause game"],
    ["继续游戏", "繼續遊戲", "Resume game"],
    ["全屏游戏", "全螢幕遊戲", "Full screen"],
    ["玩家血量", "玩家生命值", "Player health"],
    ["电脑血量", "電腦生命值", "CPU health"],
    ["准备出击", "準備出擊", "Ready to deploy"],
    ["启动对战", "啟動對戰", "Deploy machine"],
    ["启动训练", "啟動訓練", "Start training"],
    [
      "选择你的机甲，唤醒沉睡的引擎。",
      "選擇你的機甲，喚醒沉睡的引擎。",
      "Choose a chassis. Wake the engine.",
    ],
    ["已整备。", "已整備。", " is ready. "],
    [
      "自由试验你的终结协议。",
      "自由試驗你的終結協定。",
      "Explore your ultimate protocol.",
    ],
    [
      "唤醒引擎，踏入荒原。",
      "喚醒引擎，踏入荒原。",
      "Wake the engine. Enter the wasteland.",
    ],
    [
      "ENTER 开始 · 每局 90 秒",
      "ENTER 開始 · 每局 90 秒",
      "ENTER to deploy · 90-second rounds",
    ],
    [
      "ENTER 开始 · 无时限 / 快速充能",
      "ENTER 開始 · 無時限 / 快速充能",
      "ENTER to deploy · No timer / Fast charge",
    ],
    [
      "终结技能量充满后，按",
      "終結技能量充滿後，按",
      "When your ultimate is charged, press",
    ],
    ["释放。", "釋放。", "to release it."],
    [
      "训练场：敌人静止，终结技快速充能。",
      "訓練場：敵人靜止，終結技快速充能。",
      "Training: stationary opponent, fast ultimate charge.",
    ],
    ["↻ 重开", "↻ 重開", "↻ Restart"],
    ["触屏操作", "觸控操作", "Touch controls"],
    ["向左移动", "向左移動", "Move left"],
    ["向右移动", "向右移動", "Move right"],
    ["移动", "移動", "Move"],
    ["跳跃", "跳躍", "Jump"],
    ["冲刺", "衝刺", "Dash"],
    ["斩击", "斬擊", "Strike"],
    ["射击", "射擊", "Fire"],
    ["防御", "防禦", "Guard"],
    ["终结技", "終結技", "Ultimate"],
    [
      "当前机甲与对战设置",
      "目前機甲與對戰設定",
      "Selected mech and match setup",
    ],
    ["当前机甲像素模型", "目前機甲像素模型", "Selected pixel mech model"],
    ["终结协议", "終結協定", "Ultimate protocol"],
    ["对手机甲", "對手機甲", "Opponent"],
    ["选择对手机甲", "選擇對手機甲", "Choose opponent"],
    ["电脑等级", "電腦等級", "CPU difficulty"],
    ["新兵", "新兵", "Recruit"],
    ["标准", "標準", "Standard"],
    ["精英", "菁英", "Elite"],
    ["战斗模式", "戰鬥模式", "Match mode"],
    ["竞技对战 · 90 秒", "競技對戰 · 90 秒", "Duel · 90 seconds"],
    [
      "训练场 · 无限终结技充能",
      "訓練場 · 無限終結技充能",
      "Training · Fast ultimate recharge",
    ],
    ["机甲整备库", "機甲整備庫", "The war machines"],
    [
      "切换机甲将重新整备本局",
      "切換機甲將重新整備本局",
      "Selecting a chassis resets this round",
    ],
    ["选择玩家机甲", "選擇玩家機甲", "Choose your chassis"],
    ["键盘操作", "鍵盤操作", "Keyboard controls"],
    [
      "原创作品 · 非商业交流学习 · 侵权必究",
      "原創作品 · 非商業交流學習 · 侵權必究",
      "Original work · Noncommercial learning · All rights reserved",
    ],
    [
      "非商业交流学习 · 侵权必究",
      "非商業交流學習 · 侵權必究",
      "NONCOMMERCIAL LEARNING · ALL RIGHTS RESERVED",
    ],
    ["驾驶员操作手册", "駕駛員操作手冊", "Pilot field manual"],
    ["关闭操作手册", "關閉操作手冊", "Close manual"],
    [
      "选择五台原创机甲中的一台与电脑交战。90 秒内击毁对方获胜；时间耗尽时比较剩余生命百分比，相同则平局。",
      "選擇五台原創機甲中的一台與電腦交戰。90 秒內擊毀對方獲勝；時間耗盡時比較剩餘生命百分比，相同則平手。",
      "Pilot one of five original machines against the CPU. Destroy the opponent within 90 seconds. At timeout, the higher remaining health percentage wins; equal percentages draw.",
    ],
    ["A / D 或 ← / →", "A / D 或 ← / →", "A / D or ← / →"],
    ["W / ↑ / 空格", "W / ↑ / 空白鍵", "W / ↑ / Space"],
    [
      "左右移动，机甲自动朝向对手。",
      "左右移動，機甲自動朝向對手。",
      "Move left or right. Your mech automatically faces the opponent.",
    ],
    [
      "跳跃，躲避射击和地面攻击。",
      "跳躍，躲避射擊和地面攻擊。",
      "Jump to avoid projectiles and ground attacks.",
    ],
    [
      "近身斩击 / 远程射击。射击消耗 12 EN。",
      "近身斬擊 / 遠程射擊。射擊消耗 12 EN。",
      "Melee strike / ranged fire. Firing costs 12 EN.",
    ],
    [
      "按住防御，正面减伤 80%；冲刺消耗 22 EN，无无敌帧。能量耗尽会破盾。",
      "按住防禦，正面減傷 80%；衝刺消耗 22 EN，無無敵幀。能量耗盡會破盾。",
      "Hold guard for 80% frontal damage reduction. Dash costs 22 EN and grants no invincibility. Empty energy breaks your shield.",
    ],
    ["Q · 终结协议", "Q · 終結協定", "Q · Ultimate protocol"],
    [
      "终结技能量达到 100% 时释放。随时间、造成和承受伤害充能。留意落点预警，远离攻击范围。",
      "終結技能量達到 100% 時釋放。隨時間、造成和承受傷害充能。留意落點預警，遠離攻擊範圍。",
      "Release at 100% ultimate charge. Time, damage dealt and damage received build charge. Watch the warning zones and escape the impact area.",
    ],
    [
      "P / Esc · 暂停，R · 重开",
      "P / Esc · 暫停，R · 重開",
      "P / Esc · Pause, R · Restart",
    ],
    [
      "切换窗口自动暂停。训练场敌人静止，生命耗尽自动恢复，玩家终结技快速充能。",
      "切換視窗自動暫停。訓練場敵人靜止，生命耗盡自動恢復，玩家終結技快速充能。",
      "Switching windows pauses the game. In training, the opponent stays still, health recovers at zero, and your ultimate charges rapidly.",
    ],
    [
      "手机可使用竞技场下方的触摸按钮；横屏游玩视野更宽。设置面板可调粒子密度、音量与屏幕震动。",
      "手機可使用競技場下方的觸控按鈕；橫向遊玩視野更寬。設定面板可調粒子密度、音量與螢幕震動。",
      "On mobile, use the touch buttons below the arena. Landscape gives a wider view. Adjust particles, volume and camera shake in settings.",
    ],
    ["了解，准备出击 ↗", "瞭解，準備出擊 ↗", "Understood. Deploy ↗"],
    ["关闭设置", "關閉設定", "Close settings"],
    ["粒子密度", "粒子密度", "Particle density"],
    ["高 · 丰富粒子", "高 · 豐富粒子", "High · Rich effects"],
    ["低 · 节能模式", "低 · 節能模式", "Low · Power saving"],
    ["音效音量", "音效音量", "Audio volume"],
    ["屏幕震动", "螢幕震動", "Camera shake"],
    [
      "设置自动保存在此浏览器。系统启用「减少动态效果」时默认关闭震动并降低粒子密度。",
      "設定自動儲存在此瀏覽器。系統啟用「減少動態效果」時預設關閉震動並降低粒子密度。",
      "Settings are saved in this browser. Reduced-motion preferences disable camera shake and lower particle density by default.",
    ],
    ["保存并关闭 ↗", "儲存並關閉 ↗", "Save and close ↗"],
    [
      "请启用 JavaScript 运行铁幕决斗。",
      "請啟用 JavaScript 執行鐵幕決鬥。",
      "Enable JavaScript to play IRON VEIL.",
    ],
    ["战斗进行中", "戰鬥進行中", "Combat active"],
    ["训练进行中", "訓練進行中", "Training active"],
    ["引擎启动中", "引擎啟動中", "Engine ignition"],
    ["战斗暂停", "戰鬥暫停", "Combat paused"],
    [
      "下一次出击，更精准。",
      "下一次出擊，更精準。",
      "Breathe. Recalibrate. Return.",
    ],
    ["继续战斗", "繼續戰鬥", "Resume combat"],
    [
      "P / ESC / ENTER 继续",
      "P / ESC / ENTER 繼續",
      "P / ESC / ENTER to resume",
    ],
    ["护盾过载", "護盾過載", "SHIELD OVERLOAD"],
    ["势均力敌", "勢均力敵", "Stalemate"],
    ["战斗胜利", "戰鬥勝利", "Victory"],
    ["机甲损毁", "機甲損毀", "Machine lost"],
    ["再战一局", "再戰一局", "Deploy again"],
    ["战斗平局", "戰鬥平手", "Match drawn"],
    ["任务完成", "任務完成", "Mission complete"],
    ["战斗结束", "戰鬥結束", "Combat ended"],
    ["机动", "機動", "Mobility"],
    ["火力", "火力", "Firepower"],
    ["装甲", "裝甲", "Armor"],
    ["选择", "選擇", "Select "],
    ["交战！", "交戰！", "ENGAGE!"],
    ["引擎未加载", "引擎未載入", "Engine unavailable"],
    [
      "请确认 vendor/phaser.min.js 随游戏一起解压。",
      "請確認 vendor/phaser.min.js 隨遊戲一起解壓縮。",
      "Extract vendor/phaser.min.js together with the game.",
    ],
    [
      "此浏览器不支持全屏；可横屏游玩。",
      "此瀏覽器不支援全螢幕；可橫向遊玩。",
      "Full screen unavailable. Try landscape orientation.",
    ],
    ["像素机甲对战画面", "像素機甲對戰畫面", "Pixel mech combat arena"],
    ["造成", "造成", "dealt"],
    ["伤害 / 命中", "傷害 / 命中", "damage /"],
    ["次", "次", "hits"],
    ["本次战绩", "本次戰績", "Session record"],
    ["胜", "勝", "wins"],
    ["负 · ENTER 再战", "負 · ENTER 再戰", "losses · ENTER to retry"],
    ["苍隼", "蒼隼", "Kestrel"],
    ["赤獒", "赤獒", "Hound"],
    ["夜魇", "夜魘", "Wraith"],
    ["炽天使", "熾天使", "Seraph"],
    ["霜脊", "霜脊", "Boreal"],
    ["高速 / 近战", "高速 / 近戰", "Agile / Melee"],
    ["重装 / 火力", "重裝 / 火力", "Siege / Artillery"],
    ["异能 / 控场", "異能 / 控場", "Anomaly / Control"],
    ["精密 / 远程", "精密 / 遠程", "Precision / Ranged"],
    ["守卫 / 冰封", "守衛 / 冰封", "Guardian / Cryo"],
    ["瞬影 · 四连斩", "瞬影 · 四連斬", "Afterimage · Fourfold Cut"],
    ["炼狱 · 弹幕轰炸", "煉獄 · 彈幕轟炸", "Inferno · Barrage"],
    ["奇点 · 事件视界", "奇點 · 事件視界", "Singularity · Event Horizon"],
    ["天罚 · 轨道光矛", "天罰 · 軌道光矛", "Judgment · Orbital Lance"],
    ["零域 · 冰川脉冲", "零域 · 冰川脈衝", "Absolute Zero · Glacier Pulse"],
    [
      "反关节长腿、外露活塞与破损赤色披带。军绿轻装剑士，以高速突进争夺先手。",
      "反關節長腿、外露活塞與破損赤色披帶。軍綠輕裝劍士，以高速突進爭奪先手。",
      "Reverse-knee legs, exposed pistons and a torn red sash. An olive-armored swordsman built for rapid first strikes.",
    ],
    [
      "低重心履带底盘、重型长炮与蜂巢导弹仓。移动的攻城平台，以火力封锁地面。",
      "低重心履帶底盤、重型長炮與蜂巢飛彈艙。移動的攻城平台，以火力封鎖地面。",
      "A low tracked chassis, heavy cannon and honeycomb missile rack. A mobile siege platform that denies ground with firepower.",
    ],
    [
      "无足悬浮核心、新月机械臂与垂落导电触须。拾荒者无法解释的失落实验体。",
      "無足懸浮核心、新月機械臂與垂落導電觸鬚。拾荒者無法解釋的失落實驗體。",
      "A suspended core, crescent manipulators and dangling conductive tendrils. A lost experiment beyond scavenger understanding.",
    ],
    [
      "细长鸟型骨架、六片铰接金属飞羽与超长光矛。象牙色远程猎手，精确裁决。",
      "細長鳥型骨架、六片鉸接金屬飛羽與超長光矛。象牙色遠程獵手，精確裁決。",
      "An avian skeleton, six hinged metal feathers and an extended lance. An ivory-clad hunter delivering precise judgment.",
    ],
    [
      "宽矮重装骨架、非对称爆破门巨盾与低温反应堆。回收钢材铸成的移动堡垒。",
      "寬矮重裝骨架、非對稱爆破門巨盾與低溫反應爐。回收鋼材鑄成的移動堡壘。",
      "A squat armored frame, asymmetric blast-door shield and cryogenic reactor. A walking fortress built from salvaged steel.",
    ],
    [
      "沿当前朝向连续突进四次，每次斩击 10 伤害。近距离启动，冲破对手阵线。",
      "沿目前朝向連續突進四次，每次斬擊 10 傷害。近距離啟動，衝破對手陣線。",
      "Dash forward four times, dealing 10 damage per strike. Activate at close range to break the enemy line.",
    ],
    [
      "标记敌方周围五个落点，延迟依次轰炸。每次爆炸 15 伤害，跳跃和离开红区可规避。",
      "標記敵方周圍五個落點，延遲依次轟炸。每次爆炸 15 傷害，跳躍和離開紅區可規避。",
      "Mark five zones around the opponent for delayed bombardment. Each blast deals 15 damage. Jump or leave the zones to evade.",
    ],
    [
      "在敌方当前位置生成引力井，牵引附近敌人并周期造成 5 点伤害。持续约 3 秒。",
      "在敵方目前位置生成引力井，牽引附近敵人並週期造成 5 點傷害。持續約 3 秒。",
      "Create a gravity well at the enemy position. It pulls nearby targets and deals 5 damage per tick for roughly 3 seconds.",
    ],
    [
      "锁定一个垂直区域，0.9 秒后降下轨道光束，命中造成 42 伤害。预判对手的落点。",
      "鎖定一個垂直區域，0.9 秒後降下軌道光束，命中造成 42 傷害。預判對手的落點。",
      "Lock a vertical zone. After 0.9 seconds, an orbital beam strikes for 42 damage. Predict the enemy landing.",
    ],
    [
      "释放半径 230 的冰霜冲击，造成 28 伤害、短暂冻结与 3 秒减速。远离冲击圈可规避。",
      "釋放半徑 230 的冰霜衝擊，造成 28 傷害、短暫凍結與 3 秒減速。遠離衝擊圈可規避。",
      "Release a frost pulse with radius 230, dealing 28 damage, a brief freeze and 3 seconds of slow. Leave the ring to evade.",
    ],
  ];
  let locale = "zh-CN";
  try {
    const query = new URLSearchParams(location.search).get("lang");
    const saved = localStorage.getItem("iron-veil-language");
    locale = query || saved || "zh-CN";
  } catch {}
  if (!["zh-CN", "zh-TW", "en"].includes(locale)) locale = "zh-CN";
  const dict = new Map(
    entries.map((row) => [
      row[0],
      row[locale === "en" ? 2 : locale === "zh-TW" ? 1 : 0],
    ]),
  );
  const labels = {
    "ACTIVE FRAME": ["当前机体", "目前機體"],
    "ORIGINAL CHASSIS / 2026": ["原创机体 / 2026", "原創機體 / 2026"],
    "CHOOSE YOUR FRAME": ["选择你的机甲", "選擇你的機甲"],
    "PILOT CONTROLS": ["驾驶操作", "駕駛操作"],
    "FIELD MANUAL": ["战地手册", "戰地手冊"],
    "SYSTEM PREFERENCES": ["系统偏好", "系統偏好"],
    "01 / PILOT": ["01 / 玩家", "01 / 玩家"],
    "02 / CPU": ["02 / 电脑", "02 / 電腦"],
    ROUND: ["回合", "回合"],
    READY: ["就绪", "就緒"],
    STANDBY: ["待命", "待命"],
    IGNITION: ["启动", "啟動"],
    ENGAGE: ["交战", "交戰"],
    PAUSED: ["暂停", "暫停"],
    COMPLETE: ["结束", "結束"],
    "ORIGINAL PIXEL ART": ["原创像素美术", "原創像素美術"],
    "03 SECTORS": ["三片荒原", "三片荒原"],
    " / TRAINING": [" / 训练场", " / 訓練場"],
    " / SOLO VS CPU": [" / 单人对电脑", " / 單人對電腦"],
    "TRAINING SIMULATION": ["训练模拟", "訓練模擬"],
    "ALL SYSTEMS NOMINAL": ["系统运行正常", "系統運作正常"],
    "COMBAT SUSPENDED": ["战斗已暂停", "戰鬥已暫停"],
    "DRAW / REMATCH?": ["平局 / 再战", "平手 / 再戰"],
    "MISSION COMPLETE": ["任务完成", "任務完成"],
    "SYSTEM OFFLINE": ["系统离线", "系統離線"],
    "ENGINE MISSING": ["引擎缺失", "引擎缺失"],
  };
  if (locale !== "en")
    Object.entries(labels).forEach(([key, value]) =>
      dict.set(key, value[locale === "zh-TW" ? 1 : 0]),
    );
  const t = (text) => dict.get(text) || text;
  function translateDOM() {
    const walker = document.createTreeWalker(
      document.body,
      NodeFilter.SHOW_TEXT,
    );
    let node;
    while ((node = walker.nextNode())) {
      if (
        ["SCRIPT", "STYLE"].includes(node.parentElement?.tagName) ||
        node.parentElement?.closest("#language")
      )
        continue;
      const raw = node.nodeValue,
        key = raw.trim().replace(/\s+/g, " ");
      if (dict.has(key))
        node.nodeValue =
          raw.slice(0, raw.indexOf(raw.trim())) +
          t(key) +
          (raw.match(/\s*$/)?.[0] || "");
    }
    document
      .querySelectorAll("[aria-label]")
      .forEach((el) =>
        el.setAttribute("aria-label", t(el.getAttribute("aria-label"))),
      );
    document.documentElement.lang = locale;
    document.title =
      locale === "en"
        ? "IRON VEIL / The Long Way Home"
        : locale === "zh-TW"
          ? "鐵幕決鬥 / 歸途"
          : "铁幕决斗 / 归途";
    document.querySelector('meta[name="description"]').content =
      locale === "en"
        ? "Original pixel mech campaign. Explore three wasteland sectors, rescue survivors and defeat wardens. Play instantly."
        : locale === "zh-TW"
          ? "原創像素機甲戰役。探索三片廢土、救援倖存者、挑戰首領，點擊即玩。"
          : "原创像素机甲战役。探索三片废土、救援幸存者、挑战首领，点击即玩。";
    document.getElementById("language").value = locale;
  }
  MechRoster.forEach((m) =>
    ["name", "role", "ultimate", "description", "ultInfo"].forEach(
      (k) => (m[k] = t(m[k])),
    ),
  );
  root.MechI18n = {
    t,
    locale,
    translateDOM,
    add(rows) {
      rows.forEach((row) =>
        dict.set(row[0], row[locale === "en" ? 2 : locale === "zh-TW" ? 1 : 0]),
      );
      translateDOM();
    },
  };
  translateDOM();
  document.getElementById("language").addEventListener("change", (e) => {
    try {
      localStorage.setItem("iron-veil-language", e.target.value);
    } catch {}
    const url = new URL(location.href);
    url.searchParams.set("lang", e.target.value);
    location.href = url.href;
  });
})(globalThis);
