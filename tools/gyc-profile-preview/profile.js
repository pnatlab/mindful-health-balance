(function initializeAwarenessPreview() {
  "use strict";

  const copy = {
    th: {
      title: "การใส่ใจจากวันก่อน",
      intro: "ลองเลือกเรื่องที่อยากให้ MHB ช่วยสะท้อนจากบันทึกวันก่อนหน้า ก่อนทบทวนวันนี้",
      notice: "ตัวอย่างระหว่างพัฒนา · ไม่เปิดใช้งานหรือบันทึกตัวเลือกนี้ เมื่อโหลดหน้าใหม่จะกลับเป็นปิด",
      mode: "รูปแบบการดูบันทึก", off: "ปิด", auto: "อัตโนมัติ", custom: "กำหนดเอง",
      topics: "เรื่องที่อยากสังเกต", waterRule: "เกณฑ์น้ำ", app: "ใช้เกณฑ์ของ MHB",
      personal: "ใช้เป้าหมายของฉัน", targetLabel: "เป้าหมายน้ำที่บันทึกต่อวัน",
      temporary: "จำตัวเลือกที่กำหนดเองไว้ชั่วคราวเมื่อสลับรูปแบบ",
      reset: "ล้างตัวอย่าง", sources: "เกณฑ์นี้มาจากไหน?",
      inactive: "ปิดการย้อนดูวันก่อน ยังใช้คำสะท้อนรายวันและภาพรวมช่วงเวลาได้ตามปกติ",
      empty: "ยังไม่มีหัวข้อที่เลือก ตัวอย่างนี้จึงปิดอยู่", invalid: "ตัวอย่างปิดอยู่ กรุณาตรวจสอบตัวเลือก",
      invalidTarget: "ตัวอย่างปิดอยู่ เลือกเป้าหมายจากรายการก่อนนะคะ", choose: "เลือกปริมาณ",
      preview: "ตัวอย่างเกณฑ์ที่เลือก", defaults: "เกณฑ์อัตโนมัติของ MHB · รุ่น {version}",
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
      intro: "Explore what MHB could highlight from the previous day’s entries before you review today.",
      notice: "In development · Preview only. Choices stay inactive and unsaved. Reload returns to Off.",
      mode: "Review mode", off: "Off", auto: "Auto", custom: "Custom",
      topics: "Topics to notice", waterRule: "Water comparison", app: "MHB rule",
      personal: "My target", targetLabel: "Daily recorded water target",
      temporary: "Custom choices stay in this preview when you switch modes.",
      reset: "Reset preview", sources: "Where do these guidelines come from?",
      inactive: "Previous-day awareness is off. Daily Reflection and Living Overview are still available.",
      empty: "No topics selected. This preview is inactive.", invalid: "Preview inactive. Check your choices.",
      invalidTarget: "Preview inactive. Choose a target from the list.", choose: "Select an amount",
      preview: "Selected rules", defaults: "MHB Auto rules · Version {version}",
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
      intro: "在回顾今天之前，试着选择希望 MHB 帮你留意的前一天记录。",
      notice: "开发中 · 仅供预览，不会启用提醒或保存选项。重新加载后恢复为关闭。",
      mode: "回顾方式", off: "关闭", auto: "自动", custom: "自定义",
      topics: "想留意的内容", waterRule: "饮水比较方式", app: "使用 MHB 规则",
      personal: "使用我的目标", targetLabel: "每日饮水记录目标",
      temporary: "切换方式时，自定义选项会暂时保留在本次预览中。",
      reset: "重置预览", sources: "这些参考规则来自哪里？",
      inactive: "前一天的提醒已关闭，仍可使用每日反思和生活概览。",
      empty: "尚未选择任何项目，预览处于关闭状态。", invalid: "预览已暂停，请检查选项。",
      invalidTarget: "预览已暂停，请从列表中选择目标。", choose: "请选择饮水量",
      preview: "所选规则预览", defaults: "MHB 自动规则 · 版本 {version}",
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

  function mount(document, registry, resolve, baseTarget) {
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
        add(explanation, "p", describe(comparison));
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

    function render() {
      const mode = Array.from(modeInputs).find(input => input.checked)?.value;
      const preferences = { schemaVersion, policyVersion, mode };
      const personal = mode === "custom" && water.checked && choice.value === "target";
      field("awCustom").hidden = mode !== "custom";
      field("awWaterOptions").hidden = !water.checked;
      field("awTargetLabel").hidden = !personal;
      if (mode === "custom") {
        preferences.custom = {};
        if (water.checked) {
          preferences.custom.water = { choice: choice.value };
          if (personal) preferences.custom.water.targetMl = /^\d+$/.test(target.value) ? Number(target.value) : NaN;
        }
        if (load.checked) preferences.custom.load = { choice: "app" };
      }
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
      render();
    }

    function reset() {
      for (const input of modeInputs) input.checked = input.value === "off";
      water.checked = false;
      load.checked = false;
      choice.value = "app";
      target.value = "";
      details.open = false;
      localize();
    }

    panel.addEventListener("change", render);
    field("awReset").addEventListener("click", reset);
    new MutationObserver(localize).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    reset();
    panel.hidden = false;
  }

  if (typeof module !== "undefined" && module.exports) module.exports = { mount, copy };
  else document.addEventListener("DOMContentLoaded", () => {
    mount(document, window.MHBAwarenessPolicy, window.MHBYesterdayContext.resolveAwarenessPolicy, getHydrationBaseTarget());
  });
})();
