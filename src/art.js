/* IRON VEIL · Original procedural pixel artwork © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const ink = "#091722";
  function rect(c, color, x, y, w, h, alpha = 1) {
    c.save();
    c.globalAlpha *= alpha;
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));
    c.restore();
  }
  function poly(c, color, points, alpha = 1) {
    c.save();
    c.globalAlpha *= alpha;
    c.fillStyle = color;
    c.beginPath();
    points.forEach(([x, y], i) =>
      i
        ? c.lineTo(Math.round(x), Math.round(y))
        : c.moveTo(Math.round(x), Math.round(y)),
    );
    c.closePath();
    c.fill();
    c.restore();
  }
  function line(c, color, x, y, xx, yy, width = 1, alpha = 1) {
    c.save();
    c.globalAlpha *= alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(Math.round(x), Math.round(y));
    c.lineTo(Math.round(xx), Math.round(yy));
    c.stroke();
    c.restore();
  }
  function glow(c, x, y, r, color, alpha = 0.2) {
    c.save();
    c.globalAlpha *= alpha;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
    c.restore();
  }
  function ring(c, x, y, r, color, width = 1, alpha = 1) {
    c.save();
    c.globalAlpha *= alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), 0, Math.PI * 2);
    c.stroke();
    c.restore();
  }
  function background(c) {
    const gradient = c.createLinearGradient(0, 0, 0, 420);
    gradient.addColorStop(0, "#081221");
    gradient.addColorStop(0.55, "#172b3b");
    gradient.addColorStop(1, "#16353a");
    c.fillStyle = gradient;
    c.fillRect(0, 0, 960, 420);
    glow(c, 515, 130, 230, "#3e7b85", 0.22);
    rect(c, "#74898b", 695, 42, 30, 31, 0.3);
    rect(c, "#aec1b8", 701, 43, 23, 24, 0.2);
    // Distant cathedral-factory skyline.
    for (let i = 0; i < 38; i++) {
      const x = i * 29 - 12,
        h = 36 + ((i * 43) % 108),
        y = 265 - h;
      rect(c, "#112332", x, y, 20 + (i % 13), h);
      poly(c, "#112332", [
        [x - 3, y],
        [x + 10, y - 20 - (i % 17)],
        [x + 25, y],
      ]);
      line(c, "#29404b", x + 3, y + 5, x + 3, 261);
      for (let j = 0; j < 6; j++)
        rect(
          c,
          j % 3 ? "#526a6c" : "#9a8270",
          x + 8,
          y + 14 + j * 13,
          2,
          5,
          0.45,
        );
    }
    // Broken gothic arcade, individually shaded masonry.
    for (const x of [-100, 105, 310, 515, 720, 925]) {
      poly(c, "#0d202d", [
        [x, 0],
        [x + 35, 0],
        [x + 35, 185],
        [x + 103, 130],
        [x + 170, 185],
        [x + 170, 0],
        [x + 203, 0],
        [x + 203, 302],
        [x + 166, 302],
        [x + 166, 220],
        [x + 145, 187],
        [x + 104, 152],
        [x + 60, 191],
        [x + 37, 222],
        [x + 37, 302],
        [x, 302],
      ]);
      line(c, "#31464c", x + 38, 215, x + 104, 149, 3);
      line(c, "#263e46", x + 104, 149, x + 167, 210, 3);
      for (let y = 12; y < 300; y += 22) {
        rect(c, "#283c45", x + 2, y, 29, 2, 0.6);
        rect(c, "#091b25", x + 4, y + 3, 3, 17);
        rect(c, "#354950", x + 26, y + 5, 3, 15, 0.45);
      }
      rect(c, "#2b464c", x - 4, 292, 44, 7);
      rect(c, "#071823", x - 8, 302, 52, 29);
    }
    // Central abandoned reactor, copper fittings and cable bundles.
    rect(c, "#071820", 426, 164, 105, 155);
    rect(c, "#2c5056", 433, 169, 91, 138);
    rect(c, "#0b202b", 441, 176, 75, 123);
    for (let i = 0; i < 9; i++) {
      rect(c, "#39646b", 447 + i * 7, 185, 2, 100, 0.7);
      rect(c, "#69b6ad", 448 + i * 7, 190, 1, 91, 0.3);
    }
    glow(c, 481, 240, 115, "#6ee4cf", 0.16);
    for (let y = 195; y < 292; y += 21) {
      rect(c, "#243f48", 438, y, 81, 7);
      rect(c, "#86c0af", 440, y, 77, 1, 0.7);
    }
    rect(c, "#a78661", 422, 169, 8, 133);
    rect(c, "#584f43", 420, 164, 14, 8);
    for (const x of [62, 81, 827, 844, 861]) {
      rect(c, "#081a22", x, 140, 10, 181);
      rect(c, "#325057", x + 2, 144, 3, 176);
      for (let y = 150; y < 320; y += 38)
        rect(c, "#5b6863", x - 2, y, 13, 3, 0.6);
    }
    for (let j = 0; j < 4; j++) {
      c.strokeStyle = j % 2 ? "#081820" : "#324249";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(0, 42 + j * 6);
      c.bezierCurveTo(240, 190 + j * 5, 430, 20, 655, 58 + j * 6);
      c.stroke();
    }
    // Magenta furnace doors and amber warning lamps counterpoint cool shadows.
    for (const x of [183, 771]) {
      rect(c, "#0b1925", x - 17, 238, 35, 77);
      rect(c, "#5f3344", x - 12, 246, 25, 64);
      rect(c, "#ad5361", x - 9, 250, 19, 59, 0.6);
      for (let y = 257; y < 308; y += 11) rect(c, "#222332", x - 13, y, 29, 5);
      glow(c, x, 278, 95, "#da5d78", 0.18);
    }
    for (const x of [36, 277, 654, 915]) {
      rect(c, "#152d34", x - 5, 225, 11, 95);
      rect(c, "#ad7a55", x - 6, 223, 13, 4);
      rect(c, "#ffe2a0", x - 3, 228, 6, 9);
      glow(c, x, 232, 43, "#ffb579", 0.27);
    }
    rect(c, "#0b2029", 0, 318, 960, 30);
    rect(c, "#365258", 0, 319, 960, 3);
    for (let x = 0; x < 960; x += 40) {
      rect(c, "#26434a", x + 3, 326, 35, 18);
      rect(c, "#6f7d70", x + 6, 329, 2, 2);
      rect(c, "#0c2029", x + 8, 336, 21, 2);
    }
    rect(c, "#6e8c88", 0, 347, 960, 2);
    rect(c, "#233b44", 0, 349, 960, 71);
    for (let y = 354; y < 420; y += 15)
      for (let x = 0; x < 960; x += 54) {
        rect(c, "#172c37", x + (y % 2) * 22, y, 51, 12);
        rect(c, "#2d4a50", x + 4 + (y % 2) * 22, y, 42, 1);
      }
    for (let x = 0; x < 960; x += 67) {
      rect(c, "#10252e", x, 352, 2, 64);
      rect(c, "#b5ad78", x + 13, 352, 20, 2, 0.6);
    }
    // Ground reflections, chipped metal and scattered debris.
    for (let i = 0; i < 210; i++) {
      const x = (i * 173) % 960,
        y = 353 + ((i * 31) % 66);
      rect(
        c,
        i % 4 ? "#53807e" : "#bc8874",
        x,
        y,
        2 + (i % 16),
        1,
        0.08 + (i % 3) * 0.04,
      );
    }
    for (let i = 0; i < 38; i++) {
      const x = (i * 137) % 960;
      rect(c, "#0a1b24", x, 341 - (i % 5), 5 + (i % 8), 6);
      rect(c, "#537071", x, 340 - (i % 5), 3, 1, 0.6);
    }
  }
  function mech(c, f, time = 0, scale = 1) {
    const p = f.mech,
      heavy = p.key === "hound" || p.key === "boreal",
      w = heavy ? 1.14 : 1;
    c.save();
    c.translate(Math.round(f.x), Math.round(f.y));
    c.scale(f.facing * scale, scale);
    const bob =
      f.grounded && !f.moving ? Math.round(Math.sin(time * 3) * 1.3) : 0;
    const walk =
      f.grounded && f.moving ? Math.round(Math.sin(time * 16) * 7) : 0;
    c.translate(0, bob);
    const r = (color, x, y, a, b, alpha = 1) =>
      rect(c, color, x, y, a, b, alpha);
    const plate = (points, col = p.color) => {
      poly(c, ink, points);
      poly(
        c,
        col,
        points.map(([x, y]) => [x * 0.93, y + 1]),
      );
      const [a, b] = points;
      line(c, p.light, a[0] + 2, a[1] + 2, b[0] - 2, b[1] + 2, 1, 0.85);
    };
    // Each chassis has a unique readable silhouette.
    if (p.key === "seraph") {
      for (let side = -1; side <= 1; side += 2)
        for (let i = 0; i < 3; i++) {
          const x = side * (27 + i * 13),
            y = -76 + i * 13;
          poly(c, ink, [
            [side * 12, -62],
            [x, -116 + i * 16],
            [x + side * 12, -108 + i * 16],
            [side * 37, -42 + i * 7],
          ]);
          poly(c, p.light, [
            [side * 17, -64],
            [x, -110 + i * 16],
            [x + side * 7, -106 + i * 16],
            [side * 33, -45 + i * 7],
          ]);
          line(c, p.color, x, -105 + i * 16, side * 24, -60 + i * 7, 2);
        }
      ring(c, 0, -117, 15, p.color, 1, 0.8);
      r(p.light, -12, -119, 24, 1, 0.7);
    }
    if (p.key === "wraith") {
      poly(c, "#25263d", [
        [-25, -84],
        [5, -72],
        [-7, -16],
        [-22, -29],
        [-38, -13],
        [-31, -45],
        [-47, -35],
      ]);
      poly(
        c,
        "#63557f",
        [
          [-26, -79],
          [-15, -66],
          [-21, -36],
          [-37, -26],
          [-30, -51],
        ],
        0.75,
      );
      line(c, p.color, -29, -67, -37, -41, 1, 0.8);
      ring(c, -8, -79, 34, p.mid, 3, 0.8);
      ring(c, -8, -79, 28, p.color, 1, 0.5);
      for (let i = 0; i < 4; i++) {
        const a = time + (i * Math.PI) / 2;
        r(p.light, -8 + Math.cos(a) * 33, -79 + Math.sin(a) * 33, 3, 3);
      }
    }
    if (p.key === "hound") {
      for (const x of [-34, 15]) {
        plate(
          [
            [x, -65],
            [x, -108],
            [x + 18, -112],
            [x + 26, -99],
            [x + 22, -64],
          ],
          p.mid,
        );
        for (let i = 0; i < 3; i++) {
          r(ink, x + 4, -102 + i * 9, 11, 6);
          r("#df8262", x + 6, -101 + i * 9, 7, 2);
        }
      }
      for (let i = 0; i < 3; i++) {
        r("#38454c", -33 + i * 8, -117, 5, 14);
        r("#8f9992", -32 + i * 8, -117, 2, 11);
      }
    }
    if (p.key === "boreal") {
      for (let i = 0; i < 5; i++) {
        const x = -30 + i * 12;
        poly(c, p.dark, [
          [x - 8, -70],
          [x - 6, -108 - (i % 2) * 11],
          [x + 8, -88],
          [x + 13, -65],
        ]);
        poly(
          c,
          p.light,
          [
            [x - 5, -77],
            [x - 5, -105 - (i % 2) * 11],
            [x + 3, -90],
          ],
          0.9,
        );
        line(c, p.color, x - 4, -98, x + 5, -78, 2);
      }
    }
    r(ink, -29, -77, 15, 46);
    r(p.dark, -27, -76, 10, 40);
    r(p.mid, -28, -70, 4, 25);
    if (!f.grounded || f.dash > 0) {
      poly(
        c,
        p.color,
        [
          [-26, -37],
          [-16, -37],
          [-20, -12 - Math.sin(time * 42) * 6],
        ],
        0.8,
      );
      poly(c, p.light, [
        [-24, -37],
        [-18, -37],
        [-21, -21],
      ]);
    }
    if (p.key === "kestrel") {
      poly(c, p.dark, [
        [-25, -75],
        [-48, -90],
        [-41, -64],
        [-23, -48],
      ]);
      line(c, p.color, -43, -84, -25, -57, 2);
      poly(c, p.mid, [
        [-10, -104],
        [-20, -125],
        [-5, -114],
        [1, -103],
      ]);
      line(c, p.light, -18, -120, -8, -106, 1);
    }
    // Articulated legs: hip bearings, chrome pistons, bevelled greaves.
    for (const [x, offset] of [
      [-20, Math.min(0, walk)],
      [5, Math.min(0, -walk)],
    ]) {
      r(ink, x, -38, 18, 29 + offset);
      r("#3e535b", x + 3, -36, 11, 17);
      r("#aec3bc", x + 4, -30, 2, 15 + offset);
      r("#172e37", x + 9, -30, 3, 16 + offset);
      r(ink, x - 2, -23 + offset, 23, 19);
      plate(
        [
          [x, -23 + offset],
          [x + 16, -25 + offset],
          [x + 19, -9 + offset],
          [x + 3, -7 + offset],
        ],
        p.mid,
      );
      r(p.light, x + 2, -21 + offset, 3, 10);
      r(p.color, x + 5, -18 + offset, 9, 2);
      r(ink, x - 3, -8 + offset, 27, 8);
      r(p.dark, x - 1, -7 + offset, 24, 5);
      r(p.light, x + 2, -7 + offset, 16, 1);
      r("#040d17", x + 1, -2 + offset, 21, 2);
    }
    // Faceted torso with independent specular edges, recessed vents and bolts.
    c.save();
    c.scale(w, 1);
    plate(
      [
        [-24, -80],
        [-13, -88],
        [18, -85],
        [27, -70],
        [19, -41],
        [-17, -39],
        [-27, -55],
      ],
      p.mid,
    );
    poly(c, p.color, [
      [-22, -78],
      [-10, -84],
      [17, -81],
      [23, -69],
      [11, -64],
      [-19, -68],
    ]);
    poly(c, p.dark, [
      [-21, -63],
      [-4, -57],
      [21, -64],
      [16, -43],
      [-15, -42],
    ]);
    line(c, p.light, -19, -78, -7, -81, 1);
    line(c, "#192d39", -15, -73, 18, -72, 1);
    for (let i = 0; i < 4; i++) r(ink, -18 + i * 4, -60, 2, 10);
    r(ink, 0, -69, 16, 12);
    r(p.color, 2, -67, 12, 7);
    r(p.light, 5, -66, 6, 4);
    glow(c, 8, -63, 25, p.color, 0.32);
    r("#071723", -13, -44, 26, 9);
    r("#677b7c", -10, -43, 20, 3);
    for (const [x, y] of [
      [-20, -73],
      [18, -74],
      [-15, -47],
      [15, -49],
    ]) {
      r(ink, x, y, 3, 3);
      r(p.light, x, y, 1, 1);
    }
    for (let i = 0; i < 8; i++)
      r(p.light, -17 + i * 5, -78 + ((i * 7) % 28), 1 + (i % 2), 1, 0.45);
    c.restore();
    // Helmet and luminous optical strip.
    plate(
      [
        [-13, -101],
        [-6, -110],
        [12, -108],
        [20, -97],
        [16, -84],
        [-11, -84],
      ],
      p.key === "seraph" ? p.light : p.color,
    );
    r(p.dark, -10, -99, 24, 12);
    poly(c, ink, [
      [-5, -100],
      [19, -99],
      [19, -91],
      [-5, -92],
    ]);
    r(p.color, -2, -98, 19, 3);
    r(p.light, 8, -98, 8, 2);
    r(p.mid, -8, -89, 19, 5);
    r(ink, 1, -88, 3, 4);
    r(p.light, -7, -106, 15, 2);
    if (p.key !== "hound") {
      r(ink, -11, -119, 3, 16);
      r(p.light, -10, -118, 1, 12);
    }
    // Shoulder, actuated forearm and weapon.
    plate(
      [
        [-29, -83],
        [-15, -86],
        [-13, -68],
        [-34, -65],
        [-37, -74],
      ],
      p.mid,
    );
    const arm = f.melee > 0 ? 13 : 0;
    plate(
      [
        [17, -82],
        [34, -79],
        [38, -63],
        [20, -64],
      ],
      p.color,
    );
    r(ink, 25 + arm, -62, 11, 20);
    r("#91a6a1", 27 + arm, -62, 3, 15);
    r(p.dark, 32 + arm, -59, 4, 14);
    plate(
      [
        [23 + arm, -51],
        [39 + arm, -56],
        [45 + arm, -40],
        [29 + arm, -32],
      ],
      p.mid,
    );
    r(p.light, 26 + arm, -49, 3, 9);
    if (p.key === "boreal") {
      plate(
        [
          [32 + arm, -79],
          [54 + arm, -68],
          [53 + arm, -29],
          [35 + arm, -20],
          [27 + arm, -48],
        ],
        p.mid,
      );
      poly(c, p.light, [
        [36 + arm, -74],
        [49 + arm, -66],
        [43 + arm, -41],
        [35 + arm, -28],
      ]);
      line(c, p.color, 36 + arm, -69, 39 + arm, -35, 2);
    } else {
      r(ink, 34 + arm, -61, 25, 10);
      r(p.dark, 36 + arm, -59, 22, 6);
      r(p.light, 39 + arm, -59, 17, 1);
      r(p.color, 55 + arm, -58, 4, 3);
      if (p.key === "kestrel" || p.key === "seraph") {
        poly(c, p.mid, [
          [39 + arm, -43],
          [45 + arm, -41],
          [61 + arm, -104],
          [55 + arm, -97],
        ]);
        line(c, p.light, 44 + arm, -44, 60 + arm, -103, 2);
      }
    }
    if (f.shotCooldown > 0.36) {
      poly(c, p.light, [
        [57, -61],
        [78, -56],
        [58, -51],
        [65, -57],
      ]);
      glow(c, 60, -56, 32, p.color, 0.4);
    }
    if (f.melee > 0) {
      const a = (0.4 - f.melee) / 0.4;
      c.save();
      c.translate(10, -51);
      c.scale(1, 0.82);
      c.rotate(-1.7 + a * 3);
      c.strokeStyle = p.color;
      c.lineWidth = 8;
      c.globalAlpha = Math.sin(a * Math.PI) * 0.8;
      c.beginPath();
      c.arc(0, 0, p.range * 0.8, -1.4, 0.9);
      c.stroke();
      c.strokeStyle = p.light;
      c.lineWidth = 2;
      c.beginPath();
      c.arc(0, 0, p.range * 0.8 + 5, -1.2, 0.9);
      c.stroke();
      c.restore();
    }
    if (f.guard) {
      poly(
        c,
        p.color,
        [
          [46, -99],
          [61, -86],
          [65, -47],
          [53, -14],
          [44, -24],
        ],
        0.13,
      );
      line(c, p.light, 49, -97, 61, -84, 2);
      line(c, p.color, 61, -84, 64, -46, 2);
      line(c, p.light, 64, -46, 53, -17, 2);
      for (let y = -84; y < -25; y += 8) r(p.color, 49, y, 12, 1, 0.3);
    }
    if (f.flash > 0) {
      poly(
        c,
        p.light,
        [
          [-23, -83],
          [23, -83],
          [29, -43],
          [-19, -40],
        ],
        0.65,
      );
    }
    if (f.slow > 0) {
      glow(c, 0, -30, 60, "#a0e5ff", 0.22);
      r("#ddfaff", -22, -35, 2, 22, 0.8);
    }
    if (f.hp <= 0) {
      r(ink, -36, -119, 86, 119, 0.65);
      glow(c, 0, -52, 40, "#ff9865", 0.5);
    }
    c.restore();
  }
  function fields(c, b, time) {
    for (const z of b.fields) {
      const p = b.fighters[z.owner].mech,
        a = z.age;
      if (z.kind === "hound") {
        z.marks.forEach((x, i) => {
          const left = 0.65 + i * 0.32 - a;
          if (left > -0.28) {
            c.save();
            c.translate(x, 346);
            c.scale(1, 0.18);
            ring(c, 0, 0, 65, p.color, 3, left > 0 ? 0.7 : 0.25);
            ring(c, 0, 0, 45, p.color, 1, 0.5);
            c.restore();
            line(c, p.color, x - 9, 340, x + 9, 340, 1, 0.8);
            if (left < 0.18 && left > -0.12) {
              line(c, p.light, x - 20, 0, x, 328, 3);
              glow(c, x, 325, 75, p.color, 0.6);
            }
          }
        });
      } else if (z.kind === "wraith") {
        const fade = Math.min(1, a * 3, (z.duration - a) * 3);
        glow(c, z.x, z.y, 155, p.color, 0.24 * fade);
        for (let i = 0; i < 5; i++) {
          c.save();
          c.translate(z.x, z.y);
          c.rotate(time * 0.9 + i);
          c.scale(1, 0.45 + i * 0.07);
          ring(c, 0, 0, 35 + i * 20, p.color, i === 0 ? 3 : 1, 0.6 * fade);
          c.restore();
        }
        glow(c, z.x, z.y, 35, "#080617", fade);
        for (let i = 0; i < 28; i++) {
          const angle = i * 2.4 + time * 2,
            radius = 20 + ((i * 23 + time * 65) % 120);
          rect(
            c,
            p.light,
            z.x + Math.cos(angle) * radius,
            z.y + Math.sin(angle) * radius * 0.7,
            2,
            2,
            fade,
          );
        }
      } else if (z.kind === "seraph") {
        const active = a >= 0.9;
        rect(c, p.color, z.x - 65, 0, 130, 348, active ? 0.2 : 0.035);
        line(c, p.color, z.x - 65, 0, z.x - 65, 347, 1, 0.5);
        line(c, p.color, z.x + 65, 0, z.x + 65, 347, 1, 0.5);
        if (active) {
          rect(c, p.color, z.x - 37, 0, 74, 348, 0.6);
          rect(c, p.light, z.x - 13, 0, 26, 348, 0.95);
          glow(c, z.x, 300, 180, p.color, 0.7);
        } else {
          ring(c, z.x, 277, 22 + a * 18, p.color, 1, 0.7);
          line(c, p.light, z.x - 17, 277, z.x + 17, 277, 1);
        }
      } else if (z.kind === "boreal") {
        const r = Math.min(230, a * 390);
        c.save();
        c.translate(z.x, 345);
        c.scale(1, 0.5);
        ring(c, 0, 0, r, p.color, 4, Math.max(0, 1 - a * 0.6));
        c.restore();
        if (a > 0.4)
          for (let i = 0; i < 15; i++) {
            const x = z.x - 224 + i * 32,
              h = (18 + ((i * 19) % 50)) * Math.min(1, (a - 0.4) * 5);
            poly(
              c,
              p.mid,
              [
                [x - 12, 348],
                [x, 348 - h],
                [x + 12, 348],
              ],
              Math.min(1, (1.5 - a) * 2),
            );
            poly(
              c,
              p.light,
              [
                [x, 348],
                [x, 348 - h],
                [x + 7, 348 - h / 2],
              ],
              0.7,
            );
          }
        glow(c, z.x, 335, 180, p.color, 0.25);
      } else if (z.kind === "kestrel") {
        for (let i = 0; i < 4; i++) {
          const x = z.origin + z.facing * i * 100;
          if (a > i * 0.22 && a < i * 0.22 + 0.5) {
            line(c, p.color, x, 285, x + z.facing * 95, 240, 3, 0.6);
            line(c, p.light, x + 10, 282, x + z.facing * 90, 245, 1, 0.8);
          }
        }
      }
    }
  }
  function render(c, b, time, particles, bg, quality = "high") {
    c.clearRect(0, 0, 960, 420);
    c.drawImage(bg, 0, 0);
    // Atmosphere is subdued so attacks stay legible.
    const count = quality === "low" ? 20 : 65;
    for (let i = 0; i < count; i++) {
      const x = (i * 131 - time * (26 + (i % 8)) + 9600) % 960,
        y = (i * 47 + time * (70 + (i % 18))) % 348;
      line(c, "#87b3c0", x, y, x - 3, y + 8, 1, 0.09);
    }
    for (let i = 0; i < 18; i++) {
      const x = (i * 71 + time * (4 + (i % 4))) % 960,
        y = 180 + ((i * 29) % 157) - Math.sin(time + i) * 10;
      rect(c, i % 3 ? "#92ddd0" : "#e2957a", x, y, 1, 2, 0.4);
    }
    b.fighters.forEach((f) => {
      c.save();
      c.globalAlpha = 0.09;
      c.translate(0, 699);
      c.scale(1, -0.45);
      c.translate(0, -426);
      mech(c, f, time);
      c.restore();
      c.save();
      c.fillStyle = "#050f19";
      c.globalAlpha = 0.5;
      c.beginPath();
      c.ellipse(f.x, 350, 41, 5, 0, 0, 7);
      c.fill();
      c.restore();
    });
    fields(c, b, time);
    b.fighters.forEach((f) => mech(c, f, time));
    for (const p of b.projectiles) {
      const col = b.fighters[p.owner].mech;
      rect(c, col.color, p.x - Math.sign(p.vx) * 24, p.y - 2, 25, 4, 0.4);
      rect(c, col.light, p.x - 6, p.y - 2, 12, 4);
      glow(c, p.x, p.y, 22, col.color, 0.3);
    }
    for (const p of particles) {
      const alpha = Math.min(1, p.life * 2.6);
      if (p.text) {
        c.save();
        c.globalAlpha = alpha;
        c.font = "bold 13px monospace";
        c.fillStyle = p.color;
        c.fillText(p.text, p.x, p.y);
        c.restore();
      } else {
        line(
          c,
          p.color,
          p.x,
          p.y,
          p.x - p.vx * 0.025,
          p.y - p.vy * 0.025,
          p.size,
          alpha,
        );
        rect(c, p.color, p.x, p.y, p.size, p.size, alpha);
      }
    }
    const shade = c.createLinearGradient(0, 0, 0, 420);
    shade.addColorStop(0, "#060e1744");
    shade.addColorStop(0.6, "transparent");
    shade.addColorStop(1, "#07101cbb");
    c.fillStyle = shade;
    c.fillRect(0, 0, 960, 420);
    c.font = "9px monospace";
    c.fillStyle = "#99b5b899";
    c.fillText("IRON VEIL / ORIGINAL WORK © 2026 HUBLOT CHEUNG", 18, 404);
    c.textAlign = "right";
    c.fillText("非商业交流学习 · 侵权必究", 941, 404);
    c.textAlign = "left";
  }
  function portrait(canvas, mechData) {
    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, canvas.width, canvas.height);
    glow(
      c,
      canvas.width / 2,
      canvas.height * 0.52,
      canvas.width * 0.45,
      mechData.color,
      0.13,
    );
    const s = Math.min(canvas.width / 150, canvas.height / 150);
    mech(
      c,
      {
        mech: mechData,
        x: canvas.width / 2 - 4 * s,
        y: canvas.height * 0.88,
        facing: 1,
        hp: 100,
        grounded: true,
      },
      0,
      s,
    );
    c.fillStyle = "#99b5b888";
    c.font = "7px monospace";
    c.fillText("© HUBLOT CHEUNG", 6, canvas.height - 5);
  }
  root.MechArt = { background, render, mech, portrait };
})(globalThis);
