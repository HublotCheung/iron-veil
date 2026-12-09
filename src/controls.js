/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */
(function (root) {
  "use strict";
  const C = MechInput,
    $ = (id) => document.getElementById(id),
    t = MechI18n.t;
  class Controls {
    constructor({ command, interrupt, change, unlock }) {
      this.command = command;
      this.interrupt = interrupt;
      this.change = change;
      this.unlock = unlock;
      let saved = {};
      try {
        saved =
          JSON.parse(localStorage.getItem("iron-veil-controls-v4") || "{}") ||
          {};
      } catch {}
      this.config = C.settings(saved);
      this.keys = new Set();
      this.taps = new Set();
      this.touch = new Map();
      this.stick = { x: 0, y: 0, id: null };
      this.padState = {};
      this.padPrevious = {};
      this.padGate = true;
      this.pad = null;
      this.device = null;
      this.capture = null;
      this.editing = false;
      this.orientation = this.getOrientation();
      this.buildBindings();
      this.buildTouch();
      this.setupEditor();
      this.refresh();
      document.addEventListener("keydown", (e) => this.keyDown(e));
      document.addEventListener("keyup", (e) => this.keys.delete(e.code));
      $("controls-open").addEventListener("click", () => this.open());
      $("controls-done").addEventListener("click", () =>
        $("control-settings").close(),
      );
      $("control-settings").addEventListener("close", () => {
        this.capture = null;
        this.clear();
        this.renderBindings();
      });
      $("binding-cancel").addEventListener("click", () => {
        this.capture = null;
        this.renderBindings();
      });
      $("bindings-reset").addEventListener("click", () => {
        this.config.keyboard = C.clone(C.keyboard);
        this.config.gamepad = C.clone(C.gamepad);
        this.capture = null;
        this.clear();
        this.refresh();
        this.save();
        $("binding-message").textContent = t("已恢复默认按键");
      });
      for (const id of [
        "pad-style",
        "stick-deadzone",
        "touch-mode",
        "touch-opacity",
      ]) {
        $(id).addEventListener("input", () => {
          this.config.padStyle = $("pad-style").value;
          this.config.deadzone = Number($("stick-deadzone").value) / 100;
          this.config.touch = $("touch-mode").value;
          this.config.opacity = Number($("touch-opacity").value) / 100;
          this.clear();
          this.refresh();
          this.save();
        });
      }
      $("pad-device").addEventListener("change", () => {
        this.device = Number($("pad-device").value);
        this.clear();
        this.interrupt();
      });
      $("edit-touch").addEventListener("click", () => this.beginEdit());
      $("layout-open").addEventListener("click", () => this.beginEdit());
      $("exit-focus").addEventListener("click", () => {
        this.interrupt();
        this.focus(false);
      });
      window.addEventListener("resize", () => {
        const next = this.getOrientation();
        if (next !== this.orientation) {
          this.orientation = next;
          this.clear();
          this.interrupt();
          this.updateEditor();
        }
        this.renderLayout();
      });
      new ResizeObserver(() => this.renderLayout()).observe($("touch-surface"));
    }
    getOrientation() {
      return matchMedia("(orientation: landscape)").matches
        ? "landscape"
        : "portrait";
    }
    blocked() {
      return (
        !!document.querySelector("dialog[open]") ||
        this.editing ||
        document.hidden
      );
    }
    save() {
      try {
        localStorage.setItem(
          "iron-veil-controls-v4",
          JSON.stringify(this.config),
        );
      } catch {}
      this.change?.();
    }
    open() {
      this.interrupt();
      this.clear();
      this.refresh();
      $("control-settings").showModal();
    }
    focus(on) {
      $("machine").classList.toggle("focus-play", on);
      document.body.classList.toggle("battle-focus", on);
      $("exit-focus").hidden = !on;
      this.clear();
      this.renderLayout();
    }
    clear() {
      this.keys.clear();
      this.taps.clear();
      this.touch.clear();
      this.stick = { x: 0, y: 0, id: null };
      this.padState = {};
      this.padPrevious = {};
      this.padGate = true;
      document
        .querySelectorAll(".touch-action.pressed")
        .forEach((n) => n.classList.remove("pressed"));
      const knob = document.querySelector(".stick-knob");
      if (knob) knob.style.transform = "translate(-50%,-50%)";
    }
    consume() {
      this.taps.clear();
    }
    label(action) {
      return C.keyLabel(
        this.config.keyboard[action][0] || this.config.keyboard[action][1],
      );
    }
    keyDown(e) {
      if (this.capture) {
        e.preventDefault();
        e.stopPropagation();
        if (this.capture.source === "gamepad") {
          if (e.code === "Escape") {
            this.capture = null;
            this.renderBindings();
          }
          return;
        }
        if (e.code === "Delete") {
          this.commitBinding("");
          return;
        }
        if (C.keyValid(e.code) && !e.metaKey) this.commitBinding(e.code);
        else
          $("binding-message").textContent =
            t("请选择普通按键，系统快捷键不可用");
        return;
      }
      if (
        this.blocked() ||
        ["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(
          document.activeElement?.tagName,
        )
      )
        return;
      const action = C.actions.find((a) =>
        this.config.keyboard[a].includes(e.code),
      );
      if (!action) return;
      e.preventDefault();
      if (["pause", "start", "restart"].includes(action)) {
        if (!e.repeat) {
          this.unlock();
          this.command(action);
        }
        return;
      }
      this.keys.add(e.code);
      if (!e.repeat) this.taps.add(action);
    }
    buildBindings() {
      const head = document.createElement("div");
      head.className = "binding-row binding-head";
      for (const name of ["动作", "键盘", "备用键", "手柄", "备用输入"]) {
        const span = document.createElement("span");
        span.textContent = t(name);
        head.append(span);
      }
      $("binding-list").replaceChildren(head);
      for (const action of C.actions) {
        const row = document.createElement("div");
        row.className = "binding-row";
        const label = document.createElement("span");
        label.textContent = t(C.names[action]);
        row.append(label);
        for (const source of ["keyboard", "gamepad"])
          for (let slot = 0; slot < 2; slot++) {
            const button = document.createElement("button");
            button.dataset.bind = action;
            button.dataset.source = source;
            button.dataset.slot = slot;
            button.addEventListener("click", () => {
              this.clear();
              this.capture = { action, slot, source, armed: false };
              $("binding-message").textContent = t(
                source === "keyboard"
                  ? "按下新键；Delete 清除，冲突键自动交换"
                  : "先松开手柄，再按按钮或推动摇杆；冲突输入自动交换",
              );
              this.renderBindings();
            });
            row.append(button);
          }
        $("binding-list").append(row);
      }
    }
    renderBindings() {
      const style =
        this.config.padStyle === "auto"
          ? C.family(this.pad?.id)
          : this.config.padStyle;
      document.querySelectorAll("[data-bind]").forEach((b) => {
        const { bind, source, slot } = b.dataset;
        const active =
          this.capture?.action === bind &&
          this.capture.source === source &&
          this.capture.slot === Number(slot);
        b.textContent = active
          ? "…"
          : source === "keyboard"
            ? C.keyLabel(this.config[source][bind][slot])
            : C.padLabel(this.config[source][bind][slot], style);
        b.classList.toggle("listening", active);
        b.setAttribute(
          "aria-label",
          t(C.names[bind]) +
            " / " +
            t(source === "keyboard" ? "键盘" : "手柄") +
            " " +
            (Number(slot) + 1) +
            ": " +
            b.textContent,
        );
      });
      $("binding-cancel").hidden = !this.capture;
    }
    commitBinding(token) {
      const { source, action, slot } = this.capture;
      C.bind(this.config[source], action, slot, token);
      this.capture = null;
      this.clear();
      this.refresh();
      this.save();
      $("binding-message").textContent = t("已保存；重复输入已交换");
    }
    refresh() {
      $("pad-style").value = this.config.padStyle;
      $("stick-deadzone").value = Math.round(this.config.deadzone * 100);
      $("deadzone-value").textContent =
        Math.round(this.config.deadzone * 100) + "%";
      $("touch-mode").value = this.config.touch;
      $("touch-opacity").value = Math.round(this.config.opacity * 100);
      $("machine").dataset.touch = this.config.touch;
      $("touch-surface").style.setProperty(
        "--touch-opacity",
        this.config.opacity,
      );
      this.renderBindings();
      this.renderLayout();
      this.change?.();
    }
    poll() {
      let pads = [];
      try {
        pads = Array.from(navigator.getGamepads?.() || []).filter(
          (p) => p?.connected,
        );
      } catch {}
      const signature = pads.map((p) => p.index + ":" + p.id).join("|");
      if (signature !== this.padSignature) {
        this.padSignature = signature;
        $("pad-device").replaceChildren();
        for (const pad of pads) {
          const option = document.createElement("option");
          option.value = pad.index;
          option.textContent = pad.id;
          $("pad-device").append(option);
        }
        if (!pads.length) {
          const option = document.createElement("option");
          option.textContent = t("未检测到手柄");
          option.value = "-1";
          $("pad-device").append(option);
        }
      }
      const pad = pads.find((p) => p.index === this.device) || pads[0] || null;
      if (this.pad?.index !== pad?.index || this.pad?.id !== pad?.id) {
        if (this.pad) this.interrupt();
        this.clear();
        this.pad = pad;
        this.device = pad?.index ?? null;
        $("pad-device").value = String(pad?.index ?? -1);
        $("pad-status").textContent = pad
          ? t(
              pad.mapping === "standard"
                ? "手柄已连接"
                : "非标准手柄：请重新绑定",
            )
          : t("连接手柄后按任意按钮");
        $("pad-indicator").textContent = pad
          ? "● " +
            (this.config.padStyle === "auto"
              ? C.family(pad.id)
              : this.config.padStyle)
          : "";
        this.renderBindings();
      }
      this.pad = pad;
      if (this.capture?.source === "gamepad") {
        if (!this.capture.armed) {
          if (C.neutral(pad, this.config.deadzone)) this.capture.armed = true;
        } else {
          const token = C.capturePad(pad);
          if (token) this.commitBinding(token);
        }
        return;
      }
      if (this.blocked()) {
        this.padGate = true;
        this.padState = {};
        return;
      }
      if (this.padGate) {
        if (C.neutral(pad, this.config.deadzone)) this.padGate = false;
        this.padState = {};
        return;
      }
      const next = C.readPad(pad, this.config.gamepad, this.config.deadzone),
        previous = this.padPrevious;
      this.padPrevious = next;
      this.padState = next;
      for (const action of ["pause", "start", "restart"])
        if (next[action] > 0.5 && !(previous[action] > 0.5)) {
          this.unlock();
          this.command(action);
          break;
        }
    }
    read() {
      if (this.blocked()) return {};
      const values = {};
      for (const a of C.actions) {
        const keyboard = this.config.keyboard[a].some(
          (k) => k && this.keys.has(k),
        );
        const touch = Array.from(this.touch.values()).includes(a);
        values[a] = Math.max(
          keyboard || touch || this.taps.has(a) ? 1 : 0,
          this.padState[a] || 0,
        );
      }
      const move = C.clamp(values.right - values.left + this.stick.x, -1, 1);
      return {
        move,
        jump: values.jump > 0.5 || this.stick.y < -0.65,
        crouch: values.crouch > 0.5 || this.stick.y > 0.5,
        melee: values.melee > 0.5,
        shoot: values.shoot > 0.5,
        guard: values.guard > 0.5,
        dash: values.dash > 0.5,
        ult: values.ult > 0.5,
      };
    }
    buildTouch() {
      const surface = $("touch-surface");
      const stick = document.createElement("div");
      stick.id = "touch-stick";
      stick.dataset.control = "stick";
      stick.className = "touch-stick";
      stick.setAttribute("aria-label", t("摇杆：左右移动，上推跳跃，下推下蹲"));
      stick.innerHTML =
        '<span class="stick-axis">↑<br>←　→<br>↓</span><span class="stick-knob"></span>';
      surface.append(stick);
      for (const id of [
        "jump",
        "crouch",
        "melee",
        "shoot",
        "guard",
        "dash",
        "ult",
      ]) {
        const button = document.createElement("button");
        button.dataset.control = id;
        button.className = "touch-action";
        button.type = "button";
        surface.append(button);
      }
      surface.querySelectorAll("[data-control]").forEach((el) => {
        const id = el.dataset.control;
        el.addEventListener("pointerdown", (e) => {
          e.preventDefault();
          el.setPointerCapture(e.pointerId);
          if (this.editing) {
            this.editSelection = id;
            $("layout-target").value = id;
            this.updateEditor();
            this.drag = { id, pointer: e.pointerId };
            return;
          }
          if (this.blocked()) return;
          this.unlock();
          if (id === "stick") {
            if (this.stick.id !== null) return;
            this.stick.id = e.pointerId;
            this.moveStick(e);
            return;
          }
          const action = this.currentLayout()[id].action;
          if (["pause", "start", "restart"].includes(action)) {
            this.command(action);
            return;
          }
          this.touch.set(e.pointerId, action);
          this.taps.add(action);
          el.classList.add("pressed");
        });
        el.addEventListener("pointermove", (e) => {
          if (this.editing && this.drag?.pointer === e.pointerId) {
            const box = surface.getBoundingClientRect(),
              item = this.draft[this.orientation][id];
            item.x = C.clamp(
              ((e.clientX - box.left) / box.width) * 100,
              0,
              100,
            );
            item.y = C.clamp(
              ((e.clientY - box.top) / box.height) * 100,
              0,
              100,
            );
            this.renderLayout();
            this.updateEditor();
            return;
          }
          if (id === "stick" && this.stick.id === e.pointerId)
            this.moveStick(e);
        });
        const release = (e) => {
          if (this.drag?.pointer === e.pointerId) this.drag = null;
          this.touch.delete(e.pointerId);
          if (
            !Array.from(this.touch.values()).includes(
              this.currentLayout()[id]?.action,
            )
          )
            el.classList.remove("pressed");
          if (this.stick.id === e.pointerId) {
            this.stick = { x: 0, y: 0, id: null };
            stick.querySelector(".stick-knob").style.transform =
              "translate(-50%,-50%)";
          }
        };
        el.addEventListener("pointerup", release);
        el.addEventListener("pointercancel", release);
        el.addEventListener("lostpointercapture", release);
      });
    }
    moveStick(e) {
      const rect = $("touch-stick").getBoundingClientRect(),
        radius = rect.width * 0.36;
      let x = (e.clientX - rect.left - rect.width / 2) / radius,
        y = (e.clientY - rect.top - rect.height / 2) / radius;
      const length = Math.hypot(x, y);
      if (length > 1) {
        x /= length;
        y /= length;
      }
      if (length < 0.18) x = y = 0;
      if (y < -0.65 && this.stick.y >= -0.65) this.taps.add("jump");
      this.stick.x = x;
      this.stick.y = y;
      $("touch-stick").querySelector(".stick-knob").style.transform =
        `translate(calc(-50% + ${x * radius}px),calc(-50% + ${y * radius}px))`;
    }
    currentLayout() {
      return (this.editing ? this.draft : this.config.layouts)[
        this.orientation
      ];
    }
    renderLayout() {
      const surface = $("touch-surface");
      if (!surface) return;
      const rect = surface.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const layout = this.currentLayout();
      surface.querySelectorAll("[data-control]").forEach((el) => {
        const id = el.dataset.control,
          item = layout[id],
          p = C.placement(item, rect.width, rect.height);
        Object.assign(el.style, {
          left: p.x + "px",
          top: p.y + "px",
          width: p.size + "px",
          height: p.size + "px",
        });
        el.classList.toggle(
          "layout-selected",
          this.editing && this.editSelection === id,
        );
        if (id !== "stick") {
          el.textContent = t(C.names[item.action]);
          el.setAttribute("aria-label", t(C.names[item.action]));
        }
      });
    }
    setupEditor() {
      this.editSelection = "stick";
      for (const id of Object.keys(this.config.layouts.portrait)) {
        const option = document.createElement("option");
        option.value = id;
        option.textContent = t(id === "stick" ? "摇杆" : C.names[id]);
        $("layout-target").append(option);
      }
      for (const a of C.actions) {
        const option = document.createElement("option");
        option.value = a;
        option.textContent = t(C.names[a]);
        $("layout-action").append(option);
      }
      $("layout-target").addEventListener("change", () => {
        this.editSelection = $("layout-target").value;
        this.updateEditor();
        this.renderLayout();
      });
      for (const id of ["layout-x", "layout-y", "layout-size", "layout-action"])
        $(id).addEventListener("input", () => {
          if (!this.editing) return;
          const item = this.currentLayout()[this.editSelection];
          item.x = Number($("layout-x").value);
          item.y = Number($("layout-y").value);
          item.size = Number($("layout-size").value);
          if (this.editSelection !== "stick")
            item.action = $("layout-action").value;
          this.renderLayout();
          this.updateEditor();
        });
      $("layout-save").addEventListener("click", () => {
        this.config.layouts = this.draft;
        this.endEdit();
        this.save();
      });
      $("layout-cancel").addEventListener("click", () => this.endEdit());
      $("layout-reset").addEventListener("click", () => {
        this.draft[this.orientation] = C.layout(
          this.orientation === "landscape",
        );
        this.updateEditor();
        this.renderLayout();
      });
    }
    async beginEdit() {
      this.interrupt();
      this.clear();
      if (document.fullscreenElement)
        try {
          await document.exitFullscreen();
        } catch {}
      $("control-settings").close();
      this.focus(false);
      this.editing = true;
      this.draft = C.clone(this.config.layouts);
      $("machine").classList.add("layout-editing");
      $("layout-tools").hidden = false;
      this.updateEditor();
      this.renderLayout();
      $("layout-tools").scrollIntoView({
        block: "center",
        behavior: "instant",
      });
    }
    endEdit() {
      this.editing = false;
      this.drag = null;
      this.clear();
      $("machine").classList.remove("layout-editing");
      $("layout-tools").hidden = true;
      this.refresh();
    }
    updateEditor() {
      if (!this.editing) return;
      const item = this.currentLayout()[this.editSelection];
      $("layout-orientation").textContent = t(
        this.orientation === "landscape" ? "横屏布局" : "竖屏布局",
      );
      $("layout-x").value = Math.round(item.x);
      $("layout-y").value = Math.round(item.y);
      $("layout-size").min = this.editSelection === "stick" ? 80 : 44;
      $("layout-size").max = this.editSelection === "stick" ? 180 : 100;
      $("layout-size").value = item.size;
      $("layout-size-value").textContent = Math.round(item.size) + "px";
      $("layout-action").disabled = this.editSelection === "stick";
      $("layout-action").value = item.action;
    }
    snapshot() {
      return {
        config: C.clone(this.config),
        pad: this.pad
          ? {
              id: this.pad.id,
              mapping: this.pad.mapping,
              index: this.pad.index,
            }
          : null,
        editing: this.editing,
        orientation: this.orientation,
        focused: $("machine").classList.contains("focus-play"),
      };
    }
  }
  root.MechControls = Controls;
})(globalThis);
