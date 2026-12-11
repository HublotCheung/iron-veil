/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const levels = [
    {
      id: "causeway",
      name: "01 / 断桥上的灯",
      map: "dunes",
      width: 3200,
      intro: "伊芙：车队在断桥失联。跟着信标前进，别把任何呼救留在身后。",
      checkpoint: 1520,
      boss: 1,
      platforms: [
        [370, 260, 275],
        [590, 310, 205],
        [1090, 220, 278],
        [1800, 260, 277],
        [2020, 270, 210],
      ],
      enemies: [
        ["scout", 660],
        ["gunner", 1050],
        ["scout", 1200],
        ["brute", 2040],
        ["gunner", 2300],
        ["boss", 2790],
      ],
      rescues: [
        [770, 205, "工程师"],
        [2180, 210, "失联驾驶员"],
      ],
      radio: [
        [940, "伊芙：高处还有生命信号。靠近救援灯，保持防御建立连接。"],
        [1600, "诺尔：中继站已上线。装甲已修复，归途坐标也保存了。"],
        [2480, "伊芙：赤獒封住了出口。等它炮口亮起，再决定跳跃还是格挡。"],
      ],
    },
    {
      id: "foundry",
      name: "02 / 炉火与名字",
      map: "rust",
      width: 3500,
      intro:
        "诺尔：熔炉里还存着旧城的名字。夜魇正在清空档案，也在封锁工人的退路。",
      checkpoint: 1720,
      boss: 2,
      platforms: [
        [360, 220, 277],
        [540, 320, 210],
        [1000, 230, 279],
        [1970, 240, 277],
        [2170, 350, 206],
      ],
      enemies: [
        ["scout", 610],
        ["gunner", 960],
        ["brute", 1320],
        ["scout", 2130],
        ["gunner", 2400],
        ["brute", 2620],
        ["boss", 3070],
      ],
      rescues: [
        [740, 210, "炉区工人"],
        [2410, 206, "档案员"],
      ],
      radio: [
        [970, "诺尔：这些机器没有仇恨。它们只是再也没有收到停战指令。"],
        [1770, "伊芙：第二座中继站收到信号。我们正在接走你找到的人。"],
        [2720, "诺尔：夜魇的引力标记会锁定地面。不要停在发亮的圆心。"],
      ],
    },
    {
      id: "terminus",
      name: "03 / 最后一班车",
      map: "ash",
      width: 3800,
      intro:
        "伊芙：列车还在等。炽天使守着最后一座门，把所有幸存者都标成了入侵者。",
      checkpoint: 1850,
      boss: 3,
      platforms: [
        [350, 230, 277],
        [550, 340, 210],
        [1150, 270, 276],
        [2140, 230, 278],
        [2340, 360, 207],
      ],
      enemies: [
        ["scout", 620],
        ["gunner", 1000],
        ["brute", 1460],
        ["scout", 2250],
        ["gunner", 2500],
        ["brute", 2800],
        ["boss", 3350],
      ],
      rescues: [
        [760, 210, "列车技师"],
        [2570, 207, "迷路的孩子"],
      ],
      radio: [
        [1120, "伊芙：每盏被你点亮的灯，都有人在另一端看见。"],
        [1910, "诺尔：最后一个安全坐标已保存。接下来只能靠你。"],
        [2920, "伊芙：哨兵损伤过半后会加快光柱轰击。看地面标记，别急着追击。"],
      ],
    },
  ];
  const types = {
    scout: { frame: 0, hp: 32, attack: 7, shot: 4, speed: 118, name: "巡逻机" },
    gunner: {
      frame: 1,
      hp: 42,
      attack: 5,
      shot: 9,
      speed: 0,
      name: "哨戒炮台",
    },
    brute: {
      frame: 4,
      hp: 78,
      attack: 12,
      shot: 6,
      speed: 76,
      name: "重装守卫",
    },
    boss: { hp: 165, attack: 14, shot: 10, speed: 86, name: "封锁指挥官" },
  };
  root.MechCampaignData = { levels, types };
  if (typeof module !== "undefined") module.exports = root.MechCampaignData;
})(globalThis);
