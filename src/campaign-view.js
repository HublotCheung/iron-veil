/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  let sprites;
  const palettes = {
    dunes: ["#142d38", "#566967", "#ba9b70", "#263f45", "#142a32", "#6e857b"],
    rust: ["#231e2b", "#625253", "#d19260", "#393844", "#211f2b", "#aa8268"],
    ash: ["#15232f", "#4a646d", "#a9b7aa", "#2e424c", "#182833", "#7f9390"],
  };
  function rect(c, color, x, y, w, h) {
    c.fillStyle = color;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function line(c, color, x, y, x2, y2, w = 1) {
    c.strokeStyle = color;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x2, y2);
    c.stroke();
  }
  function text(c, s, x, y, color = "#e5d7ad", size = 11) {
    c.font = `${size}px monospace`;
    c.fillStyle = color;
    c.fillText(s, x, y);
  }
  function sprite(c, f, time) {
    if (!sprites)
      sprites = (root.MechEnemyFrames || []).map((pixels) => {
        const can = document.createElement("canvas");
        can.width = 128;
        can.height = 72;
        const ctx = can.getContext("2d");
        for (const [x, y, col] of pixels) rect(ctx, col, x, y, 1, 1);
        return can;
      });
    const n =
      f.type === "gunner"
        ? f.shotCooldown > 0.45
          ? 4
          : 0
        : f.moving
          ? Math.floor(time / 0.09) % 8
          : 0;
    c.save();
    c.translate(Math.round(f.x), Math.round(f.y));
    c.scale(f.facing, 1);
    if (f.flash > 0) c.globalAlpha = 0.55;
    const source = sprites[n];
    if (source)
      c.drawImage(
        source,
        f.type === "gunner" ? 64 : 0,
        0,
        64,
        72,
        -38,
        -86,
        76,
        86,
      );
    c.restore();
  }
  function relay(c, x, active, scale = 1) {
    c.save();
    c.translate(x, 348);
    c.scale(scale, scale);
    for (const [col, points] of root.MechRelayMesh || []) {
      c.fillStyle = col;
      c.beginPath();
      points.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
      c.closePath();
      c.fill();
    }
    if (active) {
      rect(c, "#18383b", -78, -152, 156, 150);
      for (let y = -140; y < 0; y += 18) rect(c, "#476a66", -78, y, 156, 1);
      rect(c, "#abefd5", -31, -188, 56, 5);
    }
    c.restore();
  }
  function render(c, b, time, particles, bg, quality = "high", height = 420) {
    const p = palettes[b.level.map],
      zoom = Math.min(1, height / 420);
    const floor = height > 500 ? height * 0.75 : 348 * zoom;
    const left = b.cameraX - (960 / zoom - 960) / 2;
    c.clearRect(0, 0, 960, height);
    const sky = c.createLinearGradient(0, 0, 0, floor);
    sky.addColorStop(0, p[0]);
    sky.addColorStop(1, p[1]);
    c.fillStyle = sky;
    c.fillRect(0, 0, 960, height);
    // The skyline moves at three distinct depths; no tiled full-screen backdrop.
    c.save();
    c.translate(0, floor - 348 * zoom);
    c.scale(zoom, zoom);
    const span = 960 / zoom;
    c.globalAlpha = 0.7;
    c.fillStyle = p[2];
    c.beginPath();
    c.arc(
      span * 0.78 - left * 0.025,
      80,
      b.level.map === "rust" ? 29 : 42,
      0,
      7,
    );
    c.fill();
    for (let layer = 0; layer < 3; layer++) {
      const factor = [0.12, 0.27, 0.48][layer],
        step = [125, 210, 280][layer];
      for (let i = -2; i < Math.ceil((b.level.width + 1200) / step); i++) {
        const x = i * step - left * factor,
          h = 65 + ((i * 71 + layer * 43 + 900) % 155);
        if (x < -250 || x > span + 100) continue;
        const base = 290 + layer * 19;
        rect(
          c,
          layer === 0 ? p[1] : layer === 1 ? p[3] : p[4],
          x,
          base - h,
          42 + layer * 26,
          h,
        );
        for (let y = base - h + 12; y < base - 8; y += 19)
          for (let k = 0; k < 3; k++)
            rect(
              c,
              (i + k + y) % 5 === 0 ? p[2] : p[0],
              x + 7 + k * 12,
              y,
              3,
              6,
            );
        if (layer === 1) {
          line(c, p[3], x + 10, base - h, x + 85, base - h - 34, 3);
          line(c, p[3], x + 85, base - h - 34, x + 110, base - h + 10, 2);
        }
        if (layer === 2) {
          rect(c, p[3], x + 8, base - h + 5, 4, h - 5);
          line(c, p[5], x, base - h, x + 60, base - h, 1);
        }
      }
    }
    c.globalAlpha = 1;
    c.restore();
    c.save();
    c.translate(-left * zoom, floor - 348 * zoom);
    c.scale(zoom, zoom);
    rect(c, p[4], left, 348, 960 / zoom, Math.max(72, (height - floor) / zoom));
    rect(c, p[5], left, 347, 960 / zoom, 2);
    for (let x = Math.floor(left / 85) * 85; x < left + 960 / zoom; x += 85) {
      line(c, "#1b252b", x, 356, x + 42, 368, 2);
      line(c, "#1b252b", x + 42, 368, x + 65, 420, 2);
      rect(c, p[3], x + 10, 352, 34, 3);
      for (let j = 0; j < 10; j++)
        rect(
          c,
          j % 3 ? p[3] : p[5],
          x + ((j * 37) % 85),
          359 + ((j * 13) % 54),
          2 + (j % 3),
          1,
        );
    }
    relay(c, b.level.checkpoint, b.checkpointActive, 0.64);
    relay(c, b.level.width - 130, !b.living().length, 1.1);
    for (const [x, w, y] of b.level.platforms) {
      rect(c, "#15252d", x, y, w, 14);
      rect(c, p[5], x, y, w, 3);
      rect(c, p[3], x + 3, y + 5, w - 6, 5);
      for (let xx = x + 12; xx < x + w; xx += 32) {
        rect(c, p[2], xx, y + 3, 11, 2);
        line(c, p[3], xx, y + 14, xx + 35, 348, 3);
      }
      line(c, p[3], x + 6, y, x + 6, y - 30, 2);
      line(c, p[3], x + w - 6, y, x + w - 6, y - 30, 2);
    }
    for (const r of b.rescues) {
      const glow = r.done ? "#a5dfca" : "#ebc783";
      rect(c, "#1a292e", r.x - 17, r.y - 35, 34, 35);
      rect(c, p[5], r.x - 14, r.y - 32, 28, 4);
      rect(c, glow, r.x - 6, r.y - 23, 12, 11);
      line(c, glow, r.x, r.y - 35, r.x, r.y - 55);
      text(c, r.done ? "✓" : "+", r.x - 4, r.y - 62, glow, 15);
      if (!r.done) {
        c.strokeStyle = glow;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(
          r.x,
          r.y - 20,
          25,
          -Math.PI / 2,
          -Math.PI / 2 + r.progress * 6.28,
        );
        c.stroke();
        if (Math.abs(b.fighters[0].x - r.x) < 90)
          text(c, root.MechI18n.t("保持防御 · 救援"), r.x - 65, r.y - 86);
      }
    }
    MechArt.fields(c, b, time);
    for (const h of b.hazards) {
      const a = Math.min(1, h.age / h.warning);
      rect(
        c,
        h.fired ? "#c7f5e7" : "#e8a473",
        h.x - h.radius,
        343,
        h.radius * 2,
        4,
      );
      if (!h.fired) {
        for (let x = h.x - h.radius; x < h.x + h.radius; x += 16)
          line(c, "#d68e63", x, 338, x + 9, 328, 2);
        line(c, "#eec68e", h.x, 325, h.x, 325 - 68 * a, 2);
        text(c, "!", h.x - 4, 248, "#ffe8b7", 18);
      } else {
        c.globalAlpha = 0.65 * (1 - (h.age - h.warning) / 0.35);
        rect(c, "#d0f9e7", h.x - 8, 0, 16, 348);
        c.globalAlpha = 1;
      }
    }
    for (const f of b.fighters) {
      if (f.hp <= 0) {
        rect(c, p[3], f.x - 28, 337, 56, 10);
        rect(c, "#7c624f", f.x + 12, 333, 18, 7);
        continue;
      }
      const screen = f.x - left;
      if (screen < -160 || screen > 960 / zoom + 160) continue;
      c.fillStyle = "#0c1a2090";
      c.beginPath();
      c.ellipse(f.x, f.y + 1, f.type === "boss" ? 58 : 32, 5, 0, 0, 7);
      c.fill();
      if (f.type === "scout" || f.type === "gunner") sprite(c, f, time);
      else {
        const scale = f.type === "boss" ? 0.94 : f.id === 0 ? 0.73 : 0.65;
        if (f.dash > 0)
          for (let i = 3; i > 0; i--) {
            c.globalAlpha = 0.08;
            MechChassis.draw(
              c,
              { ...f, x: f.x - f.dashDir * i * 22 },
              time,
              scale,
            );
          }
        c.globalAlpha =
          f.id === 0 && b.playerGrace > 0 && Math.floor(time * 22) % 2
            ? 0.6
            : 1;
        MechChassis.draw(c, f, time, scale);
        c.globalAlpha = 1;
      }
      if (f.id !== 0) {
        const y = f.y - (f.type === "boss" ? 168 : 106),
          w = f.type === "boss" ? 92 : 44;
        rect(c, "#0b1b22", f.x - w / 2, y, w, 4);
        rect(c, "#d5a078", f.x - w / 2, y, (w * f.hp) / f.mech.hp, 3);
        if (f.impact > 0)
          rect(c, "#eacb81", f.x - w / 2, y + 6, (w * f.impact) / 100, 2);
        if (f.type === "boss")
          text(c, "WARDEN / " + f.phase, f.x - 41, y - 9, p[2], 9);
      }
      if (f.warning > 0) {
        line(c, "#d99d75", f.x, f.y - 56, f.x + f.facing * 460, f.y - 56, 1);
        text(c, "!", f.x - 4, f.y - 113, "#ffe4ab", 18);
      }
    }
    for (const shot of b.projectiles) {
      const col = shot.owner === 0 ? "#bbefe0" : "#f0b479";
      rect(c, col, shot.x - 8, shot.y - 2, 16, 4);
      line(c, col, shot.x, shot.y, shot.x - Math.sign(shot.vx) * 25, shot.y, 2);
    }
    for (const fx of particles) {
      c.globalAlpha = Math.min(1, fx.life * 3);
      if (fx.text) text(c, fx.text, fx.x, fx.y, fx.color, 12);
      else if (fx.flash) {
        const frame = MechArt.impactFrame(fx.duration - fx.life);
        if (frame) c.drawImage(frame, fx.x - 36, fx.y - 36, 72, 72);
      } else if (fx.ring) {
        c.strokeStyle = fx.color;
        c.lineWidth = 1;
        c.beginPath();
        c.arc(fx.x, fx.y, (1 - fx.life / fx.duration) * fx.radius, 0, 7);
        c.stroke();
      } else
        line(
          c,
          fx.color,
          fx.x,
          fx.y,
          fx.x - fx.vx * 0.03,
          fx.y - fx.vy * 0.03,
          fx.size,
        );
    }
    c.globalAlpha = 1;
    for (let i = 0; i < (quality === "low" ? 18 : 60); i++) {
      const x = left + ((i * 139 + time * (10 + (i % 5))) % (960 / zoom)),
        y = (i * 57 + time * 8) % 340;
      rect(c, p[2], x, y, 1 + (i % 2), 1);
    }
    c.restore();
    text(c, "IRON VEIL / © 2026 HUBLOT CHEUNG", 18, height - 14, "#bdc6b6", 9);
    c.textAlign = "right";
    text(
      c,
      "NONCOMMERCIAL · ALL RIGHTS RESERVED",
      942,
      height - 14,
      "#bdc6b6",
      9,
    );
    c.textAlign = "left";
  }
  root.MechCampaignView = { render };
})(globalThis);
