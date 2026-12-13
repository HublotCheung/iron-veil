/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
/* Read-only V7 world materials. Canvas caches are shared by campaign and arena. */
(function (root) {
  "use strict";
  const themes = {
    dunes: {
      sky: "#142d42",
      haze: "#718e89",
      sun: "#ecd2a0",
      far: "#38566a",
      mid: "#284958",
      near: "#152f40",
      edge: "#759999",
      rust: "#99715a",
      glow: "#efc890",
      asset: "causeway",
    },
    rust: {
      sky: "#241f32",
      haze: "#947a77",
      sun: "#f1be91",
      far: "#565061",
      mid: "#3c424f",
      near: "#222f3e",
      edge: "#8a9090",
      rust: "#b77d5b",
      glow: "#ffc080",
      asset: "foundry",
    },
    ash: {
      sky: "#14243c",
      haze: "#738f9b",
      sun: "#d8e5d3",
      far: "#3f5c73",
      mid: "#2b495e",
      near: "#182e42",
      edge: "#7a9fab",
      rust: "#827c6b",
      glow: "#b8e9db",
      asset: "terminus",
    },
  };
  const cache = new Map();
  const r = (c, col, x, y, w, h) => {
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), Math.ceil(w), Math.ceil(h));
  };
  function poly(c, col, pts) {
    c.fillStyle = col;
    c.beginPath();
    pts.forEach(([x, y], i) =>
      i
        ? c.lineTo(Math.round(x), Math.round(y))
        : c.moveTo(Math.round(x), Math.round(y)),
    );
    c.closePath();
    c.fill();
  }
  function line(c, col, x, y, xx, yy, w = 1) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(Math.round(x), Math.round(y));
    c.lineTo(Math.round(xx), Math.round(yy));
    c.stroke();
  }
  function mesh(c, key, x, y, scale = 1, alpha = 1) {
    c.save();
    c.translate(Math.round(x), Math.round(y));
    c.scale(scale, scale);
    c.globalAlpha *= alpha;
    for (const [col, points] of root.MechWorldMesh?.[key] || [])
      poly(c, col, points);
    c.restore();
  }
  function cable(c, col, x, y, xx, yy, sag = 20) {
    c.strokeStyle = col;
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo((x + xx) / 2, Math.max(y, yy) + sag, xx, yy);
    c.stroke();
  }
  function gear(c, x, y, radius, col) {
    const pts = [];
    for (let i = 0; i < 80; i++) {
      const a = (i * Math.PI) / 40;
      const rad = radius * (i % 4 < 2 ? 1 : 0.85);
      pts.push([x + Math.cos(a) * rad, y + Math.sin(a) * rad]);
    }
    poly(c, col, pts);
    c.save();
    c.globalCompositeOperation = "destination-out";
    c.beginPath();
    c.arc(x, y, radius * 0.55, 0, 7);
    c.fill();
    c.restore();
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      line(
        c,
        col,
        x,
        y,
        x + Math.cos(a) * radius * 0.85,
        y + Math.sin(a) * radius * 0.85,
        5,
      );
    }
  }
  function layer(theme, index) {
    const key = theme + index;
    if (cache.has(key)) return cache.get(key);
    const can = document.createElement("canvas");
    can.width = 1920;
    can.height = 420;
    const c = can.getContext("2d"),
      p = themes[theme],
      col = [p.far, p.mid, p.near][index];
    c.imageSmoothingEnabled = false;
    if (index === 0) {
      // Broken mountain ridges create negative space around the large machinery.
      const ridge = [[0, 320]];
      for (let x = 0; x <= 1920; x += 32)
        ridge.push([
          x,
          242 + Math.sin(x * 0.006) * 30 + Math.sin(x * 0.031) * 14,
        ]);
      ridge.push([1920, 420], [0, 420]);
      poly(c, col, ridge);
      for (let i = 0; i < 10; i++) {
        const x = i * 210 + 20,
          h = 70 + ((i * 71) % 150);
        poly(c, col, [
          [x, 300],
          [x + 9, 300 - h],
          [x + 38, 290 - h],
          [x + 46, 300],
        ]);
        r(c, col, x + 7, 280 - h, 32, 7);
        line(c, col, x + 26, 280 - h, x + 26, 260 - h, 2);
        for (let q = 0; q < 4; q++) r(c, p.haze, x + 15 + q * 5, 291 - h, 2, 6);
      }
      if (theme === "ash") {
        c.strokeStyle = col;
        c.lineWidth = 13;
        c.beginPath();
        c.ellipse(680, 183, 175, 132, -0.3, 0, 7);
        c.stroke();
        c.strokeStyle = p.haze;
        c.lineWidth = 2;
        c.stroke();
      }
    } else if (index === 1) {
      for (let i = 0; i < 6; i++) {
        const x = i * 345 + 90,
          h = 130 + ((i * 53) % 75);
        if (theme === "dunes") {
          // Monumental aqueduct, collapsed deck, tension cables.
          r(c, col, x - 17, 120, 34, 218);
          r(c, p.far, x - 17, 120, 4, 218);
          poly(c, col, [
            [x - 23, 124],
            [x - 12, 99],
            [x + 12, 99],
            [x + 24, 124],
          ]);
          r(c, col, x - 140, 154, 320, 15);
          line(c, p.far, x - 140, 154, x + 180, 154, 2);
          for (let j = 0; j < 9; j++) {
            line(c, col, x - 140 + j * 39, 145, x - 140 + j * 39, 134, 2);
            line(c, col, x - 140 + j * 39, 169, x - 100 + j * 39, 193, 3);
          }
          cable(c, p.far, x - 125, 135, x + 180, 135, 15);
          if (i % 2) {
            poly(c, col, [
              [x + 85, 170],
              [x + 122, 170],
              [x + 180, 230],
              [x + 163, 230],
            ]);
            cable(c, col, x + 130, 170, x + 171, 286, 14);
          }
          cable(c, col, x + 7, 100, x + 345, 100, 70);
          // Riveted masonry, access ladders and hanging weathered pennants.
          for (let z = 0; z < 9; z++) {
            r(c, p.far, x - 14, 132 + z * 22, 3 + (z % 3) * 3, 1);
            r(c, p.near, x + 8, 147 + z * 18, 5, 2);
          }
          line(c, p.far, x + 29, 167, x + 29, 340, 1);
          line(c, p.far, x + 39, 167, x + 39, 340, 1);
          for (let y = 171; y < 340; y += 9)
            line(c, p.far, x + 29, y, x + 39, y);
          poly(c, p.rust, [
            [x + 80, 157],
            [x + 91, 157],
            [x + 88, 214],
            [x + 84, 205],
            [x + 80, 219],
          ]);
          for (let j = 0; j < 14; j++) r(c, p.far, x - 132 + j * 21, 159, 5, 1);
        } else if (theme === "rust") {
          r(c, col, x - 50, 320 - h, 105, h);
          r(c, p.far, x - 50, 320 - h, 3, h);
          r(c, col, x - 36, 240 - h, 21, 80);
          r(c, col, x + 16, 220 - h, 19, 100);
          for (let z = 0; z < 5; z++) {
            r(c, p.far, x - 48, 328 - h + z * 26, 101, 2);
            r(c, p.rust, x - 18, 329 - h + z * 26, 9, 9);
          }
          gear(c, x + 106, 250, 58, col);
          line(c, col, x - 80, 175, x + 148, 175, 6);
          cable(c, col, x - 80, 174, x + 148, 174, 35);
        } else {
          poly(c, col, [
            [x - 45, 339],
            [x - 20, 115],
            [x - 10, 94],
            [x, 17],
            [x + 8, 94],
            [x + 26, 119],
            [x + 42, 339],
          ]);
          line(c, p.far, x, 104, x, 305, 2);
          for (let j = 0; j < 4; j++) {
            r(c, p.far, x - 17, 148 + j * 36, 34, 3);
            r(c, p.haze, x - 2, 155 + j * 36, 3, 13);
          }
          cable(c, col, x, 100, x + 345, 100, 70);
        }
      }
    } else {
      for (let i = 0; i < 7; i++) {
        const x = i * 295 + 200;
        mesh(c, p.asset, x, 345, theme === "dunes" ? 1.1 : 0.72, 0.65);
        // Small industrial scenery: lit service hatches, grounded silhouettes.
        r(c, col, x - 74, 307, 38, 39);
        r(c, p.mid, x - 71, 310, 31, 28);
        for (let j = 0; j < 5; j++) r(c, col, x - 68, 313 + j * 4, 25, 2);
        r(c, p.glow, x - 65, 304, 14, 2);
        for (let j = 0; j < 3; j++) {
          const xx = x + 95 + j * 12;
          line(c, col, xx, 347, xx - 4, 316 + j * 4, 2);
          line(c, col, xx - 3, 329, xx + 4, 325, 1);
        }
        // Rubble is clustered, leaving traverse surfaces unambiguous.
        for (let j = 0; j < 10; j++) {
          const xx = x - 103 + j * 7,
            yy = 338 + ((j * 3) % 7);
          poly(c, j % 3 ? p.mid : col, [
            [xx, 348],
            [xx + 2, yy],
            [xx + 7, yy - 2],
            [xx + 12, 348],
          ]);
          r(c, p.edge, xx + 3, yy, 4, 1);
        }
        cable(c, col, x - 20, 249, x + 36, 279, 23);
      }
    }
    cache.set(key, can);
    return can;
  }
  function backdrop(c, theme, time, left = 0, span = 960) {
    const p = themes[theme] || themes.dunes;
    const sky = c.createLinearGradient(0, 0, 0, 348);
    sky.addColorStop(0, p.sky);
    sky.addColorStop(0.66, p.haze);
    sky.addColorStop(1, p.mid);
    c.fillStyle = sky;
    c.fillRect(0, -1000, span, 1348);
    // A stepped disk rather than a smoothed web illustration.
    const sx = span * 0.72 - left * 0.025,
      sy = theme === "rust" ? 85 : 92,
      radius = theme === "ash" ? 37 : 52;
    for (let y = -radius; y <= radius; y += 2) {
      const w = Math.sqrt(radius * radius - y * y);
      r(c, p.sun, sx - w, sy + y, w * 2, 2);
    }
    for (let j = 0; j < 7; j++) {
      c.globalAlpha = 0.12;
      r(
        c,
        p.sky,
        sx - 95,
        sy - radius + j * 17,
        190 + (j % 3) * 25,
        3 + (j % 2) * 3,
      );
    }
    c.globalAlpha = 1;
    for (let i = 0; i < 3; i++) {
      const speed = [0.1, 0.24, 0.43][i],
        tile = layer(theme, i),
        shift = (((left * speed) % 1920) + 1920) % 1920;
      for (let x = -shift; x < span; x += 1920)
        c.drawImage(tile, Math.round(x), 0);
      if (i < 2) {
        c.globalAlpha = i === 0 ? 0.18 : 0.08;
        r(c, p.haze, 0, 190, span, 158);
        c.globalAlpha = 1;
      }
    }
    // Slow, low-contrast vapor bands keep danger indicators visually unique.
    c.globalAlpha = 0.05;
    for (let j = 0; j < 8; j++)
      r(
        c,
        p.sun,
        ((j * 211 - time * (2 + (j % 3))) % (span + 350)) - 175,
        227 + j * 13,
        260,
        2,
      );
    c.globalAlpha = 1;
  }
  function ground(c, theme, left = 0, span = 960, height = 72) {
    const p = themes[theme] || themes.dunes;
    r(c, "#0c1c28", left, 348, span, height);
    r(c, p.edge, left, 347, span, 2);
    r(c, p.mid, left, 349, span, 6);
    for (let x = Math.floor(left / 96) * 96; x < left + span; x += 96) {
      r(c, "#162c39", x + 3, 358, 90, Math.max(62, height - 12));
      r(c, p.mid, x + 3, 358, 90, 2);
      line(c, p.mid, x + 7, 366, x + 83, 408, 2);
      line(c, p.mid, x + 83, 366, x + 7, 408, 2);
      r(c, p.near, x + 36, 362, 22, 43);
      r(c, p.mid, x + 39, 365, 3, 33);
      for (let j = 0; j < 4; j++) {
        r(c, p.edge, x + 8 + j * 21, 351, 3, 1);
        r(c, p.rust, x + 6 + j * 22, 359, 2, 2);
      }
      r(c, p.glow, x + 68, 361, 12, 2);
      for (let j = 0; j < 24; j++)
        r(
          c,
          j % 4 ? p.mid : p.edge,
          x + ((j * 29) % 94),
          350 + ((j * 17) % 5),
          1 + (j % 3),
          1,
        );
    }
  }
  function platform(c, theme, x, w, y) {
    const p = themes[theme] || themes.dunes;
    // Low-contrast supports terminate below the exact unchanged collision top.
    for (let xx = x + 14; xx < x + w - 10; xx += 48) {
      line(c, p.near, xx, y + 12, xx, 348, 4);
      line(c, p.mid, xx + 2, y + 13, xx + 2, 348, 1);
      line(
        c,
        p.near,
        xx,
        y + 16,
        Math.min(xx + 44, x + w - 8),
        Math.min(y + 59, 348),
        3,
      );
    }
    r(c, "#0a1b29", x, y, w, 13);
    r(c, p.edge, x, y, w, 2);
    r(c, p.mid, x + 2, y + 3, w - 4, 5);
    for (let xx = x + 6; xx < x + w - 9; xx += 20) {
      r(c, p.rust, xx, y + 3, 9, 2);
      r(c, "#0a1b29", xx + 2, y + 7, 3, 3);
    }
    for (const xx of [x + 4, x + w - 6]) {
      line(c, p.mid, xx, y - 17, xx, y, 2);
      r(c, p.glow, xx - 1, y - 19, 4, 3);
    }
  }
  function foreground(c, theme, time, left, span, quality) {
    const p = themes[theme] || themes.dunes;
    for (let i = 0; i < (quality === "low" ? 16 : 48); i++) {
      const x =
          left +
          ((i * 139 + time * (theme === "ash" ? 7 : 12 + (i % 5))) % span),
        y = (i * 61 + time * (theme === "ash" ? 14 : 5)) % 345;
      c.globalAlpha = 0.25 + (i % 4) * 0.12;
      r(c, theme === "ash" ? "#d0e4d8" : p.sun, x, y, i % 7 === 0 ? 2 : 1, 1);
    }
    c.globalAlpha = 1;
  }
  function background(c, theme = "dunes") {
    c.clearRect(0, 0, 960, 420);
    backdrop(c, theme, 0);
    ground(c, theme);
  }
  root.MechWorldArt = {
    themes,
    backdrop,
    ground,
    platform,
    foreground,
    background,
    mesh,
  };
})(globalThis);
