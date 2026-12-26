(function initializeLivingOverviewEvidence() {
  "use strict";

  const dayMs = 86400000;
  const validDate = (date) => typeof date === "string" && /^\d{4}-\d{2}-\d{2}$/.test(date)
    && Number.isFinite(Date.parse(date + "T00:00:00Z"))
    && new Date(date + "T00:00:00Z").toISOString().slice(0, 10) === date;

  // Dates are local calendar labels. UTC arithmetic only measures their distance.
  function selectSavedRecords(records, { limit, referenceDate }) {
    if (!Array.isArray(records)) throw new TypeError("Expected saved Daily Log rows");
    if (!validDate(referenceDate)) throw new RangeError("Invalid referenceDate");
    if (![7, 14, 30, "7", "14", "30", "all"].includes(limit)) throw new RangeError("Invalid record limit");
    const requestedLimit = limit === "all" ? limit : Number(limit);
    const eligible = [];
    const exclusions = [];
    const totals = new Map();
    records.forEach((record, index) => {
      const date = record?.Date;
      const reason = !validDate(date) ? "invalid_date" : date > referenceDate ? "future_date" : null;
      if (reason) {
        exclusions.push({ index, reason });
        return;
      }
      eligible.push({ index, date, record });
      totals.set(date, (totals.get(date) || 0) + 1);
    });
    eligible.sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : a.index - b.index);
    const selected = requestedLimit === "all" ? eligible : eligible.slice(-requestedLimit);
    const dates = new Map();
    for (const { date, index } of selected) {
      if (!dates.has(date)) dates.set(date, []);
      dates.get(date).push(index);
    }
    const duplicateDates = [];
    for (const [date, indices] of dates) {
      if (totals.get(date) > 1) duplicateDates.push({ date, indices, availableCount: totals.get(date) });
    }
    const earliestDate = selected[0]?.date ?? null;
    const latestDate = selected[selected.length - 1]?.date ?? null;
    const calendarSpanDays = selected.length ? (Date.parse(latestDate) - Date.parse(earliestDate)) / dayMs + 1 : 0;
    const coverage = {
      referenceDate, requestedLimit, eligibleCount: eligible.length, selectedCount: selected.length,
      uniqueDateCount: dates.size, earliestDate, latestDate, calendarSpanDays,
      gapDays: calendarSpanDays - dates.size, duplicateDates,
      partialBoundary: duplicateDates.find(d => d.indices.length < d.availableCount) ?? null,
      invalidDateCount: exclusions.filter(e => e.reason === "invalid_date").length,
      futureDateCount: exclusions.filter(e => e.reason === "future_date").length,
      exclusions
    };
    return { selected, coverage };
  }

  const missing = () => ({ state: "missing", value: null });
  const invalid = () => ({ state: "invalid", value: null });
  const ambiguous = (reason, value = null) => ({ state: "ambiguous", value, reason });
  const observed = (value, state = "recorded") => ({ state, value });
  const derived = value => observed(value, "derived");
  const usable = field => ["recorded", "explicit_zero", "derived"].includes(field.state);
  const blank = value => value == null || (typeof value === "string" && !value.trim());

  function number(value, max = Infinity, precision = null) {
    if (blank(value)) return missing();
    if (typeof value !== "number" && (typeof value !== "string" || !/^\d+(?:\.\d+)?$/.test(value.trim()))) return invalid();
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > max) return invalid();
    if (n === 0) return observed(0, "explicit_zero");
    const rounded = precision ? Math.round(n * precision) / precision : n;
    return rounded === 0 ? derived(0) : observed(rounded);
  }

  function text(value) {
    if (blank(value)) return missing();
    return typeof value === "string" ? observed(value.trim()) : invalid();
  }

  function presence(value) {
    const field = text(value);
    return usable(field) ? derived(true) : field;
  }

  function choice(value, options) {
    const field = text(value);
    if (!usable(field)) return field;
    const key = Object.keys(options).find(k => k === field.value || options[k].includes(field.value));
    return key ? observed(key) : invalid();
  }

  // Saved labels, historical aliases and translated options from activityOptions.
  const activities = {
    officeWork: ["งานออฟฟิศ", "งานออฟฟิศ / ประชุมและเอกสาร", "Office work / meetings & documents", "办公室工作 / 会议与文件"],
    lightCodingAiAssist: ["โค้ดดิ้งเบา ๆ / AI ช่วยงาน", "Light coding / AI-assisted work", "轻量编码 / AI 协助"],
    outdoorWork: ["ทำงานกลางแจ้ง", "ทำงานกลางแจ้ง / ใช้แรงและเสียเหงื่อ", "Outdoor work / heat & physical effort", "户外工作 / 体力与出汗"],
    deepWork: ["Deep work / coding นาน", "Deep work / coding", "Long deep work / coding", "深度工作 / 编程", "长时间 deep work / coding"],
    dentalFocus: ["หมอฟัน", "หมอฟัน / เคสคลินิกละเอียด", "Dentist / detailed clinical cases", "牙科 / 精细临床病例"],
    clinicalShift: ["แพทย์", "แพทย์ / เวรตรวจหรือดูแลคนไข้", "Doctor / clinical shift or patient care", "医生 / 门诊或病患照护"],
    photoshoot: ["ช่างภาพ", "ช่างภาพ / งานถ่ายยาว", "Photographer / long shoot", "摄影师 / 长时间拍摄"],
    marketWatch: ["นักลงทุน", "นักลงทุน / เฝ้าตลาดหรือวิเคราะห์", "Investor / market watch & analysis", "投资者 / 盯盘与分析"],
    otherMeaningfulWork: ["งานอื่น ๆ ที่คุณให้ความสำคัญ", "Other meaningful work", "其他对你重要的工作"],
    badminton: ["แบดมินตัน", "Badminton", "羽毛球"],
    heavyPingPong: ["ปิงปองหนัก", "Heavy ping-pong", "Heavy pingpong", "高强度乒乓球"],
    easyRun: ["Easy run", "轻松跑"],
    shortQualityRun: ["วิ่งคุณภาพระยะสั้น", "Short quality run", "短距离质量跑"],
    longRun: ["Long run", "长距离跑"],
    longWalk: ["เดินเยอะ", "Lots of walking", "走很多路"],
    otherPhysicalActivity: ["การออกกำลังกายอื่น ๆ", "Other physical activities", "其他运动活动"],
    lowSleep: ["นอนน้อย", "Low sleep", "睡眠不足", "睡得少"],
    rest: ["วันพัก", "Rest day", "休息日"],
    lightRecoveryDay: ["วันเบา / ฟื้นตัว", "Light recovery day", "轻恢复日"]
  };

  function list(value) {
    const field = text(value);
    if (!usable(field)) return field;
    const entries = field.value.split("|").map(s => s.trim()).filter(Boolean);
    return entries.length ? observed(entries.sort()) : missing();
  }

  function activityList(value) {
    const entries = list(value);
    if (!usable(entries)) return entries;
    const keys = entries.value.map(label => choice(label, activities).value);
    return keys.includes(null) ? ambiguous("unrecognized_activity") : observed(keys.sort());
  }

  function hydrationComparison(water, activity, load) {
    if (!usable(water)) return water;
    if (!usable(activity)) return ambiguous("activity_context_unavailable");
    const keys = activity.value;
    const has = (...options) => options.some(key => keys.includes(key));
    const outdoor = has("outdoorWork");
    let range;
    if (has("longRun")) range = [3200, 4000];
    else if (has("shortQualityRun", "badminton", "heavyPingPong")) range = [2800, 3300];
    else if (has("easyRun", "longWalk", "photoshoot")) range = [2600, 3000];
    else if (outdoor) range = [2600, 3200];
    else if (has("officeWork", "deepWork", "lightCodingAiAssist", "marketWatch", "clinicalShift", "dentalFocus")
      || (usable(load) && load.value >= 3)) range = [2400, 2800];
    else if (usable(load)) range = [2000, 2400];
    else return ambiguous("load_context_unavailable");
    if (outdoor && has("longRun", "shortQualityRun", "badminton", "heavyPingPong", "easyRun", "longWalk", "photoshoot")) {
      range = [Math.min(range[0] + 300, 3600), Math.min(range[1] + 500, 4000)];
    }
    const [min, max] = range;
    return derived({ min, max, comparison: water.value < min ? "below" : water.value > max ? "above" : "within" });
  }

  function readJson(value, arrayExpected) {
    if (blank(value)) return missing();
    try {
      const parsed = JSON.parse(value);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed) !== arrayExpected) return invalid();
      return arrayExpected && !parsed.length ? missing() : observed(parsed);
    } catch {
      return invalid();
    }
  }

  function drinkFields(row) {
    let profile = readJson(row.Drink_Profile_JSON, true);
    const types = ["water", "black_coffee", "milk_coffee", "tea", "matcha", "cocoa", "coconut_water",
      "juice", "soda", "sweet_drink", "lemon_water", "other"];
    if (usable(profile) && profile.value.some(p => !types.includes(p?.type))) {
      profile = invalid();
    }
    const drinks = usable(profile) ? observed(profile.value.map(p => p.type).sort()) : list(row.Drinks);
    function attribute(name, levels) {
      if (!usable(profile)) return profile;
      const values = profile.value.map(p => p[name]);
      if (values.some(blank)) return ambiguous("profile_attribute_missing");
      if (values.some(v => !levels.includes(v))) return invalid();
      return observed(values.sort());
    }
    const caffeine = attribute("caffeine", ["none", "low", "medium", "high"]);
    const sweetness = attribute("sweetness", ["none", "low", "normal", "high"]);
    function score(value, attributes) {
      const saved = number(value);
      if (!usable(saved)) return saved;
      if (!Number.isInteger(saved.value)) return invalid();
      if (attributes.state === "invalid" || attributes.state === "ambiguous") return ambiguous("incomplete_profile", saved.value);
      if (usable(attributes)) {
        const expected = attributes.value.reduce((sum, level) => sum + ({ none: 0, low: 1, medium: 2, normal: 2, high: 3 })[level], 0);
        if (expected !== saved.value) return ambiguous("profile_score_mismatch", saved.value);
      } else if (saved.value === 0) return ambiguous("normalized_zero", 0);
      return derived(saved.value);
    }
    const caffeineScore = score(row.Caffeine_Score, caffeine);
    const sugarScore = score(row.Sugar_Score, sweetness);
    const count = number(row.Sweet_Drinks_Count);
    const sweetDrinks = count.value === 0 && !usable(sweetness) ? ambiguous("normalized_zero", 0)
      : usable(count) && !Number.isInteger(count.value) ? invalid() : count;
    const highSugar = usable(sweetness) && sweetness.value.includes("high");
    const sweetLoad = highSugar || (usable(sugarScore) && sugarScore.value >= 2) || (usable(sweetDrinks) && sweetDrinks.value > 0)
      || (usable(sweetness) && sweetness.value.includes("normal"));
    return {
      drinks, caffeine, sweetness, caffeineScore, sugarScore, sweetDrinks,
      sweetLoad: sweetLoad ? derived(true) : usable(sugarScore) ? derived(false) : sugarScore,
      highSugar: highSugar ? derived(true) : usable(sugarScore) ? derived(sugarScore.value >= 5) : sugarScore
    };
  }

  function projectRecord({ record: row, date, index }) {
    const amount = number(row.Water_ml);
    const water = amount.value === 0 ? ambiguous("normalized_zero", 0) : amount;
    const activity = activityList(row.Activities);
    const keys = activity.value || [];
    const savedLoad = number(row.Load_Score);
    const rest = keys.length === 1 && keys[0] === "rest";
    const load = savedLoad.value === 0 && !rest ? ambiguous("normalized_zero", 0)
      : usable(savedLoad) ? derived(savedLoad.value) : savedLoad;
    const label = choice(row.Load_Level, {
      high: ["Load สูง", "High load", "High Load", "Load 高"],
      medium: ["Load กลาง", "Moderate Load", "Load 中"],
      light: ["Load เบา", "Light Load", "Load 轻"]
    });
    const level = usable(load) ? derived(load.value >= 6 ? "high" : load.value >= 3 ? "medium" : "light")
      : label.value === "high" ? label : load;
    const highLoad = label.value === "high" && usable(load) && level.value !== "high"
      ? ambiguous("load_label_mismatch") : usable(level) ? derived(level.value === "high") : level;
    const hours = number(row.Sleep_Hours, 16, 100);
    const sleep = usable(hours) ? derived(hours.value < 5 ? "low" : hours.value < 7 ? "okay" : "good")
      : choice(row.Sleep, { low: ["น้อย", "Low", "低", "少"], okay: ["พอใช้", "Okay", "还可以"], good: ["ดี", "Good", "好"] });
    const causes = list(row.Energy_Causes);
    const cues = [];
    if (usable(hours) && hours.value < 6) cues.push("Sleep_Hours");
    if (sleep.value === "low") cues.push("Sleep");
    if (causes.value?.some(c => ["sleep_low", "นอนน้อย", "Low sleep", "睡得少"].includes(c))) cues.push("Energy_Causes");
    if (keys.includes("lowSleep")) cues.push("Activities");
    const lowRecovery = cues.length || usable(sleep) ? derived(cues.length > 0) : hours.state === "invalid" ? hours : sleep;
    const energy = choice(row.Energy, { low: ["ต่ำ", "Low", "低"], medium: ["กลาง", "Medium", "中"], good: ["ดี", "Good", "好"] });
    const context = readJson(row.Practice_Context_JSON, false);
    const practice = context.value || {};
    const fallback = (field, value) => blank(field) ? value : field;
    const type = text(fallback(row.Practice_Type, practice.type));
    const minutes = number(fallback(row.Practice_Minutes, practice.minutes), 1440, 1);
    const fields = {
      water, reference: hydrationComparison(water, activity, load),
      hours, sleep, lowRecovery, activity, load, level, highLoad,
      recoveryOnly: usable(activity) ? derived(keys.every(k => ["rest", "lightRecoveryDay", "lowSleep"].includes(k))) : activity,
      ...drinkFields(row),
      mind: text(row.Mind), feeling: text(row.Mind_Note_Feeling),
      need: text(fallback(row.Mind_Note_Support, row.Support_Need)), note: presence(row.Mind_Note_Text),
      energy, causes, lowEnergy: usable(energy) ? derived(energy.value === "low") : energy,
      minutes: type.value === "none" && minutes.value === 0 ? derived(0) : minutes,
      root: text(fallback(row.Practice_Root, practice.root)), type,
      practiceNote: presence(fallback(row.Practice_Note, practice.note))
    };
    return { index, date, fields, recoveryCues: cues };
  }

  // Metric name, unit and source are independent of the input language and period.
  const inventory = {
    activity: {
      activity: ["selections", "Activities"], recoveryOnly: ["flag", "Activities"],
      load: ["points", "Load_Score,Activities"], level: ["category", "Load_Score,Load_Level"],
      highLoad: ["flag", "Load_Score,Load_Level,Activities"]
    },
    hydration: {
      water: ["ml", "Water_ml"], reference: ["ml", "Water_ml,Activities,Load_Score"]
    },
    sleep: {
      hours: ["hours", "Sleep_Hours"], sleep: ["category", "Sleep,Sleep_Hours"],
      lowRecovery: ["flag", "Sleep_Hours,Sleep,Energy_Causes,Activities"]
    },
    drinks: {
      drinks: ["selections", "Drinks,Drink_Profile_JSON"], caffeine: ["levels", "Drink_Profile_JSON"],
      sweetness: ["levels", "Drink_Profile_JSON"], caffeineScore: ["points", "Caffeine_Score,Drink_Profile_JSON"],
      sugarScore: ["points", "Sugar_Score,Drink_Profile_JSON"], sweetDrinks: ["count", "Sweet_Drinks_Count,Drink_Profile_JSON"],
      sweetLoad: ["flag", "Sweet_Drinks_Count,Sugar_Score,Drink_Profile_JSON"], highSugar: ["flag", "Sugar_Score,Drink_Profile_JSON"]
    },
    mindNote: {
      mind: ["selection", "Mind"], feeling: ["selection", "Mind_Note_Feeling"],
      need: ["selection", "Mind_Note_Support,Support_Need"], note: ["presence", "Mind_Note_Text"]
    },
    energy: {
      energy: ["category", "Energy"], causes: ["selections", "Energy_Causes"], lowEnergy: ["flag", "Energy"]
    },
    practice: {
      minutes: ["minutes", "Practice_Minutes,Practice_Context_JSON"], root: ["selection", "Practice_Root,Practice_Context_JSON"],
      type: ["selection", "Practice_Type,Practice_Context_JSON"], practiceNote: ["presence", "Practice_Note,Practice_Context_JSON"]
    }
  };

  // The inventory lists source metrics before dependents, including activity before reference.
  // A shared category must not conceal a disagreement in the underlying measurements.
  const dependencies = {
    reference: ["water", "activity", "load"], sleep: ["hours"], lowRecovery: ["hours", "sleep"],
    recoveryOnly: ["activity"], level: ["load"], highLoad: ["load", "level"],
    sweetLoad: ["sweetness", "sugarScore", "sweetDrinks"], highSugar: ["sweetness", "sugarScore"]
  };

  function summarize(field, rows, coverage, previous) {
    const counts = { missing: 0, ambiguous: 0, invalid: 0 };
    const byDate = new Map();
    const indices = [];
    const recordValues = [];
    for (const row of rows) {
      const observation = row.fields[field];
      if (!usable(observation)) {
        counts[observation.state]++;
        continue;
      }
      indices.push(row.index);
      recordValues.push(observation.value);
      if (!byDate.has(row.date)) byDate.set(row.date, []);
      byDate.get(row.date).push({ index: row.index, value: observation.value });
    }
    const observations = [];
    const exclusions = [];
    const disputed = new Set((dependencies[field] || []).flatMap(key => previous[key].date.exclusions.map(e => e.date)));
    for (const [date, entries] of byDate) {
      const value = entries[0].value;
      const conflict = entries.some(entry => JSON.stringify(entry.value) !== JSON.stringify(value));
      const reason = conflict ? "conflicting_values" : date === coverage.partialBoundary?.date ? "partial_date"
        : disputed.has(date) ? "conflicting_source" : null;
      if (reason) {
        exclusions.push({ date, reason, entries });
      } else {
        observations.push({ date, value, indices: entries.map(e => e.index) });
      }
    }
    const dateValues = observations.map(o => o.value);
    function stats(values, basis) {
      const eligibleCount = values.length;
      const result = { basis, eligibleCount, denominator: eligibleCount, status: eligibleCount ? "eligible" : "insufficient" };
      if (field === "water") {
        const sum = values.reduce((total, value) => total + value, 0);
        result.average = eligibleCount ? Math.round(sum / eligibleCount) : null;
        result.min = eligibleCount ? values.reduce((a, b) => Math.min(a, b)) : null;
        result.max = eligibleCount ? values.reduce((a, b) => Math.max(a, b)) : null;
      } else if (field === "reference") {
        result.comparisons = { below: 0, within: 0, above: 0 };
        for (const value of values) result.comparisons[value.comparison]++;
      } else if (field === "note" || field === "practiceNote") {
        result.denominator = basis === "record" ? rows.length : coverage.uniqueDateCount;
      } else if (["lowRecovery", "lowEnergy", "highLoad", "recoveryOnly", "sweetLoad", "highSugar"].includes(field)) {
        result.trueCount = values.filter(Boolean).length;
      }
      return result;
    }
    return {
      observationCount: rows.length - counts.missing, counts,
      record: { ...stats(recordValues, "record"), indices },
      date: { ...stats(dateValues, "date"), observations, exclusions,
        conflictCount: exclusions.filter(e => e.reason !== "partial_date").length }
    };
  }

  function collectDomains(rows, coverage) {
    const domains = {};
    const previous = {};
    for (const [domain, definitions] of Object.entries(inventory)) {
      domains[domain] = {};
      for (const [metric, [unit, sources]] of Object.entries(definitions)) {
        const id = domain + "." + metric;
        const evidence = summarize(metric, rows, coverage, previous);
        previous[metric] = evidence;
        domains[domain][metric] = {
          id, domain, metric, unit, sources: sources.split(","),
          ...evidence,
          limitations: [
            ...(domain === "hydration" ? ["positive_water_only", "contextual_not_medical"] : []),
            ...(domain === "activity" ? ["rule_based_load_not_health"] : []),
            ...(domain === "drinks" ? ["no_inference_of_non_consumption"] : []),
            ...(domain === "mindNote" ? ["no_sentiment_inference"] : []),
            ...(evidence.date.exclusions.length ? ["date_eligibility_limited", "record_statistics_include_disputed_dates"] : [])
          ]
        };
      }
    }
    return domains;
  }

  function coOccurrence(rows, highLoad, context) {
    const blocked = new Set([...highLoad.date.exclusions, ...context.date.exclusions].map(e => e.date));
    const pairs = rows.filter(row => usable(row.fields.highLoad) && usable(row.fields[context.metric]));
    const high = pairs.filter(row => row.fields.highLoad.value);
    const joint = high.filter(row => row.fields[context.metric].value);
    const dates = records => [...new Set(records.map(r => r.date).filter(date => !blocked.has(date)))];
    const highDates = dates(high);
    return {
      id: "activity.highLoad+" + context.metric, sources: [highLoad.id, context.id],
      kind: "co_occurrence", limitations: ["same_record_only", "non_causal"],
      record: {
        status: high.length ? "eligible" : "insufficient",
        pairedCount: pairs.length, denominator: high.length, count: joint.length,
        indices: joint.map(r => r.index), highWithoutContext: highLoad.record.trueCount - high.length
      },
      date: {
        status: highDates.length ? "eligible" : "insufficient",
        pairedCount: dates(pairs).length, denominator: highDates.length, count: dates(joint).length,
        dates: dates(joint), excludedDates: [...blocked]
      }
    };
  }

  // The six legacy pairs only. Missing score inputs would enter the legacy engine as zero.
  const pairs = [
    ["water", "load"], ["hours", "load"], ["hours", "caffeineScore"],
    ["sugarScore", "hours"], ["caffeineScore", "load"], ["minutes", "hours"]
  ];
  const normalizedScores = ["load", "sugarScore", "caffeineScore"];

  function correlation(rows, x, y, partialBoundary) {
    const eligible = [];
    const exclusions = [];
    const dates = new Set();
    const reasons = new Set();
    for (const row of rows) {
      const fields = [x, y];
      const missingInput = fields.some(key => !normalizedScores.includes(key) && !usable(row.fields[key]));
      if (missingInput) {
        exclusions.push({ index: row.index, reason: "unpaired" });
        continue;
      }
      const rejected = fields.find(key => !usable(row.fields[key]));
      if (rejected) {
        const reason = row.fields[rejected].state === "invalid" ? "invalid_score" : "ambiguous_normalization";
        reasons.add(reason);
        exclusions.push({ index: row.index, field: rejected, reason });
        continue;
      }
      if (dates.has(row.date)) reasons.add("duplicate_paired_date");
      if (row.date === partialBoundary?.date) reasons.add("partial_date");
      dates.add(row.date);
      eligible.push({ index: row.index, x: row.fields[x].value, y: row.fields[y].value });
    }
    const n = eligible.length;
    if (n < 10) reasons.add("insufficient_pairs");
    if (n >= 10 && ["x", "y"].some(key => eligible.every(pair => pair[key] === eligible[0][key]))) {
      reasons.add("constant_input");
    }
    let coefficient = null;
    if (!reasons.size) {
      const mean = key => eligible.reduce((sum, pair) => sum + pair[key], 0) / n;
      const mx = mean("x");
      const my = mean("y");
      let xy = 0, xx = 0, yy = 0;
      for (const pair of eligible) {
        const dx = pair.x - mx;
        const dy = pair.y - my;
        xy += dx * dy;
        xx += dx * dx;
        yy += dy * dy;
      }
      const r = xy / Math.sqrt(xx * yy);
      if (Number.isFinite(r)) coefficient = Math.max(-1, Math.min(1, r));
      else reasons.add("invalid_variance");
    }
    const magnitude = Math.abs(coefficient);
    const strength = coefficient === null ? null : magnitude < 0.2 ? "unclear" : magnitude < 0.4 ? "weak"
      : magnitude < 0.7 ? "moderate" : "strong";
    return {
      id: "correlation." + x + "." + y, kind: "exploratory_correlation", basis: "record",
      sources: [x, y], denominator: n, uniqueDateCount: dates.size, indices: eligible.map(p => p.index),
      exclusions, reasons: [...reasons], status: reasons.size ? "ineligible" : "eligible",
      coefficient, strength, direction: coefficient === null ? null : strength === "unclear" ? "neutral"
        : coefficient > 0 ? "positive" : "negative",
      phase: coefficient === null ? null : n < 30 ? "tentative" : "observed",
      limitations: ["exploratory_only", "non_causal"]
    };
  }

  function buildLivingOverviewEvidence(records, options) {
    const { selected, coverage } = selectSavedRecords(records, options);
    const rows = selected.map(projectRecord);
    const domains = collectDomains(rows, coverage);
    const high = domains.activity.highLoad;
    return {
      coverage, rows, domains,
      coOccurrences: [coOccurrence(rows, high, domains.sleep.lowRecovery), coOccurrence(rows, high, domains.energy.lowEnergy)],
      correlations: pairs.map(([x, y]) => correlation(rows, x, y, coverage.partialBoundary))
    };
  }

  const api = Object.freeze({ selectSavedRecords, buildLivingOverviewEvidence });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MHBLivingOverviewEvidence = api;
})();
