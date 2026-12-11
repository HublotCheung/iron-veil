/* IRON VEIL · Original pixel chassis © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const ink = "#252521",
    steel = "#55564c",
    chrome = "#c5bc9e";
  function painter(c, p) {
    const r = (col, x, y, w, h) => {
      c.fillStyle = col;
      c.fillRect(Math.round(x), Math.round(y), w, h);
    };
    const poly = (col, pts) => {
      c.fillStyle = col;
      c.beginPath();
      pts.forEach(([x, y], i) =>
        i
          ? c.lineTo(Math.round(x), Math.round(y))
          : c.moveTo(Math.round(x), Math.round(y)),
      );
      c.closePath();
      c.fill();
    };
    const ln = (col, x, y, xx, yy, w = 1) => {
      c.strokeStyle = col;
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(Math.round(x), Math.round(y));
      c.lineTo(Math.round(xx), Math.round(yy));
      c.stroke();
    };
    const joint = (x, y, s = 5) => {
      r(ink, x - s, y - s, s * 2 + 1, s * 2 + 1);
      r(steel, x - s + 2, y - s + 2, s * 2 - 3, s * 2 - 3);
      r(chrome, x - 1, y - 2, 2, 3);
    };
    const plate = (pts, col = p.mid) => {
      poly(ink, pts);
      const cx = pts.reduce((a, b) => a + b[0], 0) / pts.length,
        cy = pts.reduce((a, b) => a + b[1], 0) / pts.length;
      poly(
        col,
        pts.map(([x, y]) => [x + (cx - x) * 0.1, y + (cy - y) * 0.1]),
      );
      // Pixel-scale material texture, clipped to each separate armor plate.
      c.save();
      c.beginPath();
      pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath();
      c.clip();
      const xs = pts.map((a) => a[0]),
        ys = pts.map((a) => a[1]),
        left = Math.min(...xs),
        top = Math.min(...ys),
        width = Math.max(...xs) - left,
        height = Math.max(...ys) - top;
      poly("#171c1929", [
        [cx, cy],
        [left + width, top],
        [left + width, top + height],
        [left, top + height],
      ]);
      for (let i = 0; i < Math.min(30, (width * height) / 55); i++) {
        const x = left + ((i * 17 + Math.abs(top) * 3) % Math.max(1, width)),
          y = top + ((i * 23 + Math.abs(left) * 2) % Math.max(1, height));
        r(i % 3 ? "#181d192b" : "#f7e1ae55", x, y, 1 + (i % 3), 1);
      }
      c.restore();
      ln(p.light, pts[0][0] + 2, pts[0][1] + 2, pts[1][0] - 2, pts[1][1] + 2);
      pts
        .slice(0, 3)
        .forEach(([x, y]) =>
          r(ink, x + (cx - x) * 0.2, y + (cy - y) * 0.2, 2, 2),
        );
    };
    const piston = (x, y, xx, yy) => {
      ln(ink, x, y, xx, yy, 6);
      ln(steel, x, y, xx, yy, 4);
      ln(chrome, x, y, xx, yy, 1);
      joint(x, y, 3);
    };
    const vents = (x, y, n = 4) => {
      for (let i = 0; i < n; i++) {
        r(ink, x, y + i * 4, 12, 2);
        r("#9c8a65", x, y + i * 4 + 2, 9, 1);
      }
    };
    const chip = (x, y) => {
      r("#ccbfa0", x, y, 4, 1);
      r("#3a3429", x + 1, y + 1, 2, 1);
    };
    const eye = (x, y, w = 8) => {
      r(ink, x - 2, y - 2, w + 4, 6);
      r(p.color, x, y, w, 2);
      r(p.light, x + w - 3, y, 3, 1);
    };
    return { r, poly, ln, joint, plate, piston, vents, chip, eye };
  }
  function kestrel(d, f, t) {
    const { r, poly, ln, joint, plate, piston, vents, chip, eye } = d,
      p = f.mech;
    const stride = f.moving ? Math.sin(t * 16) * 11 : 0;
    // Exposed reverse-knee legs, separated pelvis, forward racing posture.
    for (const [x, a] of [
      [-15, stride],
      [9, -stride],
    ]) {
      piston(x, -48, x - 13 + a, -25);
      joint(x, -48, 6);
      plate(
        [
          [x - 8, -51],
          [x + 4, -50],
          [x - 5 + a, -24],
          [x - 18 + a, -25],
        ],
        p.dark,
      );
      joint(x - 10 + a, -24, 5);
      piston(x - 10 + a, -22, x + 2 - a * 0.3, -8);
      plate(
        [
          [x - 13 + a, -22],
          [x - 5 + a, -21],
          [x + 9 - a * 0.3, -5],
          [x - 1 - a * 0.3, -4],
        ],
        p.mid,
      );
      plate(
        [
          [x - 3 - a * 0.3, -8],
          [x + 11 - a * 0.3, -9],
          [x + 22 - a * 0.3, -2],
          [x - 7 - a * 0.3, 0],
        ],
        p.dark,
      );
    }
    poly("#843e2b", [
      [-18, -94],
      [-54 - Math.sin(t * 9) * 5, -77],
      [-42, -72],
      [-69, -58],
      [-28, -66],
      [-6, -86],
    ]);
    ln("#c37a4a", -21, -87, -49, -74, 2);
    plate([
      [-24, -91],
      [-8, -102],
      [17, -89],
      [20, -62],
      [-2, -48],
      [-23, -60],
    ]);
    plate(
      [
        [-25, -91],
        [-5, -96],
        [10, -85],
        [-10, -74],
        [-29, -76],
      ],
      p.color,
    );
    vents(-20, -73, 4);
    piston(-7, -66, 5, -46);
    r(ink, -2, -80, 16, 10);
    eye(2, -77, 9);
    plate(
      [
        [-31, -105],
        [-38, -111],
        [-31, -73],
        [-23, -71],
      ],
      p.dark,
    );
    plate(
      [
        [-12, -108],
        [0, -123],
        [17, -119],
        [29, -107],
        [10, -101],
        [-10, -98],
      ],
      p.mid,
    );
    poly(p.light, [
      [-2, -119],
      [13, -116],
      [21, -109],
      [4, -112],
    ]);
    eye(11, -109, 13);
    ln(ink, -5, -122, -14, -141, 3);
    ln(p.color, -5, -123, -12, -139);
    plate(
      [
        [8, -93],
        [28, -91],
        [34, -79],
        [17, -72],
      ],
      p.mid,
    );
    joint(24, -70);
    piston(24, -69, 29, -48);
    plate(
      [
        [22, -61],
        [36, -62],
        [43, -48],
        [29, -40],
      ],
      p.dark,
    );
    const a =
      f.attackPhase === "windup"
        ? -12
        : f.attackPhase === "active"
          ? 32
          : f.attackPhase === "recovery"
            ? 12
            : 0;
    cWeapon();
    function cWeapon() {
      ln(ink, 35, -45, 49 + a, -72, 6);
      ln(chrome, 35, -45, 49 + a, -72, 2);
      poly(ink, [
        [42 + a, -67],
        [53 + a, -70],
        [70 + a, -136],
        [61 + a, -125],
      ]);
      poly("#bdbba2", [
        [47 + a, -69],
        [52 + a, -72],
        [68 + a, -133],
        [60 + a, -115],
      ]);
      ln(p.light, 51 + a, -74, 67 + a, -130);
      ln(p.color, 46 + a, -71, 62 + a, -120, 2);
      ln(ink, 38 + a, -68, 58 + a, -62, 4);
    }
    r(ink, 32, -63, 28, 7);
    r(steel, 35, -62, 22, 4);
    eye(52, -62, 7);
    chip(-17, -86);
    chip(17, -87);
    chip(-4, -115);
  }
  function hound(d, f, t) {
    const { r, poly, ln, joint, plate, piston, vents, chip, eye } = d,
      p = f.mech;
    // Wide tracked siege platform; the turret replaces the head and shoulders.
    plate(
      [
        [-61, -30],
        [43, -35],
        [61, -22],
        [55, -3],
        [-54, 0],
        [-66, -10],
      ],
      ink,
    );
    r("#72614a", -53, -26, 103, 20);
    for (let i = 0; i < 7; i++) {
      joint(-44 + i * 14, -15, 8);
      r("#9a8b6b", -47 + i * 14, -19, 5, 3);
    }
    for (let i = 0; i < 19; i++) {
      let x = -58 + i * 6 + (f.moving ? Math.floor(t * 30) % 6 : 0);
      r(ink, x, -30, 4, 5);
      r(chrome, x, -29, 3, 1);
      r(ink, x, -4, 4, 4);
    }
    plate(
      [
        [-56, -38],
        [28, -43],
        [54, -31],
        [49, -22],
        [-59, -22],
      ],
      p.mid,
    );
    for (let i = 0; i < 6; i++) {
      r(ink, -48 + i * 15, -35, 10, 6);
      r(p.light, -47 + i * 15, -35, 8, 1);
    }
    piston(-42, -40, -33, -68);
    piston(25, -37, 16, -67);
    plate(
      [
        [-43, -74],
        [-26, -90],
        [12, -92],
        [40, -75],
        [32, -44],
        [-37, -43],
      ],
      p.mid,
    );
    poly(p.color, [
      [-39, -72],
      [-25, -85],
      [9, -87],
      [30, -75],
      [19, -65],
      [-31, -61],
    ]);
    vents(-30, -61, 4);
    r(ink, -3, -76, 17, 12);
    eye(0, -72, 12);
    // Riveted cannon barrel, recoil sleeve and muzzle brake.
    plate(
      [
        [18, -80],
        [67, -77],
        [67, -64],
        [20, -62],
      ],
      steel,
    );
    r(ink, 58, -79, 25, 18);
    r(p.dark, 60, -76, 23, 12);
    r(chrome, 61, -76, 20, 2);
    r(ink, 80, -82, 13, 22);
    r(p.mid, 82, -80, 9, 18);
    r(ink, 87, -77, 4, 10);
    for (let i = 0; i < 4; i++) r(ink, 27 + i * 7, -78, 2, 14);
    plate(
      [
        [-47, -80],
        [-47, -113],
        [-20, -120],
        [-11, -105],
        [-18, -78],
      ],
      p.dark,
    );
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 2; j++) {
        r(ink, -41 + j * 11, -107 + i * 9, 8, 7);
        r("#b76940", -39 + j * 11, -105 + i * 9, 4, 3);
      }
    r(ink, 2, -108, 8, 19);
    r(steel, 3, -107, 5, 16);
    r(ink, 4, -113, 17, 5);
    eye(11, -112, 7);
    for (const x of [-56, -50]) {
      r(ink, x, -93, 4, 50);
      r(chrome, x, -93, 1, 40);
    }
    for (let i = 0; i < 8; i++) chip(-32 + i * 8, -52 - (i % 3) * 14);
    if (f.moving) {
      poly("#ad805266", [
        [-55, -6],
        [-92, -13],
        [-80, 0],
        [-52, 0],
      ]);
    }
  }
  function wraith(d, f, t) {
    const { r, poly, ln, joint, plate, piston, chip, eye } = d,
      p = f.mech;
    // Suspended reactor, crescent manipulators and dangling conductive tendrils.
    const hover = Math.sin(t * 3) * 3;
    for (let i = 0; i < 5; i++) {
      const x = -17 + i * 8,
        sway = Math.sin(t * 4 + i) * 8;
      piston(x, -37, x + sway, -23);
      ln(ink, x + sway, -23, x - sway, -9 - (i % 2) * 6, 3);
      ln(p.color, x + sway, -23, x - sway, -9 - (i % 2) * 6);
      r(p.light, x - sway, -10 - (i % 2) * 6, 2, 3);
    }
    for (const side of [-1, 1]) {
      const pts = [
        [side * 19, -117],
        [side * 40, -130],
        [side * 62, -110],
        [side * 65, -68],
        [side * 45, -38],
        [side * 27, -32],
        [side * 42, -58],
        [side * 43, -91],
      ];
      plate(pts, p.dark);
      ln(p.mid, side * 39, -121, side * 55, -105, 4);
      ln(p.light, side * 57, -103, side * 59, -74, 2);
      ln(p.color, side * 59, -74, side * 43, -49, 2);
      for (let i = 0; i < 4; i++) joint(side * (44 + i * 4), -104 + i * 11, 3);
    }
    plate(
      [
        [-18, -107],
        [6, -118],
        [24, -98],
        [18, -53],
        [1, -34],
        [-20, -54],
        [-28, -84],
      ],
      p.mid,
    );
    poly(p.dark, [
      [-15, -102],
      [5, -110],
      [17, -94],
      [9, -68],
      [-15, -64],
      [-23, -84],
    ]);
    joint(-1, -83, 15);
    r(ink, -10, -94, 19, 23);
    poly(p.color, [
      [0, -98],
      [10, -84],
      [0, -66],
      [-10, -82],
    ]);
    poly(p.light, [
      [0, -94],
      [4, -82],
      [0, -72],
      [-3, -82],
    ]);
    plate(
      [
        [-12, -125],
        [5, -133],
        [21, -118],
        [7, -106],
        [-10, -109],
      ],
      p.dark,
    );
    eye(3, -117, 10);
    for (let i = 0; i < 6; i++) {
      const a = t * 0.8 + (i * Math.PI) / 3,
        x = Math.cos(a) * 34,
        y = -83 + Math.sin(a) * 40 + hover;
      r(ink, x - 3, y - 3, 7, 7);
      r(p.color, x - 1, y - 2, 3, 4);
    }
    plate(
      [
        [-23, -59],
        [-6, -62],
        [-9, -40],
        [-24, -28],
      ],
      p.dark,
    );
    chip(-15, -103);
    chip(8, -123);
  }
  function seraph(d, f, t) {
    const { r, poly, ln, joint, plate, piston, vents, chip, eye } = d,
      p = f.mech;
    // Tall avian skeleton and six individually hinged metal flight feathers.
    for (const side of [-1, 1]) {
      piston(side * 10, -88, side * 37, -121);
      for (let i = 0; i < 3; i++) {
        const x = side * (32 + i * 12),
          y = -127 + i * 13;
        plate(
          [
            [side * 18, -85 + i * 5],
            [x, y],
            [x + side * 19, y - 13],
            [side * (36 + i * 5), -66 + i * 7],
          ],
          i % 2 ? p.mid : p.light,
        );
        ln(p.dark, x, y + 3, side * (31 + i * 5), -75 + i * 7, 2);
        ln(p.color, x + side * 8, y - 4, side * (37 + i * 5), -74 + i * 7);
      }
    }
    const stride = f.moving ? Math.sin(t * 13) * 8 : 0;
    for (const [x, s] of [
      [-12, stride],
      [10, -stride],
    ]) {
      joint(x, -52);
      piston(x, -51, x + s, -28);
      plate(
        [
          [x - 6, -51],
          [x + 7, -51],
          [x + s + 4, -29],
          [x + s - 6, -27],
        ],
        p.light,
      );
      joint(x + s, -26, 4);
      piston(x + s, -23, x - s / 2, -5);
      plate(
        [
          [x + s - 4, -22],
          [x + s + 5, -23],
          [x - s / 2 + 5, -3],
          [x - s / 2 - 4, -2],
        ],
        p.mid,
      );
      ln(ink, x - s / 2, -3, x - s / 2 + 16, -1, 4);
    }
    plate(
      [
        [-16, -101],
        [4, -108],
        [20, -91],
        [12, -65],
        [0, -52],
        [-14, -65],
      ],
      p.light,
    );
    poly(p.mid, [
      [-12, -97],
      [0, -101],
      [9, -89],
      [2, -74],
      [-9, -72],
    ]);
    eye(2, -90, 7);
    vents(-11, -77, 3);
    plate(
      [
        [-10, -120],
        [-1, -138],
        [11, -132],
        [24, -116],
        [8, -108],
        [-9, -110],
      ],
      p.light,
    );
    poly(p.dark, [
      [3, -127],
      [21, -116],
      [8, -115],
      [-1, -120],
    ]);
    eye(8, -120, 9);
    ln(p.mid, -2, -136, -11, -150, 3);
    joint(18, -87);
    piston(18, -85, 31, -62);
    joint(32, -61);
    ln(chrome, 32, -61, 45, -65, 4);
    const lean =
      f.attackPhase === "windup"
        ? -15
        : f.attackPhase === "active"
          ? 43
          : f.attackPhase === "recovery"
            ? 17
            : 0;
    ln(ink, 36, -13, 59 + lean, -155, 6);
    ln(chrome, 37, -14, 60 + lean, -155, 2);
    poly(p.light, [
      [53 + lean, -141],
      [60 + lean, -174],
      [68 + lean, -142],
      [60 + lean, -151],
    ]);
    ln(p.color, 60 + lean, -169, 60 + lean, -146, 2);
    chip(-8, -96);
    chip(2, -131);
  }
  function boreal(d, f, t) {
    const { r, poly, ln, joint, plate, piston, vents, chip, eye } = d,
      p = f.mech;
    const stride = f.moving ? Math.sin(t * 10) * 5 : 0;
    for (const [x, s] of [
      [-29, stride],
      [9, -stride],
    ]) {
      piston(x, -42, x + s, -14);
      plate(
        [
          [x - 10, -39],
          [x + 16, -40],
          [x + 19 + s, -12],
          [x - 12 + s, -9],
        ],
        p.dark,
      );
      plate(
        [
          [x - 14 + s, -13],
          [x + 20 + s, -15],
          [x + 26 + s, -3],
          [x - 18 + s, 0],
        ],
        p.mid,
      );
      r(chrome, x - 9 + s, -10, 21, 2);
      r(ink, x + 1 + s, -7, 2, 6);
    }
    plate(
      [
        [-43, -91],
        [-15, -107],
        [28, -98],
        [40, -65],
        [24, -38],
        [-32, -38],
        [-47, -58],
      ],
      p.mid,
    );
    plate(
      [
        [-43, -91],
        [-19, -99],
        [-12, -75],
        [-47, -71],
      ],
      p.dark,
    );
    for (let i = 0; i < 3; i++) {
      r(ink, -42, -90 + i * 6, 23, 3);
      r(chrome, -40, -89 + i * 6, 18, 1);
    }
    vents(-21, -67, 5);
    r(ink, -4, -81, 19, 16);
    eye(0, -77, 11);
    plate(
      [
        [-10, -116],
        [13, -119],
        [26, -107],
        [18, -93],
        [-12, -96],
      ],
      p.dark,
    );
    r(steel, -5, -112, 23, 8);
    eye(5, -108, 12);
    r(ink, -32, -116, 8, 22);
    r(chrome, -30, -113, 2, 18);
    plate(
      [
        [-57, -86],
        [-37, -88],
        [-32, -64],
        [-41, -48],
        [-61, -57],
      ],
      p.mid,
    );
    piston(-47, -53, -45, -32);
    joint(-45, -31, 7);
    r(ink, -59, -30, 26, 10);
    // Asymmetric salvaged blast door shield, larger than the torso.
    const a = f.guard
      ? 7
      : f.attackPhase === "windup"
        ? -6
        : f.attackPhase === "active"
          ? 24
          : 0;
    plate(
      [
        [21 + a, -110],
        [58 + a, -101],
        [69 + a, -81],
        [63 + a, -12],
        [40 + a, -5],
        [24 + a, -28],
      ],
      p.dark,
    );
    plate(
      [
        [28 + a, -102],
        [53 + a, -94],
        [59 + a, -78],
        [54 + a, -23],
        [40 + a, -15],
        [30 + a, -31],
      ],
      p.mid,
    );
    r(chrome, 35 + a, -94, 5, 62);
    r(ink, 44 + a, -86, 10, 32);
    r(p.color, 46 + a, -83, 4, 24);
    r(p.light, 46 + a, -83, 2, 18);
    for (let i = 0; i < 4; i++) {
      ln(ink, 30 + a, -69 + i * 12, 57 + a, -62 + i * 12, 3);
      chip(33 + a, -71 + i * 12);
    }
    for (const y of [-90, -28]) joint(56 + a, y, 3);
    chip(-26, -94);
    chip(-7, -113);
    chip(17, -88);
  }
  const drawers = { kestrel, hound, wraith, seraph, boreal };
  function draw(c, f, time = 0, scale = 1) {
    c.save();
    c.translate(Math.round(f.x), Math.round(f.y));
    c.scale(f.facing * scale, scale);
    const attack = f.attackPhase || "idle";
    const heavy = ["hound", "boreal"].includes(f.mech.key);
    if (attack === "windup") c.rotate(heavy ? -0.025 : -0.075);
    else if (attack === "active") {
      c.translate(heavy ? 3 : 9, 0);
      c.rotate(heavy ? 0.02 : 0.09);
    } else if (f.dash > 0 && !heavy)
      c.rotate(0.12 * Math.sign(f.dashDir * f.facing));
    if (f.stagger > 0) {
      c.translate(-5, 0);
      c.rotate(-0.09);
    }
    if (f.crouch) c.scale(1.08, 0.48);
    c.translate(
      0,
      f.mech.key === "wraith"
        ? Math.round(Math.sin(time * 3) * 3)
        : f.moving
          ? 0
          : Math.round(Math.sin(time * 2) * 0.7),
    );
    const d = painter(c, f.mech);
    drawers[f.mech.key](d, f, time);
    if (f.dash > 0 || !f.grounded) {
      d.poly(f.mech.color, [
        [-26, -37],
        [-36, -32],
        [-51 - Math.sin(time * 41) * 8, -19],
        [-31, -24],
      ]);
    }
    if (attack === "active") {
      const reverse = f.combo === 2 ? -1 : 1;
      for (let trail = 0; trail < 3; trail++) {
        c.strokeStyle = trail === 0 ? f.mech.light : f.mech.color;
        c.lineWidth = trail === 0 ? (f.combo === 3 ? 5 : 3) : 1;
        c.globalAlpha = 0.9 - trail * 0.25;
        c.beginPath();
        c.ellipse(
          9,
          -57,
          f.mech.range * (0.85 - trail * 0.08),
          60 - trail * 4,
          reverse * -0.25,
          -1.4,
          1.15,
        );
        c.stroke();
      }
      c.globalAlpha = 1;
    } else if (attack === "windup") {
      // A silhouette cue plus a shape cue; readability does not depend on hue.
      d.poly("#fff0c5", [
        [0, -160],
        [5, -151],
        [0, -142],
        [-5, -151],
      ]);
      d.r("#4b332d", -1, -154, 2, 7);
    }
    if (f.riposte > 0) {
      d.ln(f.mech.light, 26, -85, 40, -99, 2);
      d.ln(f.mech.light, 40, -99, 42, -110, 2);
    }
    if (f.guard) {
      c.strokeStyle = f.mech.color;
      c.lineWidth = 2;
      c.beginPath();
      c.ellipse(51, -63, 20, 58, 0, -1.4, 1.4);
      c.stroke();
      if (f.parryWindow > 0) {
        c.strokeStyle = "#fff1c6";
        c.lineWidth = 3;
        c.strokeRect(43, -110, 8, 91);
      }
    }
    if (f.flash > 0) {
      c.globalAlpha = 0.5;
      d.r("#fff2d6", -20, -90, 37, 45);
      c.globalAlpha = 1;
    }
    if (f.hp <= 0) {
      c.globalAlpha = 0.55;
      d.r("#241c17", -58, -138, 119, 138);
    }
    if (f.hp > 0 && f.hp / f.mech.hp < 0.35) {
      for (let i = 0; i < 3; i++) {
        const rise = (time * 24 + i * 13) % 42;
        d.r("#272b2b", -10 + i * 9, -93 - rise, 4 + i, 4 + i);
        d.r("#f0bd7a", -4 + i * 7, -86 - ((time * 33 + i * 11) % 19), 1, 2);
      }
    }
    c.restore();
  }
  function background(c, theme = "dunes") {
    const palettes = {
        dunes: [
          "#36494c",
          "#a8a383",
          "#e8c991",
          "#818674",
          "#52625b",
          "#303e3c",
        ],
        rust: [
          "#372f3b",
          "#98654f",
          "#dea373",
          "#796252",
          "#584d46",
          "#302f32",
        ],
        ash: ["#2e424b", "#8a9e97", "#c8d1b7", "#6f857e", "#455f5b", "#293d3d"],
      },
      p = palettes[theme] || palettes.dunes,
      d = painter(c, { mid: p[4], light: p[2], color: p[1] }),
      { r, poly, ln } = d;
    const g = c.createLinearGradient(0, 0, 0, 348);
    g.addColorStop(0, p[0]);
    g.addColorStop(0.7, p[1]);
    g.addColorStop(1, p[2]);
    c.fillStyle = g;
    c.fillRect(0, 0, 960, 420);
    c.fillStyle = p[2];
    c.beginPath();
    c.arc(725, 84, 36, 0, 7);
    c.fill();
    // Broken cloud bands: native pixels, coherent rim light and atmospheric depth.
    c.globalAlpha = 0.22;
    for (let i = 0; i < 34; i++) {
      const x = (i * 137) % 960,
        y = 23 + ((i * 29) % 130);
      r(i % 3 ? p[2] : p[0], x, y, 22 + ((i * 17) % 97), 1 + (i % 3));
      r(p[2], x + 8, y + 4, 14 + (i % 25), 1);
    }
    c.globalAlpha = 1;
    // Wind-cut horizon, collapsed motorway and weathered industrial silhouettes.
    for (let layer = 0; layer < 3; layer++) {
      const pts = [[0, 348]];
      for (let x = 0; x <= 1000; x += 40)
        pts.push([
          x,
          205 +
            layer * 38 +
            Math.sin(x * 0.011 + layer) * 19 +
            Math.sin(x * 0.037) * 7,
        ]);
      pts.push([960, 348]);
      poly([p[3], p[4], p[5]][layer], pts);
    }
    c.globalAlpha = 0.58;
    if (theme === "dunes") {
      for (let i = 0; i < 12; i++) {
        const x = 35 + i * 77,
          y = 136 + ((i * 41) % 82);
        r(p[3], x, y, 25 + (i % 3) * 15, 126);
        r(p[2], x + 2, y + 4, 2, 80);
        poly(p[1], [
          [x + 4, y],
          [x + 13, y],
          [x + 10, y + 9],
          [x + 7, y + 5],
        ]);
        for (let j = 0; j < 7; j++) {
          r(p[0], x + 8, y + 14 + j * 12, 4, 6);
          r(p[0], x + 18, y + 14 + j * 12, 3, 6);
        }
      }
      poly(p[4], [
        [0, 216],
        [240, 196],
        [361, 218],
        [361, 230],
        [236, 210],
        [0, 230],
      ]);
      for (const x of [65, 179, 287])
        poly(p[4], [
          [x, 217],
          [x + 16, 216],
          [x + 9, 300],
          [x - 1, 300],
        ]);
      // Half-buried transport fuselage, cockpit glass, torn ribs.
      poly(p[4], [
        [427, 284],
        [447, 228],
        [569, 194],
        [636, 207],
        [695, 268],
        [678, 303],
      ]);
      poly(p[0], [
        [454, 229],
        [568, 205],
        [605, 214],
        [579, 239],
        [448, 263],
      ]);
      poly(p[2], [
        [592, 214],
        [621, 223],
        [649, 259],
        [604, 247],
      ]);
      for (let i = 0; i < 9; i++)
        ln(p[5], 460 + i * 23, 232 - i * 2, 457 + i * 23, 285, 4);
      poly(p[3], [
        [418, 298],
        [482, 274],
        [573, 287],
        [681, 278],
        [740, 311],
      ]);
    } else if (theme === "rust") {
      for (let i = 0; i < 6; i++) {
        const x = 70 + i * 150;
        r(p[4], x, 96 + (i % 3) * 20, 15, 201);
        r(p[2], x + 2, 98 + (i % 3) * 20, 2, 144);
        r(p[4], x - 8, 92 + (i % 3) * 20, 31, 6);
        for (let j = 0; j < 8; j++) r(p[0], x - 2, 113 + j * 20, 20, 3);
      }
      for (const x of [215, 634]) {
        ln(p[4], x, 73, x, 281, 7);
        ln(p[4], x - 109, 105, x + 92, 105, 6);
        ln(p[4], x, 73, x + 92, 105, 2);
        ln(p[4], x, 73, x - 109, 105, 2);
        ln(p[4], x - 80, 106, x - 80, 203, 2);
      }
      for (let i = 0; i < 7; i++) {
        const x = i * 161 - 20,
          y = 247 + (i % 2) * 19;
        poly(p[4], [
          [x, y],
          [x + 91, y - 17],
          [x + 122, y + 12],
          [x + 118, y + 55],
          [x, y + 55],
        ]);
        for (let j = 0; j < 7; j++) r(p[0], x + 8 + j * 14, y + 4, 3, 38);
      }
    } else {
      for (let i = 0; i < 9; i++) {
        const x = i * 120 + 30,
          y = 139 + ((i * 37) % 83);
        poly(p[3], [
          [x, y],
          [x + 26, y - 11],
          [x + 50, y + 12],
          [x + 47, 299],
          [x, 299],
        ]);
        for (let j = 0; j < 8; j++) {
          r(p[4], x + 8, y + 18 + j * 16, 23, 5);
          r(p[2], x + 7, y + 17 + j * 16, 3, 6);
        }
      }
      for (const x of [175, 749]) {
        ln(p[4], x, 171, x, 296, 5);
        ln(p[4], x, 194, x - 24, 157, 4);
        ln(p[4], x, 224, x + 31, 187, 4);
      }
      poly(p[4], [
        [350, 279],
        [376, 242],
        [521, 241],
        [575, 281],
        [554, 301],
        [354, 301],
      ]);
      r(p[2], 384, 245, 123, 3);
      for (let i = 0; i < 6; i++) r(p[0], 391 + i * 20, 254, 12, 15);
    }
    // The relay, furnace and evacuation gate tie the terrain to the operation.
    c.globalAlpha = 0.8;
    if (theme === "dunes") {
      r(p[5], 395, 156, 12, 150);
      r(p[4], 390, 143, 23, 18);
      ln(p[3], 401, 114, 401, 151, 3);
      ln(p[4], 361, 117, 437, 165, 4);
      ln(p[4], 370, 111, 431, 157, 2);
      ln(p[3], 364, 116, 395, 106, 2);
      ln(p[3], 395, 106, 437, 164, 2);
      for (let y = 169; y < 298; y += 18) {
        ln(p[3], 395, y, 407, y + 13);
        r(p[2], 397, y, 2, 3);
      }
      r("#ecc37b", 398, 120, 5, 4);
      poly(p[4], [
        [368, 305],
        [388, 271],
        [419, 273],
        [442, 307],
      ]);
    } else if (theme === "rust") {
      poly(p[4], [
        [367, 297],
        [377, 139],
        [421, 111],
        [528, 111],
        [557, 149],
        [563, 298],
      ]);
      poly(p[5], [
        [394, 288],
        [400, 162],
        [426, 145],
        [515, 145],
        [532, 166],
        [536, 288],
      ]);
      r("#a56d46", 418, 168, 90, 106);
      r("#d39862", 423, 173, 80, 5);
      for (let x = 426; x < 508; x += 14) {
        r(p[5], x, 169, 6, 108);
        r(p[3], x - 1, 169, 1, 108);
      }
      for (let y = 185; y < 274; y += 24) r(p[4], 412, y, 101, 5);
      ln(p[2], 422, 112, 524, 112, 2);
      r(p[5], 439, 119, 62, 13);
      for (let x = 444; x < 497; x += 11) r(p[1], x, 123, 6, 5);
    } else {
      for (const x of [307, 596]) {
        poly(p[4], [
          [x, 309],
          [x + 10, 124],
          [x + 42, 101],
          [x + 70, 127],
          [x + 66, 309],
        ]);
        r(p[5], x + 21, 156, 23, 140);
        r(p[2], x + 13, 133, 3, 133);
        for (let y = 161; y < 290; y += 20) r(p[3], x + 23, y, 19, 3);
        r("#c5c89c", x + 24, 145, 17, 3);
      }
      poly(p[4], [
        [348, 114],
        [378, 91],
        [596, 91],
        [620, 112],
        [610, 136],
        [355, 136],
      ]);
      r(p[5], 387, 106, 199, 18);
      for (let x = 400; x < 583; x += 31) r(p[3], x, 110, 18, 6);
      ln(p[2], 378, 91, 596, 91, 2);
      ln(p[5], 475, 137, 481, 224, 2);
      r(p[4], 467, 223, 28, 30);
      r(p[2], 470, 226, 2, 23);
    }
    c.globalAlpha = 1;
    // Foreground salvage: overturned bogies, pipe bundles and fractured concrete.
    for (const x of [22, 865]) {
      poly(p[5], [
        [x, 308],
        [x + 19, 283],
        [x + 65, 280],
        [x + 86, 311],
        [x + 72, 331],
        [x + 3, 330],
      ]);
      poly(p[4], [
        [x + 20, 286],
        [x + 62, 284],
        [x + 76, 307],
        [x + 9, 306],
      ]);
      for (let i = 0; i < 4; i++) {
        r(ink, x + 15 + i * 16, 312, 12, 12);
        r(p[3], x + 18 + i * 16, 315, 6, 6);
        r(p[1], x + 20 + i * 16, 316, 2, 2);
      }
      for (let i = 0; i < 6; i++) {
        r(p[3], x + 21 + i * 7, 290, 3, 11);
        r(p[0], x + 22 + i * 7, 290, 1, 10);
      }
      ln(p[2], x + 20, 284, x + 63, 282);
    }
    for (let i = 0; i < 65; i++) {
      const x = (i * 137) % 960,
        y = 305 + ((i * 19) % 37);
      poly(i % 2 ? p[4] : p[3], [
        [x, y],
        [x + 3 + (i % 5), y - 3 - (i % 7)],
        [x + 10 + (i % 7), y - 1],
        [x + 12, y + 4],
      ]);
      ln(p[1], x + 3, y - 3 - (i % 7), x + 8, y - 2);
    }
    // Flat readable combat shelf; fine deterministic gravel, seams and debris.
    r(p[4], 0, 319, 960, 101);
    r(p[2], 0, 346, 960, 2);
    r(p[5], 0, 348, 960, 72);
    for (let i = 0; i < 600; i++) {
      const x = (i * 173) % 960,
        y = 321 + ((i * 37) % 98);
      r(i % 3 ? p[3] : p[1], x, y, 1 + (i % 4), 1);
    }
    for (let i = 0; i < 16; i++) {
      let x = i * 71 - 18;
      ln(p[0], x, 358, x + 45, 368);
      ln(p[0], x + 45, 368, x + 58, 420);
      r(p[4], x + 7, 354, 18, 3);
    }
    for (const x of [88, 804]) {
      r(ink, x, 293, 5, 53);
      r(p[2], x + 1, 294, 1, 44);
      r(p[5], x - 17, 295, 41, 21);
      r("#b78c51", x - 15, 297, 37, 16);
      for (let i = 0; i < 4; i++)
        poly(ink, [
          [x - 13 + i * 10, 298],
          [x - 8 + i * 10, 298],
          [x - 14 + i * 10, 312],
          [x - 19 + i * 10, 312],
        ]);
    }
  }
  root.MechChassis = { draw, background };
})(globalThis);
