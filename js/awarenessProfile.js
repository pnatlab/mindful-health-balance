(function initializeAwarenessProfile() {
  "use strict";

  const copy = {
    th: {
      title: "การใส่ใจจากวันก่อน",
      intro: "เลือกสิ่งที่อยากให้ MHB ชวนสังเกตก่อนอ่านคำสะท้อนรายวัน",
      notice: "เมื่อบันทึกแบบอัตโนมัติหรือกำหนดเอง MHB จะใช้รายการใน Daily Log ของวันก่อนวันที่เลือกที่ตรงตามเกณฑ์เพื่อแสดงข้อมูลในคำสะท้อนรายวัน การตั้งค่านี้อยู่ในเบราว์เซอร์นี้เท่านั้นและไม่รวมในไฟล์ Excel",
      mode: "รูปแบบการดูบันทึก", off: "ปิด", auto: "อัตโนมัติ", custom: "กำหนดเอง",
      topics: "เรื่องที่อยากสังเกต", waterRule: "เกณฑ์น้ำ", app: "ใช้เกณฑ์ของ MHB",
      personal: "ใช้เป้าหมายของฉัน", targetLabel: "เป้าหมายน้ำที่บันทึกต่อวัน",
      temporary: "จำตัวเลือกที่กำหนดเองไว้เมื่อสลับรูปแบบ",
      sources: "เกณฑ์นี้มาจากไหน?",
      inactive: "ปิดการย้อนดูวันก่อน ยังใช้คำสะท้อนรายวันและภาพรวมช่วงเวลาได้ตามปกติ",
      empty: "ยังไม่ได้เลือกหัวข้อ เลือกอย่างน้อยหนึ่งเรื่องหรือเลือกปิด", invalid: "ตรวจสอบตัวเลือกก่อนบันทึก",
      invalidTarget: "เลือกเป้าหมายจากรายการก่อนบันทึก", choose: "เลือกปริมาณ",
      preview: "เกณฑ์ที่เลือก", defaults: "เกณฑ์อัตโนมัติของ MHB · รุ่น {version}",
      save: "บันทึกการตั้งค่าการใส่ใจ",
      discard: "ยกเลิกการแก้ไข",
      forget: "ลืมการตั้งค่าการใส่ใจ",
      forgetConfirm: "ลบการตั้งค่าการใส่ใจและตัวเลือกที่จำไว้ในเบราว์เซอร์นี้ไหม?",
      savedMode: "บันทึกไว้ · {mode}",
      missing: "ยังไม่บันทึก · ปิด",
      dirty: "มีการแก้ไขที่ยังไม่ได้บันทึก",
      saved: "บันทึกการตั้งค่าการใส่ใจแล้ว",
      forgotten: "ลบการตั้งค่าการใส่ใจแล้ว",
      restored: "คืนค่าที่บันทึกไว้แล้ว",
      failed: "บันทึกไม่สำเร็จ โปรดลองอีกครั้ง",
      removeFailed: "ลบไม่สำเร็จ โปรดลองอีกครั้ง",
      unavailable: "ตรวจสอบการตั้งค่าที่บันทึกไว้ไม่ได้ ระบบใช้โหมดปิด ลองกู้ค่าที่บันทึกไว้อีกครั้ง",
      review: "ยังปิดอยู่ โปรดตรวจสอบและบันทึกอีกครั้งเพื่อยืนยันการแสดงข้อมูลในคำสะท้อนรายวัน",
      invalidStored: "การตั้งค่าที่บันทึกไว้ใช้ไม่ได้ ระบบใช้โหมดปิด ลืมการตั้งค่าเดิมก่อนเลือกใหม่",
      conflict: "มีการเปลี่ยนแปลงจากอีกแท็บ ตัวเลือกของคุณยังอยู่ ยกเลิกการแก้ไขเพื่อโหลดค่าล่าสุด",
      latest: "การตั้งค่าล่าสุด · {mode}",
      ml: "{value} มล.", appPoints: "{value} คะแนนของแอป", mhbHeuristic: "เกณฑ์ MHB", userDeclaration: "เป้าหมายของคุณ",
      lte: "มากกว่า 0 และไม่เกิน {amount}", lt: "มากกว่า 0 และต่ำกว่า {amount}", gte: "ตั้งแต่ {amount} ขึ้นไป",
      "aw.water": "น้ำที่บันทึก", "aw.load": "โหลดกิจกรรม",
      "aw.waterWhy": "ใช้ช่วงเดียวกับข้อความเตือนเรื่องน้ำจากบันทึกก่อนหน้า ซึ่งครอบคลุมสองช่วงแรกของแอป",
      "aw.waterTargetWhy": "คุณเลือกปริมาณนี้เพื่อเทียบกับบันทึกเท่านั้น แอปไม่ได้แนะนำปริมาณน้ำเฉพาะบุคคล",
      "aw.waterLimit": "บันทึกอาจมีเพียงบางช่วงและไม่รวมน้ำจากอาหารหรือเครื่องดื่มอื่น จึงบอกไม่ได้ว่าร่างกายได้รับน้ำเพียงพอหรือไม่",
      "aw.loadWhy": "ใช้จุดเริ่มต้นของช่วงโหลดสูงใน MHB คะแนนรวมงาน กีฬา และกิจกรรมพักฟื้นที่บันทึกไว้",
      "aw.loadLimit": "คะแนนนี้บอกความเหนื่อย ความหนักของการออกกำลังกาย หรือความต้องการพักฟื้นไม่ได้",
      waterBase: "ค่าอ้างอิงพื้นฐาน {base} และช่วงที่ปรับตามกิจกรรมใช้แยกจากเกณฑ์นี้ สถานะน้ำเดิมยังเหมือนเดิม",
      research: "MHB กำหนดเกณฑ์ของแอปเอง งานวิจัยช่วยอธิบายข้อจำกัด แต่ไม่ได้ยืนยันเกณฑ์เหล่านี้ทางการแพทย์",
      offline: "อ่านคำอธิบายได้ออฟไลน์ · เปิดต้นฉบับเมื่อออนไลน์",
      efsaWater2010: "ศึกษาน้ำทั้งหมด รวมทั้งน้ำจากอาหารและเครื่องดื่มอื่น",
      whoActivity2020: "ใช้ระยะเวลาและความหนักของกิจกรรม คะแนนของแอปแปลงเป็นนาทีไม่ได้",
      recovery2018: "การฟื้นตัวของนักกีฬาแตกต่างกันในแต่ละคนและแต่ละช่วงเวลา"
    },
    en: {
      title: "Awareness from the previous day",
      intro: "Choose what you’d like to notice before reading your Daily Reflection.",
      notice: "Saving Auto or Custom lets MHB show matching Daily Log entries from the calendar day before your selected date in Daily Reflection. These settings stay in this browser and are excluded from Excel.",
      mode: "Review mode", off: "Off", auto: "Auto", custom: "Custom",
      topics: "Topics to notice", waterRule: "Water comparison", app: "MHB rule",
      personal: "My target", targetLabel: "Daily recorded water target",
      temporary: "Custom choices stay available when you switch modes.",
      sources: "Where do these guidelines come from?",
      inactive: "Previous-day awareness is off. Daily Reflection and Living Overview are still available.",
      empty: "Choose at least one topic or select Off.", invalid: "Check your choices before saving.",
      invalidTarget: "Choose a target from the list before saving.", choose: "Select an amount",
      preview: "Selected rules", defaults: "MHB Auto rules · Version {version}",
      save: "Save awareness settings",
      discard: "Discard changes",
      forget: "Forget awareness settings",
      forgetConfirm: "Remove these settings and remembered choices from this browser?",
      savedMode: "Saved mode · {mode}",
      missing: "No settings saved · Off",
      dirty: "Unsaved changes",
      saved: "Awareness settings saved.",
      forgotten: "Awareness settings forgotten.",
      restored: "Saved settings restored.",
      failed: "Could not save. Please try again.",
      removeFailed: "Could not remove settings. Please try again.",
      unavailable: "Settings could not be verified. Off for now. Discard changes to check again.",
      review: "Off until you review and save again to confirm use in Daily Reflection.",
      invalidStored: "Saved settings are incompatible. Off for now. Forget them to start again.",
      conflict: "Settings changed in another tab. Your draft is intact. Discard changes to load the latest settings.",
      latest: "Latest mode · {mode}",
      ml: "{value} ml", appPoints: "{value} app points", mhbHeuristic: "MHB rule", userDeclaration: "Your target",
      lte: "above 0 and at or below {amount}", lt: "above 0 and below {amount}", gte: "at or above {amount}",
      "aw.water": "Recorded water", "aw.load": "Activity load",
      "aw.waterWhy": "MHB reuses its earlier-log water cue, which covers the low and rising bands.",
      "aw.waterTargetWhy": "You choose this amount for comparing entries. It carries no individual medical recommendation.",
      "aw.waterLimit": "Entries can be partial. They exclude water from food and other drinks and cannot establish hydration.",
      "aw.loadWhy": "MHB uses the start of its high load band. The score includes recorded work, sport and recovery activities.",
      "aw.loadLimit": "Points cannot measure fatigue, exercise intensity or recovery needs.",
      waterBase: "The {base} base reference and activity-adjusted ranges are separate. Your water status stays the same.",
      research: "MHB sets its own rules. Research explains their limits and provides no clinical validation of these thresholds.",
      offline: "Explanations are available offline. Original sources require internet access.",
      efsaWater2010: "Total water includes food moisture and other drinks.",
      whoActivity2020: "Guidance uses duration and intensity. App points cannot be converted to minutes.",
      recovery2018: "Recovery varies between athletes and over time."
    },
    zh: {
      title: "前一天的关注设置",
      intro: "选择你想在阅读每日反思前留意的内容。",
      notice: "保存自动或自定义设置后，MHB 会在每日反思中显示所选日期前一天符合条件的 Daily Log 记录。设置仅保存在此浏览器中，Excel 文件不包含这些设置。",
      mode: "回顾方式", off: "关闭", auto: "自动", custom: "自定义",
      topics: "想留意的内容", waterRule: "饮水比较方式", app: "使用 MHB 规则",
      personal: "使用我的目标", targetLabel: "每日饮水记录目标",
      temporary: "切换模式时会保留自定义选项。",
      sources: "这些参考规则来自哪里？",
      inactive: "前一天的提醒已关闭，仍可使用每日反思和生活概览。",
      empty: "请至少选择一项，或选择关闭。", invalid: "保存前请检查选项。",
      invalidTarget: "请先从列表中选择目标。", choose: "请选择饮水量",
      preview: "所选规则", defaults: "MHB 自动规则 · 版本 {version}",
      save: "保存关注设置",
      discard: "放弃更改",
      forget: "忘记关注设置",
      forgetConfirm: "要删除此浏览器中的关注设置和保留的选项吗？",
      savedMode: "已保存的模式 · {mode}",
      missing: "尚未保存设置 · 关闭",
      dirty: "有未保存的更改",
      saved: "关注设置已保存。",
      forgotten: "已删除关注设置。",
      restored: "已恢复保存的设置。",
      failed: "保存失败，请重试。",
      removeFailed: "删除失败，请重试。",
      unavailable: "无法确认已保存的设置，暂时关闭。请放弃更改后重新检查。",
      review: "目前已关闭。请检查设置并重新保存，确认在每日反思中显示相关内容。",
      invalidStored: "已保存的设置不兼容，暂时关闭。请先忘记原设置再重新选择。",
      conflict: "另一个标签页更改了设置。草稿已保留。放弃更改即可加载最新设置。",
      latest: "最新模式 · {mode}",
      ml: "{value} 毫升", appPoints: "{value} 分（应用评分）", mhbHeuristic: "MHB 规则", userDeclaration: "你的目标",
      lte: "大于 0 且不超过 {amount}", lt: "大于 0 且低于 {amount}", gte: "达到 {amount} 或以上",
      "aw.water": "饮水记录", "aw.load": "活动负荷",
      "aw.waterWhy": "沿用 MHB 查看以往记录时的饮水提示范围，涵盖应用中的前两个区间。",
      "aw.waterTargetWhy": "这个数值由你选择，仅用于比较记录，应用不会据此提供个人医疗建议。",
      "aw.waterLimit": "记录可能只覆盖部分时段，也不包括食物和其他饮品中的水分，无法判断身体是否获得了足够的水分。",
      "aw.loadWhy": "沿用 MHB 高负荷区间的起点。评分包括记录的工作、运动和恢复活动。",
      "aw.loadLimit": "分数无法衡量疲劳程度、运动强度或恢复需求。",
      waterBase: "基础参考值 {base} 和随活动调整的范围另有用途，饮水状态保持原有判断方式。",
      research: "应用规则由 MHB 制定。研究资料帮助说明适用范围，并未对这些阈值进行临床验证。",
      offline: "说明可离线阅读，查看原文需要联网。",
      efsaWater2010: "总水分包括食物和其他饮品中的水分。",
      whoActivity2020: "指南按时长和强度描述活动，应用评分无法换算成分钟。",
      recovery2018: "运动员的恢复情况因人而异，也会随时间变化。"
    }
  };

  function mount(document, registry, resolve, baseTarget, store, host) {
    const panel = document.querySelector("#awarenessPreview");
    if (!panel) return;
    const field = id => panel.querySelector("#" + id);
    const modeInputs = panel.querySelectorAll('input[name="awMode"]');
    const water = field("awWater");
    const load = field("awLoad");
    const choice = field("awChoice");
    const target = field("awTarget");
    const result = field("awResult");
    const details = field("awSources");
    const explanation = field("awExplanation");
    const { schemaVersion, policyVersion, rules, sources } = registry;
    const bounds = rules.find(rule => rule.domain === "water").custom.target;
    const defaults = resolve({ schemaVersion, policyVersion, mode: "auto" });
    let language;
    let snapshot;
    let baseline;
    let conflict = false;
    let feedback = "";

    function text(key, values = {}) {
      return copy[language][key].replace(/\{(\w+)\}/g, (_, name) => values[name]);
    }

    function amount(value, unit = "ml") {
      return text(unit, { value: value.toLocaleString(document.documentElement.lang) });
    }

    function add(parent, tag, label) {
      const item = document.createElement(tag);
      item.textContent = label;
      parent.append(item);
      return item;
    }

    function describe(comparison) {
      const { explanation, source, operator, threshold, unit, domain } = comparison;
      const icon = domain === "water" ? "💧" : "↗";
      const condition = text(operator, { amount: amount(threshold, unit) });
      return `${icon} ${text(explanation.name)} · ${condition} · ${text(source)}`;
    }

    function showExplanation(policy) {
      explanation.replaceChildren();
      if (policy.mode === "custom") {
        add(explanation, "h4", text("preview"));
        for (const comparison of policy.comparisons) {
          add(explanation, "p", describe(comparison));
          if (comparison.source === "userDeclaration") add(explanation, "p", text(comparison.explanation.why));
        }
      }
      add(explanation, "h4", text("defaults", { version: defaults.policyVersion }));
      for (const comparison of defaults.comparisons) {
        const { why, limit } = comparison.explanation;
        add(explanation, "p", describe(comparison)).className = "aw-rule";
        add(explanation, "p", text(why));
        if (comparison.domain === "water") add(explanation, "p", text("waterBase", { base: amount(baseTarget) }));
        add(explanation, "p", text(limit));
      }
      add(explanation, "h4", text("offline"));
      add(explanation, "p", text("research"));
      for (const comparison of defaults.comparisons) {
        for (const id of comparison.explanation.context) {
          const source = sources[id];
          const link = add(explanation, "a", `${source.organization} · ${source.year} · ${source.title}`);
          link.href = source.url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          add(explanation, "p", text(id));
        }
      }
    }

    function draft() {
      const mode = Array.from(modeInputs).find(input => input.checked)?.value;
      const preferences = { schemaVersion, policyVersion, mode };
      const personal = mode === "custom" && water.checked && choice.value === "target";
      if (mode === "custom") {
        preferences.custom = {};
        if (water.checked) {
          preferences.custom.water = { choice: choice.value };
          if (personal) preferences.custom.water.targetMl = /^\d+$/.test(target.value) ? Number(target.value) : NaN;
        }
        if (load.checked) preferences.custom.load = { choice: "app" };
      }
      return preferences;
    }

    function dirty(preferences = draft()) {
      return JSON.stringify(preferences) !== baseline;
    }

    function render() {
      const preferences = draft();
      const personal = preferences.custom?.water?.choice === "target";
      field("awCustom").hidden = preferences.mode !== "custom";
      field("awWaterOptions").hidden = !water.checked;
      field("awTargetLabel").hidden = !personal;
      const policy = resolve(preferences);
      result.replaceChildren();
      if (policy.mode === "off") {
        const message = policy.reason === "off" ? "inactive" : policy.reason === "empty_custom" ? "empty"
          : personal ? "invalidTarget" : "invalid";
        add(result, "p", text(message));
      } else {
        for (const comparison of policy.comparisons) add(result, "p", describe(comparison));
      }
      if (personal && policy.mode === "off") target.setAttribute("aria-invalid", "true");
      else target.removeAttribute("aria-invalid");
      showExplanation(policy);
      const changed = dirty(preferences);
      const invalid = policy.mode !== preferences.mode;
      const blocked = ["invalid", "unsupported_schema", "unavailable"].includes(snapshot.status);
      field("awSave").disabled = invalid || conflict || blocked || (!changed && snapshot.status === "saved");
      field("awDiscard").disabled = !changed && !conflict && snapshot.status !== "unavailable";
      field("awForget").hidden = snapshot.status === "missing" || snapshot.status === "unavailable";
      field("awForget").disabled = conflict;
      const status = [];
      if (snapshot.status === "saved") status.push(text(conflict ? "latest" : "savedMode", { mode: text(snapshot.record.mode) }));
      else if (snapshot.status === "missing") status.push(text("missing"));
      else if (snapshot.status === "review") status.push(text("review"));
      else if (snapshot.status === "unavailable") status.push(text("unavailable"));
      else status.push(text("invalidStored"));
      if (changed) status.push(text("dirty"));
      if (conflict) status.push(text("conflict"));
      if (feedback) status.push(text(feedback));
      field("awStatus").textContent = status.join(" · ");
    }

    function localize() {
      language = document.documentElement.lang.split("-")[0];
      for (const item of panel.querySelectorAll("[data-aw]")) item.textContent = text(item.dataset.aw);
      const selected = target.value;
      target.replaceChildren();
      add(target, "option", text("choose")).value = "";
      for (let value = bounds.min; value <= bounds.max; value += bounds.step) {
        add(target, "option", amount(value)).value = String(value);
      }
      target.value = selected;
      if (snapshot) render();
    }

    function restore(next, message = "") {
      snapshot = next;
      const settings = next.record || next.review;
      const custom = settings?.custom;
      for (const input of modeInputs) input.checked = input.value === (settings?.mode ?? "off");
      water.checked = Boolean(custom?.water);
      load.checked = Boolean(custom?.load);
      choice.value = custom?.water?.choice ?? "app";
      target.value = String(custom?.water?.targetMl ?? "");
      baseline = JSON.stringify(draft());
      conflict = false;
      feedback = message;
      render();
      host.updateProfileDataActions?.();
    }

    function refresh() {
      const next = store.read();
      if (next.raw === snapshot.raw && next.status === snapshot.status) return;
      if (!dirty() && !conflict) {
        restore(next);
        return;
      }
      snapshot = next;
      conflict = true;
      feedback = "";
      render();
      host.updateProfileDataActions?.();
    }

    function commit(forget) {
      if (conflict) return false;
      const change = forget ? store.forget(snapshot) : store.save(snapshot, draft());
      if (change.outcome === "forgotten" || change.outcome === "saved" || change.outcome === "unchanged") {
        restore(change.snapshot, change.outcome === "unchanged" ? "" : change.outcome);
        return true;
      }
      conflict = change.outcome === "conflict" || change.snapshot.raw !== snapshot.raw;
      snapshot = change.snapshot;
      feedback = conflict ? "" : forget ? "removeFailed" : "failed";
      render();
      host.updateProfileDataActions?.();
      return false;
    }

    panel.addEventListener("change", () => {
      feedback = "";
      render();
    });
    field("awSave").addEventListener("click", () => {
      if (!field("awSave").disabled) commit(false);
    });
    field("awDiscard").addEventListener("click", () => {
      const next = store.read();
      if (next.status === "unavailable") {
        snapshot = next;
        feedback = "";
        render();
        return;
      }
      restore(next, "restored");
    });
    field("awForget").addEventListener("click", () => {
      if (!conflict && host.confirm(text("forgetConfirm"))) commit(true);
    });
    host.addEventListener("storage", event => {
      if (event.key === null || event.key === host.MHBAwarenessPreferences.key) refresh();
    });
    host.addEventListener("pageshow", refresh);
    host.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) refresh();
    });
    new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    localize();
    restore(store.read());
    panel.hidden = false;
    return Object.freeze({
      refresh,
      confirmed() {
        refresh();
        return snapshot.effective.mode === "off" ? null : snapshot.record;
      },
      policyCopy: copy,
      hasSaved: () => snapshot.status !== "missing" && snapshot.status !== "unavailable",
      effective: () => snapshot.effective,
      forgetForProfileDelete: () => commit(true)
    });
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { mount, copy };
  else document.addEventListener("DOMContentLoaded", () => {
    const store = window.MHBAwarenessPreferences.createStore(() => window.localStorage);
    window.MHBAwarenessProfile = mount(document, window.MHBAwarenessPolicy,
      window.MHBYesterdayContext.resolveAwarenessPolicy, getHydrationBaseTarget(), store, window);
    updateProfileDataActions();
  });
})();
