/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const $ = (id) => document.getElementById(id),
    t = (key) => MechI18n.t(key),
    session = MechCampaignSession;
  class CampaignUI {
    constructor(hooks) {
      this.hooks = hooks;
      this.run = null;
      this.preview = null;
      this.logs = [];
      this.storage = true;
      this.radioUntil = 0;
      try {
        this.run = session.restore(
          JSON.parse(localStorage.getItem("iron-veil-campaign-v1") || "null"),
        );
      } catch {
        this.storage = false;
      }
      $("campaign-launch").addEventListener("click", () => hooks.launch());
      $("campaign-log").addEventListener("click", () => this.journal());
      this.menu();
    }
    save() {
      try {
        localStorage.setItem("iron-veil-campaign-v1", JSON.stringify(this.run));
      } catch {
        this.storage = false;
      }
    }
    prepare(player, core, difficulty) {
      this.preview = this.run || session.create(player, core, difficulty);
      return new MechCampaign(this.preview);
    }
    start() {
      if (this.run && this.run.phase !== "mission") {
        this.summary();
        return true;
      }
      this.run ||= this.preview;
      this.save();
      this.menu();
      return false;
    }
    menu() {
      $("campaign-launch").textContent =
        t(
          this.run
            ? this.run.phase === "complete"
              ? "战役记录"
              : "继续归途"
            : "启动归途",
        ) + " ↗";
      $("campaign-save").textContent = t(
        this.storage
          ? this.run
            ? "检查点自动保存"
            : "三张探索关卡 · 六个救援目标"
          : "存储不可用：本次进度仅在当前页面保留。",
      );
    }
    configure(active) {
      $("campaign-hud").hidden = !active;
      $("campaign-radio").hidden = !active;
      $("machine").classList.toggle("campaign-mode", active);
      document.body.classList.toggle("campaign-active", active);
      if (!active) return;
      const locked = !!this.run;
      for (const id of ["enemy", "map"]) $(id).disabled = true;
      for (const id of ["module", "difficulty"]) $(id).disabled = locked;
      document
        .querySelectorAll(".frame-card")
        .forEach((card) => (card.disabled = locked));
    }
    briefing(b, controls) {
      this.logs = [];
      this.say(b.level.intro);
      $("intel-kicker").textContent = "THE LONG WAY HOME";
      $("intel-title").textContent = t(b.level.name);
      $("intel-copy").textContent = t(b.level.intro);
      $("intel-hint").textContent =
        controls.label("guard") +
        " · " +
        t("靠近救援信标并保持防御；清理中继站前的敌军可恢复装甲并保存。");
      this.menu();
    }
    say(text) {
      this.logs.push(text);
      if (this.logs.length > 16) this.logs.shift();
      $("radio-copy").textContent = t(text);
      $("campaign-radio").classList.add("speaking");
      this.radioUntil = performance.now() + 8000;
    }
    event(e, b) {
      if (["radio", "rescue"].includes(e.type) && e.text) this.say(e.text);
      if (e.type === "checkpoint") {
        if (this.run) {
          this.run.checkpoint = e.snapshot;
          this.save();
        }
        if (e.text) this.say(e.text);
        this.menu();
      }
      if (e.type === "end" && b.winner === 0) {
        session.victory(this.run, b.rescues.filter((r) => r.done).length);
        this.save();
        this.menu();
      }
    }
    hud(b, controls) {
      const alive = b.living().length,
        rescued = b.rescues.filter((r) => r.done).length;
      $("campaign-progress").style.width =
        Math.min(100, (b.fighters[0].x / (b.level.width - 165)) * 100) + "%";
      $("campaign-objective").textContent =
        t(alive ? "突破封锁，抵达出口" : "前往出口") +
        " · " +
        Math.max(0, Math.round((b.level.width - 165 - b.fighters[0].x) / 10)) +
        " m";
      $("campaign-count").textContent =
        t("救援") + " " + rescued + "/2 · " + t("敌军") + " " + alive;
      $("checkpoint-state").textContent = t(
        b.checkpointActive ? "检查点已保存" : "寻找中继站",
      );
      if (performance.now() > this.radioUntil)
        $("campaign-radio").classList.remove("speaking");
      const close = b.rescues.find(
        (r) => !r.done && Math.abs(r.x - b.fighters[0].x) < 100,
      );
      $("battle-tip").textContent = close
        ? controls.label("guard") + " · " + t("保持防御 · 救援")
        : t("跳上高台寻找幸存者；地面路线通向出口。");
    }
    dialog(title, copy) {
      this.hooks.pause();
      $("campaign-title").textContent = t(title);
      $("campaign-copy").textContent = copy;
      $("campaign-options").replaceChildren();
      if (!$("campaign-dialog").open) $("campaign-dialog").showModal();
    }
    choice(label, detail, id, fn) {
      const button = document.createElement("button"),
        strong = document.createElement("strong"),
        small = document.createElement("span");
      button.className = "recovery-choice";
      button.dataset.campaignChoice = id;
      strong.textContent = t(label);
      small.textContent = t(detail);
      button.append(strong, small);
      button.addEventListener("click", fn);
      $("campaign-options").append(button);
    }
    summary() {
      const run = this.run;
      if (!run) return;
      const count = run.rescued + (run.result?.rescued || 0);
      this.dialog(
        run.phase === "recovery"
          ? "整备后继续前进"
          : run.phase === "decision"
            ? "归途的最后一盏灯"
            : "归途记录",
        t("已救援") + " " + count + " / 6",
      );
      if (run.phase === "recovery") {
        for (const r of MechOperation.rewards.filter(
          (r) => !run.upgrades.includes(r.id),
        )) {
          this.choice(
            r.title,
            {
              rescue: "后续减伤 10%，下一章装甲完全修复。",
              capacitor: "后续能量恢复 +25%，下一章装甲完全修复。",
              breaker: "后续冲击 +25%，下一章装甲完全修复。",
            }[r.id],
            r.id,
            () => {
              if (!session.upgrade(run, r.id)) return;
              this.save();
              $("campaign-dialog").close();
              this.hooks.reset();
            },
          );
        }
      } else if (run.phase === "decision") {
        $("campaign-copy").textContent =
          t("所有已救援者都在安全区。最后的能源，交给列车还是档案广播？") +
          " " +
          t("已救援") +
          " " +
          count +
          "/6";
        for (const e of ["people", "archive"])
          this.choice(
            e === "people" ? "点亮撤离列车" : "广播旧城档案",
            e === "people"
              ? "让获救的人尽快离开这片废土。"
              : "让旧城的名字与路线被更多人听见。",
            e,
            () => {
              if (!session.finish(run, e)) return;
              this.save();
              this.summary();
              this.menu();
            },
          );
      } else if (run.phase === "complete") {
        const paragraph = document.createElement("p");
        paragraph.textContent = t(
          run.ending === "people"
            ? "列车穿过了最后一道铁幕。你点亮的每一盏灯，都成为归途的一部分。"
            : "广播越过了荒原。获救的人带着旧城的地图出发，失去的名字不再被遗忘。",
        );
        $("campaign-options").append(paragraph);
        this.choice(
          "重新开始归途",
          "返回整备库选择新的机体与核心。",
          "new",
          () => {
            this.run = null;
            this.save();
            this.menu();
            $("campaign-dialog").close();
            this.hooks.reset();
          },
        );
      }
    }
    journal() {
      if (this.run && this.run.phase !== "mission") {
        this.summary();
        return;
      }
      this.dialog("通讯日志", t("归途战役") + " · " + t("检查点自动保存"));
      for (const line of this.logs) {
        const p = document.createElement("p");
        p.textContent = t(line);
        $("campaign-options").append(p);
      }
      if (!this.logs.length)
        $("campaign-copy").textContent =
          t("启动归途后，通讯记录将显示在这里。");
    }
  }
  root.MechCampaignUI = CampaignUI;
})(globalThis);
