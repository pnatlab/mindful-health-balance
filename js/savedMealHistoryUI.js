(function initializeSavedMealHistoryUI(globalScope) {
  const SUPPORTED_LANGUAGES = Object.freeze(["th", "en", "zh"]);
  const MAX_VISIBLE_ITEMS = 6;
  const TEXT = Object.freeze({
    th: Object.freeze({
      title: "มื้อที่บันทึกไว้",
      helper: "ประวัติมื้อที่ผ่านการบันทึกแล้ว · อ่านอย่างเดียว",
      expand: "แสดงมื้อที่บันทึกไว้",
      collapse: "พับมื้อที่บันทึกไว้",
      count: (count) => `${count} มื้อ`,
      empty: "ยังไม่มีมื้อที่บันทึกไว้",
      manageTitle: "ข้อมูลมื้ออาหารเดิม",
      manageHelper: "ตรวจดูหรือลบเฉพาะมื้อที่เคยบันทึกไว้ การลบไม่เปลี่ยนบันทึกประจำวันหรือไฟล์ที่ส่งออกไปแล้ว",
      deleteHistorical: "ลบมื้อนี้",
      deleteConfirm: "ลบข้อมูลมื้อนี้ออกจากเครื่องนี้ใช่ไหม?",
      deleted: "ลบมื้อที่เลือกแล้ว",
      deleteFailed: "ยังยืนยันการลบไม่ได้ โปรดตรวจข้อมูลก่อนลองอีกครั้ง",
      incomplete: "ข้อมูลมื้ออาหารบางส่วนอ่านไม่ได้อย่างปลอดภัย จึงไม่สามารถแสดงหรือลบส่วนนั้นได้ ข้อมูลเดิมยังอยู่",
      itemCount: (count) => `${count} รายการ`,
      moreItems: (count) => `และอีก ${count} รายการ`,
      labels: Object.freeze({ breakfast: "มื้อเช้า", lunch: "มื้อกลางวัน", dinner: "มื้อเย็น", snack: "ของว่าง", late_meal: "มื้อดึก", custom: "มื้อที่ตั้งเอง", unnamed: "ไม่ระบุ" }),
      mealTypes: Object.freeze({ unspecified: "", stir_fried: "ผัด", boiled: "ต้ม", curry: "แกง", fried: "ทอด", grilled: "ย่าง", steamed: "นึ่ง", broth_based: "อาหารน้ำ", minimally_prepared: "สด / เตรียมน้อย", other: "อื่น ๆ" })
    }),
    en: Object.freeze({
      title: "Saved Meal History",
      helper: "A read-only history of meals that were explicitly saved.",
      expand: "Show saved meal history",
      collapse: "Collapse saved meal history",
      count: (count) => `${count} ${count === 1 ? "meal" : "meals"}`,
      empty: "There are no saved meals yet.",
      manageTitle: "Previously saved meals",
      manageHelper: "Review or delete individual historical meals. Deletion leaves daily records and exported files intact.",
      deleteHistorical: "Delete this meal",
      deleteConfirm: "Delete this meal record from this device?",
      deleted: "Selected meal deleted.",
      deleteFailed: "Deletion could not be confirmed. Review the records before retrying.",
      incomplete: "Some meal records could not be read safely and cannot be displayed or deleted here. Their original data is retained.",
      itemCount: (count) => `${count} ${count === 1 ? "item" : "items"}`,
      moreItems: (count) => `and ${count} more ${count === 1 ? "item" : "items"}`,
      labels: Object.freeze({ breakfast: "Breakfast", lunch: "Lunch", dinner: "Dinner", snack: "Snack", late_meal: "Late meal", custom: "Custom meal", unnamed: "Unspecified" }),
      mealTypes: Object.freeze({ unspecified: "", stir_fried: "Stir-fried", boiled: "Boiled", curry: "Curry", fried: "Fried", grilled: "Grilled", steamed: "Steamed", broth_based: "Broth-based", minimally_prepared: "Minimally prepared", other: "Other" })
    }),
    zh: Object.freeze({
      title: "已保存的餐食记录",
      helper: "已明确保存的餐食只读记录。",
      expand: "显示已保存的餐食记录",
      collapse: "收起已保存的餐食记录",
      count: (count) => `${count} 餐`,
      empty: "还没有已保存的餐食。",
      manageTitle: "以前保存的餐食记录",
      manageHelper: "查看或删除单条历史餐食。删除不会改变每日记录或已导出的文件。",
      deleteHistorical: "删除这一餐",
      deleteConfirm: "从此设备删除这一餐记录？",
      deleted: "已删除所选餐食。",
      deleteFailed: "无法确认删除。请检查记录后再重试。",
      incomplete: "部分餐食记录无法安全读取，因此无法在此显示或删除。原有数据仍保留。",
      itemCount: (count) => `${count} 项`,
      moreItems: (count) => `另有 ${count} 项`,
      labels: Object.freeze({ breakfast: "早餐", lunch: "午餐", dinner: "晚餐", snack: "加餐", late_meal: "夜餐", custom: "自定义餐食", unnamed: "未指定" }),
      mealTypes: Object.freeze({ unspecified: "", stir_fried: "炒", boiled: "煮", curry: "咖喱", fried: "炸", grilled: "烤", steamed: "蒸", broth_based: "汤类", minimally_prepared: "简单处理", other: "其他" })
    })
  });

  function normalizeLanguage(language) {
    return SUPPORTED_LANGUAGES.includes(language) ? language : "th";
  }

  function escapeHtml(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  function cleanText(value) {
    return String(value ?? "").trim();
  }

  function sortSavedMealsNewestFirst(records) {
    return Object.freeze((Array.isArray(records) ? records : []).filter((meal) => meal && typeof meal === "object").slice().sort((left, right) => {
      const leftKey = `${cleanText(left.date)}|${cleanText(left.time)}|${cleanText(left.created_at)}|${cleanText(left.meal_id)}`;
      const rightKey = `${cleanText(right.date)}|${cleanText(right.time)}|${cleanText(right.created_at)}|${cleanText(right.meal_id)}`;
      return rightKey.localeCompare(leftKey);
    }));
  }

  function formatDate(date, language) {
    const value = cleanText(date);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return value;
    const [year, month, day] = value.split("-").map(Number);
    const locale = language === "zh" ? "zh-CN" : language === "en" ? "en-GB" : "th-TH";
    return new Intl.DateTimeFormat(locale, { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(Date.UTC(year, month - 1, day)));
  }

  function projectSavedMeal(meal, runtime, language) {
    const items = (Array.isArray(meal?.items) ? meal.items : []).map((item) => {
      const snapshot = cleanText(item?.display_name_snapshot);
      if (snapshot) return snapshot;
      const reference = runtime?.getFoodReferenceById?.(cleanText(item?.food_id));
      return cleanText(runtime?.getFoodDisplayName?.(reference, language));
    }).filter(Boolean);
    return Object.freeze({
      mealId: cleanText(meal?.meal_id),
      date: cleanText(meal?.date),
      time: cleanText(meal?.time),
      mealName: cleanText(meal?.meal_name),
      mealLabel: cleanText(meal?.meal_label) || "unnamed",
      customMealLabel: cleanText(meal?.custom_meal_label),
      mealType: cleanText(meal?.meal_type) || "unspecified",
      items: Object.freeze(items),
      itemCount: Array.isArray(meal?.items) ? meal.items.length : 0
    });
  }

  function createSavedMealHistoryPanel(options = {}) {
    const root = options.root;
    if (!root) return null;

    const getMeals = typeof options.getMeals === "function" ? options.getMeals : () => [];
    const runtime = options.runtime || {};
    const management = typeof options.inspectHistorical === "function" && typeof options.onDeleteHistorical === "function";
    const confirmAction = options.confirmAction || ((message) => globalScope.confirm(message));
    const panelId = cleanText(options.panelId) || "savedMealHistoryDetails";
    let language = normalizeLanguage(options.language);
    let expanded = management;
    let renderedState = null;
    let renderedMeals = [];
    let status = "";
    let destroyed = false;

    function render() {
      if (destroyed) return;
      const copy = TEXT[language];
      let records = [];
      try {
        if (management) {
          renderedState = options.inspectHistorical();
          records = renderedState?.ok ? renderedState.records : [];
        } else records = getMeals() || [];
      } catch {
        renderedState = null;
        records = [];
      }
      const meals = sortSavedMealsNewestFirst(records).map((meal) => projectSavedMeal(meal, runtime, language));
      renderedMeals = meals;
      const incomplete = management && (!renderedState?.ok || renderedState.entries.length !== meals.length);
      const body = meals.length
        ? meals.map((meal) => {
          const label = meal.mealLabel === "custom" ? meal.customMealLabel : copy.labels[meal.mealLabel] || copy.labels.unnamed;
          const mealType = copy.mealTypes[meal.mealType] || "";
          const facts = [meal.mealLabel !== "unnamed" ? label : "", mealType].filter(Boolean);
          const visibleItems = meal.items.slice(0, MAX_VISIBLE_ITEMS);
          const additionalItemCount = Math.max(0, meal.items.length - visibleItems.length);
          return `
            <li class="saved-meal-history-item">
              <div class="saved-meal-history-item__meta">${escapeHtml([formatDate(meal.date, language), meal.time].filter(Boolean).join(" · "))}</div>
              ${meal.mealName ? `<strong class="saved-meal-history-item__name">${escapeHtml(meal.mealName)}</strong>` : `<strong class="saved-meal-history-item__fallback">${escapeHtml(visibleItems.join(" · "))}</strong>`}
              ${facts.length ? `<span class="saved-meal-history-item__facts">${escapeHtml(facts.join(" · "))}</span>` : ""}
              ${visibleItems.length ? `<span class="saved-meal-history-item__items">${escapeHtml(visibleItems.join(" · "))}${additionalItemCount ? ` · ${escapeHtml(copy.moreItems(additionalItemCount))}` : ""}</span>` : ""}
              ${meal.itemCount ? `<span class="saved-meal-history-item__count">${escapeHtml(copy.itemCount(meal.itemCount))}</span>` : ""}
              ${management ? `<button type="button" class="ghost-button danger-action" data-historical-meal-delete="${escapeHtml(meal.mealId)}">${escapeHtml(copy.deleteHistorical)}</button>` : ""}
            </li>
          `;
        }).join("")
        : "";

      root.innerHTML = `
        <section class="saved-meal-history glass-card" aria-labelledby="savedMealHistoryTitle">
          <div class="saved-meal-history-heading">
            <div>
              <h2 id="savedMealHistoryTitle"${management ? ' tabindex="-1"' : ""}>${escapeHtml(management ? copy.manageTitle : copy.title)}</h2>
              <p>${escapeHtml(management ? copy.manageHelper : copy.helper)}</p>
            </div>
            ${management ? "" : `<button type="button" class="meal-text-button saved-meal-history-toggle" data-saved-meal-history-toggle aria-expanded="${expanded}" aria-controls="${escapeHtml(panelId)}">${escapeHtml(expanded ? copy.collapse : copy.expand)}</button>`}
          </div>
          ${management ? (incomplete ? `<p role="status">${escapeHtml(copy.incomplete)}</p>` : "") : `<p class="saved-meal-history-count"><strong>${meals.length}</strong> ${escapeHtml(copy.count(meals.length))}</p>`}
          <div id="${escapeHtml(panelId)}" class="saved-meal-history-details"${expanded ? "" : " hidden"}>
            ${meals.length ? `<ul class="saved-meal-history-list">${body}</ul>` : incomplete ? "" : `<p class="saved-meal-history-empty">${escapeHtml(copy.empty)}</p>`}
          </div>
          ${management ? `<p class="save-status" role="status" tabindex="-1">${escapeHtml(status ? copy[status] : "")}</p>` : ""}
        </section>
      `;
    }

    function handleClick(event) {
      if (destroyed) return;
      const action = event.target.closest("button");
      if (!action || !root.contains(action)) return;
      if (management && action.hasAttribute("data-historical-meal-delete")) {
        const meal = renderedMeals.find(entry => entry.mealId === action.dataset.historicalMealDelete);
        if (!meal || !renderedState?.ok) return;
        const copy = TEXT[language];
        const identity = [formatDate(meal.date, language), meal.time, meal.mealName || meal.items.join(" · "), meal.mealId].filter(Boolean).join(" · ");
        if (!confirmAction(`${copy.deleteConfirm}\n${identity}`)) return;
        status = "deleteFailed";
        try {
          const latest = options.inspectHistorical();
          if (latest?.ok && latest.raw === renderedState.raw && options.onDeleteHistorical(meal.mealId)?.ok) {
            const result = options.inspectHistorical();
            if (result?.ok && !result.entries.some(entry => cleanText(entry.value?.meal_id) === meal.mealId)) status = "deleted";
          }
        } catch {
          // Report the unconfirmed result; never fall back to a bulk write.
        }
        render();
        (root.querySelector('[data-historical-meal-delete]') || root.querySelector('[role="status"][tabindex]'))?.focus();
        return;
      }
      if (management || !action.hasAttribute("data-saved-meal-history-toggle")) return;
      expanded = !expanded;
      render();
      root.querySelector("[data-saved-meal-history-toggle]")?.focus();
    }
    root.addEventListener("click", handleClick);

    render();
    return Object.freeze({
      render,
      setLanguage(nextLanguage) {
        language = normalizeLanguage(nextLanguage);
        render();
      },
      destroy() {
        destroyed = true;
        root.removeEventListener?.("click", handleClick);
        root.innerHTML = "";
      }
    });
  }

  const api = Object.freeze({ TEXT, MAX_VISIBLE_ITEMS, sortSavedMealsNewestFirst, projectSavedMeal, createSavedMealHistoryPanel });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  globalScope.MHBSavedMealHistoryUI = api;
})(typeof window !== "undefined" ? window : globalThis);
