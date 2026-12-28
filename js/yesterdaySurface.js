(function initializeYesterdaySurface() {
  "use strict";

  const messages = {
    th: {
      title: "การใส่ใจจากวันก่อน",
      yesterday: "เมื่อวาน · {source}",
      historical: "วันก่อนวันที่ {selected} · {source}",
      water: "น้ำที่บันทึก {value} อยู่ในช่วงที่ MHB ชวนสังเกต",
      target: "น้ำที่บันทึก {value} ต่ำกว่าเป้าหมาย {threshold} ที่คุณเลือกไว้",
      load: "โหลดกิจกรรม {value} อยู่ในช่วงโหลดสูงตามเกณฑ์ MHB",
      invitation: "วันนี้อาจลองสังเกตจังหวะของตัวเองดูนะคะ",
      disclosure: "ทำไมจึงแสดงข้อความนี้?",
      source: "Daily Log · {source} · เกณฑ์รุ่น {version}",
      personal: "เป้าหมายที่ยืนยันในโปรไฟล์"
    },
    en: {
      title: "Awareness from the previous day",
      yesterday: "Yesterday · {source}",
      historical: "Day before {selected} · {source}",
      water: "Recorded water was {value}, within the range MHB highlights.",
      target: "Recorded water was {value}, below your {threshold} target.",
      load: "Activity load was {value}, in MHB’s high load range.",
      invitation: "If you like, notice your own pace today.",
      disclosure: "Why am I seeing this?",
      source: "Daily Log · {source} · Policy v{version}",
      personal: "Your target confirmed in Profile"
    },
    zh: {
      title: "前一天的关注内容",
      yesterday: "昨天 · {source}",
      historical: "{selected}的前一天 · {source}",
      water: "饮水记录为 {value}，在 MHB 建议留意的范围内。",
      target: "饮水记录为 {value}，低于你设定的 {threshold} 目标。",
      load: "活动负荷为 {value}，处于 MHB 的高负荷区间。",
      invitation: "如果愿意，今天可以留意一下自己的节奏。",
      disclosure: "为什么显示这些内容？",
      source: "Daily Log · {source} · 规则版本 {version}",
      personal: "你在个人设置中确认的目标"
    }
  };

  const displayed = new WeakMap();

  function clear(panel) {
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    panel.querySelector("details").open = false;
    panel.querySelector("#yesterdayFacts").replaceChildren();
    panel.querySelector("#yesterdayExplanation").replaceChildren();
    panel.querySelector("#yesterdayInvitation").textContent = "";
    const date = panel.querySelector("time");
    date.textContent = "";
    date.dateTime = "";
    displayed.delete(panel);
  }

  function render(panel, result, { today, language, formatDate, policyCopy }) {
    const { observations, selectedDate, yesterday, policy } = result;
    const current = selectedDate === today;
    // Keep the disclosure and its focus intact on unrelated refreshes.
    const identity = JSON.stringify([selectedDate, current, observations]);
    const previous = displayed.get(panel);
    const details = panel.querySelector("details");
    if (identity === previous?.identity && language === previous.language) return;
    if (identity !== previous?.identity) details.open = false;

    const copy = messages[language];
    const labels = policyCopy[language];
    const text = (template, values) => template.replace(/\{(\w+)\}/g, (_, name) => values[name]);
    const number = new Intl.NumberFormat(language, { maximumSignificantDigits: 21 });
    const amount = (value, unit) => text(labels[unit], { value: number.format(value) });
    const add = (parent, tag, label) => {
      const element = panel.ownerDocument.createElement(tag);
      element.textContent = label;
      parent.append(element);
      return element;
    };

    const source = formatDate(yesterday);
    panel.querySelector("#yesterdayTitle").textContent = copy.title;
    const date = panel.querySelector("time");
    date.dateTime = yesterday;
    date.textContent = text(current ? copy.yesterday : copy.historical, { source, selected: formatDate(selectedDate) });
    const invitation = panel.querySelector("#yesterdayInvitation");
    invitation.hidden = !current;
    invitation.textContent = current ? copy.invitation : "";
    details.querySelector("summary").textContent = copy.disclosure;

    const facts = panel.querySelector("#yesterdayFacts");
    const explanation = panel.querySelector("#yesterdayExplanation");
    facts.replaceChildren();
    explanation.replaceChildren();
    add(explanation, "p", text(copy.source, { source, version: policy.policyVersion }));
    for (const observation of observations) {
      const { domain, value, unit, comparison } = observation;
      const recorded = amount(value, unit);
      const threshold = amount(comparison.threshold, comparison.unit);
      const personal = comparison.source === "userDeclaration";
      const item = add(facts, "li", "");
      add(item, "span", domain === "water" ? "💧" : "↗").setAttribute("aria-hidden", "true");
      add(item, "span", text(copy[personal ? "target" : domain], { value: recorded, threshold }));

      const condition = text(labels[comparison.operator], { amount: threshold });
      const origin = personal ? copy.personal : labels[comparison.source];
      add(explanation, "p", `${labels[comparison.explanation.name]} · ${recorded} · ${condition} · ${origin}`);
      add(explanation, "p", labels[comparison.explanation.limit]);
    }
    displayed.set(panel, { identity, language });
    panel.hidden = false;
  }

  function refresh(panel, { profile, engine, selectedDate, today, rolloverPending, readLog, language, formatDate }) {
    const preferences = profile?.confirmed();
    if (!preferences) return clear(panel);
    const result = engine.evaluateYesterdayContext({
      preferences, selectedDate, today, rolloverPending,
      // The engine checks the date and rollover before requesting the snapshot.
      get records() {
        const state = readLog();
        return state.status === "ok" ? state.records : null;
      }
    });
    if (!result.observations.length) return clear(panel);
    render(panel, result, { today, language, formatDate, policyCopy: profile.policyCopy });
  }

  const api = Object.freeze({ refresh, clear });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MHBYesterdaySurface = api;
})();
