/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
/* Aseprite-authored sprite poses; renderer never changes simulation state. */
(function (root) {
  "use strict";
  const keys = ["kestrel", "hound", "wraith", "seraph", "boreal"];
  let frames;
  function atlas() {
    if (!frames)
      frames = MechFrameAtlas.frames.map((runs) => {
        const can = document.createElement("canvas");
        can.width = 800;
        can.height = 176;
        const c = can.getContext("2d");
        for (const [x, y, w, col] of runs) {
          c.fillStyle = col;
          c.fillRect(x, y, w, 1);
        }
        return can;
      });
    return frames;
  }
  function rect(c, col, x, y, w, h) {
    c.fillStyle = col;
    c.fillRect(Math.round(x), Math.round(y), w, h);
  }
  function draw(c, f, time = 0, scale = 1) {
    const index = keys.indexOf(f.mech.key);
    if (index < 0) return;
    const attack = f.attackPhase || "idle";
    const frame =
      attack === "windup"
        ? 8
        : attack === "active"
          ? 9
          : attack === "recovery"
            ? 10
            : f.guard
              ? 11
              : f.moving
                ? Math.floor(time / 0.09) % 8
                : 0;
    c.save();
    c.translate(Math.round(f.x), Math.round(f.y));
    c.scale(f.facing * scale, scale);
    if (attack === "windup") c.rotate(-0.04);
    if (attack === "active") {
      c.translate(6, 0);
      c.rotate(0.06);
    }
    if (f.stagger > 0) {
      c.translate(-5, 0);
      c.rotate(-0.08);
    }
    if (f.dash > 0 && !["hound", "boreal"].includes(f.mech.key))
      c.rotate(0.1 * Math.sign(f.dashDir * f.facing));
    if (f.crouch) c.scale(1.08, 0.48);
    if (f.mech.key === "wraith")
      c.translate(0, Math.round(Math.sin(time * 3) * 3));
    c.imageSmoothingEnabled = false;
    c.drawImage(atlas()[frame], index * 160, 0, 160, 176, -78, -169, 160, 176);
    if (f.flash > 0) {
      c.save();
      c.globalAlpha *= 0.5;
      c.globalCompositeOperation = "screen";
      c.drawImage(
        atlas()[frame],
        index * 160,
        0,
        160,
        176,
        -78,
        -169,
        160,
        176,
      );
      c.restore();
    }
    if (f.dash > 0 || !f.grounded) {
      for (let j = 0; j < 4; j++) {
        const length = 12 + j * 7 + Math.sin(time * 43 + j) * 5;
        rect(
          c,
          j % 2 ? f.mech.light : f.mech.color,
          -25 - length,
          -61 + j * 3,
          length,
          2,
        );
      }
    }
    if (attack === "active") {
      c.save();
      for (let i = 0; i < 4; i++) {
        c.globalAlpha *= 0.8;
        c.strokeStyle = i ? f.mech.color : "#e8fff0";
        c.lineWidth = i ? 1 : 3;
        c.beginPath();
        c.ellipse(
          8,
          -62,
          f.mech.range * (0.9 - i * 0.055),
          56 - i * 3,
          f.combo === 2 ? 0.3 : -0.3,
          -1.5,
          1.12,
        );
        c.stroke();
      }
      c.restore();
      for (let i = 0; i < 5; i++)
        rect(c, f.mech.light, 58 + i * 8, -106 + i * 13, 3, 1);
    } else if (attack === "windup") {
      c.fillStyle = "#f5d4a0";
      c.beginPath();
      c.moveTo(0, -164);
      c.lineTo(4, -157);
      c.lineTo(0, -150);
      c.lineTo(-4, -157);
      c.fill();
    }
    if (f.guard) {
      c.strokeStyle = f.parryWindow > 0 ? "#eff7cf" : f.mech.color;
      c.lineWidth = f.parryWindow > 0 ? 3 : 1;
      c.beginPath();
      c.moveTo(42, -122);
      c.lineTo(61, -104);
      c.lineTo(67, -56);
      c.lineTo(51, -19);
      c.stroke();
      for (let j = 0; j < 5; j++) rect(c, f.mech.light, 61, -99 + j * 14, 4, 2);
    }
    if (f.riposte > 0) {
      rect(c, f.mech.light, 25, -121, 2, 10);
      rect(c, f.mech.light, 21, -117, 10, 2);
    }
    if (f.hp > 0 && f.hp / f.mech.hp < 0.35) {
      for (let i = 0; i < 4; i++) {
        const rise = (time * 24 + i * 13) % 42;
        rect(c, "#182630", i * 7 - 12, -95 - rise, 4 + i, 3 + i);
        rect(c, "#ecc18b", i * 7 - 10, -91 - ((time * 33 + i * 11) % 19), 1, 2);
      }
    }
    c.restore();
  }
  root.MechChassis = { draw, background: MechWorldArt.background };
})(globalThis);
