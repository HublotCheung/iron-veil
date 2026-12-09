/* IRON VEIL · Original procedural pixel artwork © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  function rect(c, col, x, y, w, h, a = 1) {
    c.save();
    c.globalAlpha *= a;
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), w, h);
    c.restore();
  }
  function line(c, col, x, y, xx, yy, w = 1, a = 1) {
    c.save();
    c.globalAlpha *= a;
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(xx, yy);
    c.stroke();
    c.restore();
  }
  function ring(c, x, y, r, col, w = 1, a = 1) {
    c.save();
    c.globalAlpha *= a;
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.arc(x, y, Math.max(0, r), 0, 7);
    c.stroke();
    c.restore();
  }
  function glow(c, x, y, r, col, a = 0.2) {
    c.save();
    c.globalAlpha *= a;
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, col);
    g.addColorStop(1, "transparent");
    c.fillStyle = g;
    c.fillRect(x - r, y - r, r * 2, r * 2);
    c.restore();
  }
  function fields(c, b, t) {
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
            ring(c, 0, 0, 65, p.color, 3, left > 0 ? 0.85 : 0.3);
            ring(c, 0, 0, 45, p.light, 1, 0.6);
            c.restore();
            line(c, p.light, x - 9, 340, x + 9, 340, 1, 0.8);
            if (left < 0.18 && left > -0.12) {
              line(c, p.light, x - 20, 0, x, 328, 4);
              glow(c, x, 325, 95, p.color, 0.8);
            }
          }
        });
      } else if (z.kind === "wraith") {
        const fade = Math.min(1, a * 3, (z.duration - a) * 3);
        glow(c, z.x, z.y, 155, p.color, 0.25 * fade);
        for (let i = 0; i < 5; i++) {
          c.save();
          c.translate(z.x, z.y);
          c.rotate(t * 0.9 + i);
          c.scale(1, 0.45 + i * 0.07);
          ring(c, 0, 0, 35 + i * 20, p.color, i === 0 ? 3 : 1, 0.8 * fade);
          c.restore();
        }
        glow(c, z.x, z.y, 35, "#100b19", fade);
        for (let i = 0; i < 28; i++) {
          const angle = i * 2.4 + t * 2,
            r = 20 + ((i * 23 + t * 65) % 120);
          rect(
            c,
            p.light,
            z.x + Math.cos(angle) * r,
            z.y + Math.sin(angle) * r * 0.7,
            2,
            2,
            fade,
          );
        }
      } else if (z.kind === "seraph") {
        const active = a >= 0.9;
        rect(c, p.color, z.x - 65, 0, 130, 348, active ? 0.22 : 0.08);
        line(c, p.light, z.x - 65, 0, z.x - 65, 347, 1, 0.7);
        line(c, p.light, z.x + 65, 0, z.x + 65, 347, 1, 0.7);
        if (active) {
          rect(c, p.color, z.x - 37, 0, 74, 348, 0.7);
          rect(c, p.light, z.x - 13, 0, 26, 348, 0.98);
          glow(c, z.x, 300, 180, p.color, 0.7);
        } else {
          ring(c, z.x, 277, 22 + a * 18, p.light, 2, 0.8);
        }
      } else if (z.kind === "boreal") {
        c.save();
        c.translate(z.x, 345);
        c.scale(1, 0.5);
        ring(
          c,
          0,
          0,
          Math.min(230, a * 390),
          p.color,
          4,
          Math.max(0, 1 - a * 0.6),
        );
        c.restore();
        if (a > 0.4)
          for (let i = 0; i < 15; i++) {
            const x = z.x - 224 + i * 32,
              h = (18 + ((i * 19) % 50)) * Math.min(1, (a - 0.4) * 5);
            c.save();
            c.globalAlpha = Math.max(0, Math.min(1, (1.5 - a) * 2));
            c.fillStyle = p.mid;
            c.beginPath();
            c.moveTo(x - 12, 348);
            c.lineTo(x, 348 - h);
            c.lineTo(x + 12, 348);
            c.fill();
            line(c, p.light, x, 348 - h, x + 7, 348 - h / 2, 2);
            c.restore();
          }
        glow(c, z.x, 335, 180, p.color, 0.25);
      } else if (z.kind === "kestrel") {
        for (let i = 0; i < 4; i++) {
          const x = z.origin + z.facing * i * 100;
          if (a > i * 0.22 && a < i * 0.22 + 0.5) {
            line(c, p.color, x, 285, x + z.facing * 95, 240, 5, 0.7);
            line(c, p.light, x + 10, 282, x + z.facing * 90, 245, 2, 0.9);
          }
        }
      }
    }
  }
  function render(c, b, time, particles, bg, quality = "high", height = 420) {
    c.clearRect(0, 0, 960, height);
    const adaptive = height > 500;
    const span = Math.abs(b.fighters[0].x - b.fighters[1].x);
    const width = adaptive ? Math.min(960, Math.max(520, span + 240)) : 960;
    const zoom = adaptive ? 960 / width : Math.min(1, height / 420);
    const middle = (b.fighters[0].x + b.fighters[1].x) / 2;
    const left = adaptive
      ? Math.max(0, Math.min(960 - width, middle - width / 2))
      : (960 - 960 / zoom) / 2;
    const floor = adaptive ? height * 0.78 : (348 * height) / 420;
    // Extend the sky and ground, keeping scenery and fighters uniformly scaled.
    c.drawImage(bg, 0, 0, 960, 1, 0, 0, 960, height);
    const backdropZoom = Math.max(1, zoom);
    const backdropBottom = floor + 72 * backdropZoom;
    c.fillStyle = "#29261f";
    c.fillRect(0, floor, 960, height - floor);
    c.drawImage(
      bg,
      adaptive ? -left * zoom : 0,
      floor - 348 * backdropZoom,
      960 * backdropZoom,
      420 * backdropZoom,
    );
    if (backdropBottom < height) {
      const extension = c.createLinearGradient(
        0,
        backdropBottom - 28,
        0,
        height,
      );
      extension.addColorStop(0, "transparent");
      extension.addColorStop(0.35, "#29261f");
      extension.addColorStop(1, "#201e19");
      c.fillStyle = extension;
      c.fillRect(0, backdropBottom - 28, 960, height - backdropBottom + 28);
    }
    c.save();
    c.translate(-left * zoom, floor - 348 * zoom);
    c.scale(zoom, zoom);
    for (let i = 0; i < (quality === "low" ? 20 : 70); i++) {
      const x = (i * 131 + time * (19 + (i % 17))) % 960,
        y = (i * 47 + time * 3) % 348;
      line(c, "#ecdbb4", x, y, x + 3 + (i % 5), y, 1, 0.22);
    }
    b.fighters.forEach((f) => {
      c.save();
      c.fillStyle = "#27251d";
      c.globalAlpha = 0.4;
      c.beginPath();
      c.ellipse(f.x, 350, f.mech.key === "hound" ? 67 : 42, 5, 0, 0, 7);
      c.fill();
      c.restore();
    });
    fields(c, b, time);
    b.fighters.forEach((f) => MechChassis.draw(c, f, time));
    for (const p of b.projectiles) {
      const col = b.fighters[p.owner].mech;
      rect(c, col.color, p.x - Math.sign(p.vx) * 24, p.y - 2, 25, 4, 0.6);
      rect(c, col.light, p.x - 6, p.y - 2, 12, 4);
      glow(c, p.x, p.y, 22, col.color, 0.35);
    }
    for (const p of particles) {
      const alpha = Math.min(1, p.life * 2.6);
      if (p.text) {
        c.save();
        c.globalAlpha = alpha;
        c.font = "bold 13px monospace";
        c.strokeStyle = "#24211e";
        c.lineWidth = 3;
        c.strokeText(p.text, p.x, p.y);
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
    const shade = c.createLinearGradient(0, 350, 0, 420);
    shade.addColorStop(0, "transparent");
    shade.addColorStop(1, "#201c19bb");
    c.fillStyle = shade;
    c.fillRect(0, 350, 960, 70);
    c.restore();
    c.font = "9px monospace";
    c.fillStyle = "#e7dbc5b0";
    c.fillText(
      "IRON VEIL / ORIGINAL WORK © 2026 HUBLOT CHEUNG",
      18,
      height - 16,
    );
    c.textAlign = "right";
    c.fillText(
      root.MechI18n
        ? MechI18n.t("非商业交流学习 · 侵权必究")
        : "非商业交流学习 · 侵权必究",
      941,
      height - 16,
    );
    c.textAlign = "left";
  }
  function portrait(canvas, m) {
    const c = canvas.getContext("2d");
    c.imageSmoothingEnabled = false;
    c.clearRect(0, 0, canvas.width, canvas.height);
    glow(
      c,
      canvas.width / 2,
      canvas.height * 0.55,
      canvas.width * 0.4,
      m.color,
      0.12,
    );
    const s = Math.min(canvas.width / 185, canvas.height / 195);
    MechChassis.draw(
      c,
      {
        mech: m,
        x: canvas.width / 2 - 5 * s,
        y: canvas.height * 0.92,
        facing: 1,
        hp: 100,
        grounded: true,
      },
      0,
      s,
    );
    c.fillStyle = "#8f806b";
    c.font = "7px monospace";
    c.fillText("© HUBLOT CHEUNG", 6, canvas.height - 5);
  }
  root.MechArt = {
    background: MechChassis.background,
    mech: MechChassis.draw,
    render,
    portrait,
  };
})(globalThis);
