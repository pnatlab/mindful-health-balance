(function initializeLivingOverviewReflection() {
  "use strict";

  // Order breaks equal-coverage ties. Energy and practice can only supply context.
  const anchors = {
    hydration: ["water"],
    sleep: ["hours", "sleep", "lowRecovery"],
    activity: ["highLoad", "activity"],
    drinks: ["caffeine", "sweetness", "drinks", "caffeineScore", "sugarScore"],
    mindNote: ["note", "need", "feeling", "mind"]
  };

  const labels = {
    auto: ["ภาพรวมช่วงนี้", "these topics", "这些主题"],
    hydration: ["ปริมาณน้ำ", "water intake", "饮水量"],
    sleep: ["การนอนและการพักผ่อน", "sleep and recovery", "睡眠与恢复"],
    activity: ["กิจกรรม", "activity", "活动"],
    drinks: ["เครื่องดื่ม", "drinks", "饮品"],
    mindNote: ["บันทึกใจ", "Mind Note", "心情记录"],
    water: ["ปริมาณน้ำที่บันทึก", "recorded water intake", "记录的饮水量"],
    hours: ["เวลานอน", "sleep duration", "睡眠时长"],
    load: ["ภาระกิจกรรมที่แอปประเมิน", "estimated activity load", "应用估算的活动负荷"],
    caffeineScore: ["ระดับคาเฟอีนที่แอปประเมิน", "the app’s caffeine estimate", "应用估算的咖啡因水平"],
    sugarScore: ["ระดับความหวานที่แอปประเมิน", "the app’s sweetness estimate", "应用估算的甜度"],
    minutes: ["เวลาที่ใช้ฝึก", "practice time", "练习时长"],
    caffeine: ["ระดับคาเฟอีน", "caffeine levels", "咖啡因水平"],
    sweetness: ["ระดับความหวาน", "sweetness levels", "甜度"],
    need: ["สิ่งที่อยากให้ช่วยดูแล", "personal needs", "当时的需要"],
    feeling: ["ความรู้สึก", "feelings", "感受"],
    mind: ["ภาวะใจ", "states of mind", "心境"]
  };

  function localized(language) {
    const index = ["th", "en", "zh"].indexOf(language);
    if (index < 0) throw new RangeError("Unsupported reflection language");
    const say = (th, en, zh) => [th, en, zh][index];
    const label = key => labels[key][index];
    const number = value => value.toLocaleString(say("th-TH", "en-US", "zh-CN"), { maximumSignificantDigits: 21 });
    const days = n => number(n) + say(" วัน", n === 1 ? " date" : " dates", " 天");
    const records = n => number(n) + say(" บันทึก", n === 1 ? " record" : " records", " 条记录");
    return { say, label, days, records, number };
  }

  function thaiStyle({ displayName, addressStyle, preferredTone, resolvedAddress }) {
    // The app supplies its resolved Profile address. Standalone callers can pass a known style.
    const name = typeof displayName === "string" ? displayName.trim() : "";
    const title = ["senior_name", "sibling"].includes(addressStyle) ? "พี่" :
      ["polite_name", "formal"].includes(addressStyle) ? "คุณ" : "";
    const separator = /^[\u0e01-\u0e4e]+$/u.test(name) ? "" : " ";
    const address = resolvedAddress ?? (title && name ? title + separator + name :
      ["name_only", "name"].includes(addressStyle) ? name : "");
    const closing = {
      gentle: "ค่อย ๆ อ่านเท่าที่อยากอ่านก็พอนะคะ",
      concise: "เท่านี้ก่อนนะคะ",
      data_first: "หนูอ่านจากบันทึกที่เลือกไว้เท่านี้ค่ะ",
      friendly: "เราแวะดูด้วยกันเท่านี้ก่อนก็ได้ค่ะ",
      mindful: "ความหมายของช่วงนี้ยังเป็นของคนที่บันทึกเสมอค่ะ"
    };
    const aliases = { evidence: "data_first", companion: "friendly", practice_gentle: "mindful" };
    const tone = Object.hasOwn(aliases, preferredTone) ? aliases[preferredTone] : preferredTone;
    return { opening: address ? address + " คะ " : "", closing: Object.hasOwn(closing, tone) ? closing[tone] : "" };
  }

  function pickThemes(domains, focus) {
    const choices = [];
    for (const [domain, keys] of Object.entries(anchors)) {
      if (focus !== "auto" && focus !== domain) continue;
      const candidates = keys.map(key => domains[domain][key]).filter(metric =>
        metric.date.status === "eligible" && metric.date.eligibleCount > 0);
      if (candidates.length) choices.push(candidates.sort(compareCoverage)[0]);
    }
    choices.sort(compareCoverage);
    // A second independent theme must have support on more than one date.
    return choices.slice(0, choices[1]?.date.eligibleCount > 1 ? 2 : 1);
  }

  function compareCoverage(a, b) {
    return b.date.eligibleCount - a.date.eligibleCount || a.date.conflictCount - b.date.conflictCount;
  }

  function describe(metric, { say, days, label, number }) {
    const { observations, eligibleCount: n, trueCount, min, max, average } = metric.date;
    const values = observations.map(o => o.value);
    const first = values[0];
    const count = days(n);
    const key = metric.metric;
    switch (key) {
      case "water":
        if (n === 1) return ["waterSnapshot", { ml: first }, say(
          `มีเพียงวันเดียวที่ใช้ข้อมูลปริมาณน้ำได้ วันนั้นบันทึกไว้ ${number(first)} มล. ค่ะ`,
          `Only one date had a usable water amount. You recorded ${number(first)} ml that day.`,
          `只有 1 天的饮水记录可用，那天记录了 ${number(first)} 毫升。`)];
        if (min === max) return ["sameWaterAmount", { ml: min }, say(
          `ใน ${count}ที่มีบันทึกปริมาณน้ำ (ไม่นับค่า 0) บันทึกไว้เท่ากันที่ ${number(min)} มล. ค่ะ`,
          `On all ${count} with a positive water entry, you recorded ${number(min)} ml each day.`,
          `有 ${count}的饮水量大于零，每天都记录了 ${number(min)} 毫升。`)];
        return ["positiveWaterMean", { average, min, max }, say(
          `จาก ${count}ที่มีบันทึกปริมาณน้ำ (ไม่นับค่า 0) เฉลี่ยวันละ ${number(average)} มล. โดยแต่ละวันบันทึกไว้ ${number(min)}–${number(max)} มล. ค่ะ`,
          `Across ${count} with a positive water amount, you recorded an average of ${number(average)} ml per day, ranging from ${number(min)} to ${number(max)} ml.`,
          `有 ${count}的饮水量大于零，日均记录 ${number(average)} 毫升，每天的记录在 ${number(min)} 至 ${number(max)} 毫升之间。`)];
      case "hours": {
        const low = values.reduce((a, b) => Math.min(a, b));
        const high = values.reduce((a, b) => Math.max(a, b));
        if (low === high) return ["sleepDuration", { hours: low }, say(
          `มีบันทึกเวลานอน ${number(low)} ชั่วโมงอยู่ ${count}ค่ะ`,
          `Sleep was logged as ${number(low)} ${low === 1 ? "hour" : "hours"} on ${count}.`,
          `有 ${count}的睡眠时长记为 ${number(low)} 小时。`)];
        return ["sleepVariation", { min: low, max: high }, say(
          `ใน ${count}ที่มีข้อมูล เวลานอนที่บันทึกไว้มีตั้งแต่ ${number(low)} ถึง ${number(high)} ชั่วโมงค่ะ`,
          `Across ${count}, recorded sleep ranged from ${number(low)} to ${number(high)} hours.`,
          `${count}的睡眠记录中，时长从 ${number(low)} 到 ${number(high)} 小时不等。`)];
      }
      case "sleep":
        if (new Set(values).size > 1) return ["sleepCategory", { varied: true }, say(
          `ใน ${count}ที่มีข้อมูลการนอน ระดับที่บันทึกไว้ต่างกันค่ะ แต่ละระดับยังบอกเวลานอนเป็นชั่วโมงไม่ได้`,
          `The sleep categories differed across ${count}. Categories alone can’t tell us how many hours you slept.`,
          `这 ${count}的睡眠等级有所不同。仅凭等级无法判断睡了几个小时。`)];
        return ["sleepCategory", { varied: false }, say(
          `มีข้อมูลการนอนเป็นระดับอยู่ ${count} เลยขออ่านเท่าที่มีโดยไม่แปลงเป็นชั่วโมงนะคะ`,
          `There are sleep categories for ${count}. We can read them without guessing the hours.`,
          `有 ${count} 记录了睡眠等级，我们可以保留这些描述，无需推算时长。`)];
      case "lowRecovery":
        return ["recoveryCue", { count: trueCount }, say(
          `MHB พบสัญญาณว่าอาจพักผ่อนน้อย ${number(trueCount)} จาก ${count}ที่มีข้อมูลการพักผ่อนค่ะ`,
          `The app flagged a possible lack of rest on ${number(trueCount)} of ${count} with recovery information.`,
          `在有恢复信息的 ${count}中，应用在其中 ${number(trueCount)} 天识别到休息偏少的线索。`)];
      case "highLoad":
        if (!trueCount) return ["loadCoverage", { count: n }, say(
          `มีข้อมูลภาระกิจกรรมอยู่ ${count} ตัวเลขนี้บอกไม่ได้ว่าแต่ละวันรู้สึกเหนื่อยแค่ไหนค่ะ`,
          `MHB estimated activity load for ${count}. The estimate can’t tell us how those days felt.`,
          `有 ${count}的活动负荷估算。这些估算无法说明你当时的感受。`)];
        return ["highLoad", { count: trueCount }, say(
          `จาก ${count}ที่มีข้อมูลภาระกิจกรรม แอปประเมินว่าอยู่ในระดับสูง ${number(trueCount)} วันค่ะ ส่วนวันไหนรู้สึกหนักแค่ไหน ตัวเลขนี้บอกแทนเราไม่ได้`,
          `Of ${count} with activity load estimates, ${number(trueCount)} fell in the app’s high category. That estimate can’t tell us how demanding those days felt.`,
          `在有活动负荷估算的 ${count}中，应用将其中 ${number(trueCount)} 天归为较高负荷。单凭这个估算，无法判断当时实际有多累。`)];
      case "activity":
      case "drinks":
        return ["recordedSelection", { count: n }, say(
          `มีบันทึก${label(key)}อยู่ ${count}ค่ะ`,
          `You recorded ${label(key)} on ${count}.`, `有 ${count}记录了${label(key)}。`)];
      case "caffeine":
      case "sweetness": {
        const varied = new Set(values.flat()).size > 1;
        if (varied) return ["drinkLevels", { varied }, say(
          `เมื่อดูเครื่องดื่มที่บันทึกไว้ใน ${count} มี${label(key)}มากกว่าหนึ่งระดับค่ะ`,
          `The drinks logged across ${count} include different ${label(key)}.`,
          `在这 ${count}的饮品记录里，${label(key)}有不同的等级。`)];
        const level = first[0];
        const levelName = {
          none: say("ไม่มี", "none", "无"), low: say("ต่ำ", "low", "低"),
          medium: say("ปานกลาง", "medium", "中"), normal: say("ปกติ", "normal", "正常"),
          high: say("สูง", "high", "高")
        }[level];
        return ["drinkLevel", { varied, level }, say(
          `ใน ${count}ที่บันทึก${label(key)}ของเครื่องดื่มไว้ ระบุว่า “${levelName}” ค่ะ`,
          `On ${count} with recorded ${label(key)}, the drink entries show “${levelName}”.`,
          `有 ${count}记录了饮品的${label(key)}，记录为“${levelName}”。`)];
      }
      case "sugarScore":
      case "caffeineScore":
        return ["drinkEstimate", { count: n }, say(
          `มีข้อมูล${label(key)}จากเครื่องดื่มใน ${count}ค่ะ`,
          `The drink records include ${label(key)} for ${count}.`,
          `有 ${count}的饮品记录包含${label(key)}。`)];
      case "note":
        return ["notePresence", { count: n }, say(
          `มีข้อความในบันทึกใจอยู่ ${count}ค่ะ ความหมายของแต่ละข้อความยังเป็นของคนที่เขียนไว้เสมอ`,
          `You left a Mind Note on ${count}. What those words mean is yours to decide.`,
          `有 ${count}写下了心情笔记。那些文字的意义，由你自己决定。`)];
      case "need":
      case "feeling":
      case "mind":
        return ["mindSelection", { count: n }, say(
          `มีบันทึก${label(key)}อยู่ ${count}ค่ะ สิ่งที่เลือกไว้ในแต่ละวันมีความหมายอย่างไร คนที่บันทึกคงรู้ดีที่สุดนะคะ`,
          `You recorded ${label(key)} on ${count}. What those choices meant at the time is yours to decide.`,
          `有 ${count}记录了${label(key)}。其中的含义，由你自己来理解。`)];
    }
  }

  function contextFor(metric, evidence, { say, days, number }) {
    if (metric.metric === "water") {
      const reference = evidence.domains.hydration.reference;
      const { status, comparisons, eligibleCount } = reference.date;
      if (status !== "eligible" || !eligibleCount) return null;
      const { below, within, above } = comparisons;
      const total = metric.date.eligibleCount;
      const coverage = total === 1 ? say(
        "MHB เลือกช่วงเปรียบเทียบจากกิจกรรมที่บันทึกไว้ในวันนั้นได้",
        "MHB could choose a comparison range from that day’s recorded activity",
        "MHB 根据当天记录的活动选出了饮水量对照范围") : say(
        `MHB เลือกช่วงเปรียบเทียบตามกิจกรรมที่บันทึกไว้ได้ ${number(eligibleCount)} จาก ${number(total)} วัน`,
        `MHB could use activity information to choose a water comparison range for ${number(eligibleCount)} of those ${number(total)} dates`,
        `在这 ${number(total)} 天里，有 ${number(eligibleCount)} 天的活动信息足够让 MHB 选出当天的饮水量对照范围`);
      const distribution = say(
        `ต่ำกว่าช่วง ${number(below)} วัน อยู่ในช่วง ${number(within)} วัน และสูงกว่าช่วง ${number(above)} วัน`,
        `The recorded amounts fell below their ranges on ${days(below)}, within them on ${days(within)} and above them on ${days(above)}`,
        `${number(below)} 天低于当天的范围，${number(within)} 天在范围内，${number(above)} 天高于范围`);
      const limit = say(
        "การเปรียบเทียบนี้ไม่ได้บอกว่าร่างกายต้องการน้ำเท่าไรนะคะ",
        "These ranges don’t tell you how much water your body needs.",
        "这些范围只用于比较记录，不能说明身体需要多少水。");
      return [reference, "contextualRange", { ...comparisons },
        coverage + say("ค่ะ ", ". ", "。") + distribution + say(" ", ". ", "。") + limit];
    }
    if (metric.domain !== "activity" && metric.domain !== "sleep") return null;
    const pair = evidence.coOccurrences.filter(p => p.date.status === "eligible" && p.date.count > 0
      && (metric.domain === "activity" || p.sources.includes("sleep.lowRecovery")))
      .sort((a, b) => b.date.count - a.date.count)[0];
    if (!pair) return null;
    const recovery = pair.sources.includes("sleep.lowRecovery");
    const { count, denominator } = pair.date;
    const cue = recovery ? say("สัญญาณเรื่องการพักผ่อนน้อย", "a low-rest cue", "休息偏少的线索")
      : say("การระบุว่าพลังงานต่ำ", "a low energy entry", "精力偏低的记录");
    return [pair, "sameRecord", { count }, say(
      `จาก ${days(denominator)}ที่ MHB ประเมินว่าภาระกิจกรรมสูงและมีข้อมูลทั้งสองเรื่อง พบ${cue}ในบันทึกเดียวกัน ${days(count)}ค่ะ`,
      `Of the ${days(denominator)} with high estimated load and both observations, ${days(count)} also showed ${cue} in the same entry.`,
      `在活动负荷估算较高且两项都有记录的 ${days(denominator)}中，有 ${days(count)}在同一条记录里也出现了${cue}。`)];
  }

  // Fixed correspondence with the O2-A pair inventory. Never interpret an unknown pair.
  const pairDomains = {
    water: "hydration", hours: "sleep", load: "activity",
    caffeineScore: "drinks", sugarScore: "drinks", minutes: "practice"
  };
  const supported = ["water.load", "hours.load", "hours.caffeineScore", "sugarScore.hours", "caffeineScore.load", "minutes.hours"];

  function assessRelationships(evidence, focus) {
    return evidence.correlations.map(pair => {
      const { id, sources, status, reasons, denominator, strength, direction, phase, exclusions } = pair;
      const related = sources.some(key => pairDomains[key] === focus);
      let withheld = null;
      if (status !== "eligible" || reasons.length) withheld = "foundation_exclusion";
      else if (!supported.includes(sources.join("."))) withheld = "unsupported_pair";
      else if (!Number.isFinite(pair.coefficient) || !["tentative", "observed"].includes(phase)) withheld = "incomplete_pair";
      else if (focus === "auto" || !related) withheld = "outside_focus";
      else if (!["strong", "moderate"].includes(strength) || !["positive", "negative"].includes(direction)) {
        withheld = "limited_directional_support";
      } else if (sources.some(key => evidence.domains[pairDomains[key]][key].date.exclusions.length)) {
        // A second row can dispute one side even when that row has no partner.
        withheld = "disputed_source_date";
      }
      return {
        id, sources: [...sources], status, reasons: [...reasons], denominator, strength, direction, phase,
        excludedCount: exclusions.length, excludedFields: [...new Set(exclusions.map(e => e.field).filter(Boolean))],
        withheld, selected: false
      };
    });
  }

  function relationshipText(pair, { say, label, records }) {
    const [x, y] = pair.sources.map(label);
    const same = pair.direction === "positive";
    const early = pair.phase === "tentative";
    const n = records(pair.denominator);
    return say(
      `เมื่อเทียบ ${n}ที่มีข้อมูลทั้งคู่ ${x}กับ${y}มักไปในทิศทาง${same ? "เดียวกัน" : "ตรงข้ามกัน"}ค่ะ ${early ? "เป็นเพียงข้อสังเกตเบื้องต้น " : ""}ยังบอกไม่ได้ว่าอะไรเป็นสาเหตุของอะไร`,
      `Across ${n} with both values, ${x} and ${y} tended to vary in ${same ? "the same direction" : "opposite directions"}. This ${early ? "early " : ""}observation cannot establish cause and effect.`,
      `在同时有两项数据的 ${n}中，${x}和${y}往往${same ? "同向" : "反向"}变化。这一${early ? "初步" : ""}观察无法说明因果关系。`);
  }

  function invitation(rule, facts, { say }) {
    if (rule === "sleepVariation") return say(
      "ถ้าอยากลองนึกดู วันที่ได้นอนต่างกันมีอะไรต่างกันบ้างคะ",
      "If you like, what else was different on the dates when your sleep varied?",
      "如果愿意，可以想想睡眠时长不同的日子里，还有什么不同。");
    if (rule === "positiveWaterMean" && facts.min !== facts.max) return say(
      "ถ้าอยากมองต่อ ในวันที่บันทึกปริมาณน้ำไว้ต่างกัน จังหวะชีวิตต่างกันอย่างไรบ้างคะ",
      "If you like, you could revisit what was happening on dates with different amounts.",
      "如果愿意，可以回想一下饮水记录不同的那些日子。");
    return null;
  }

  // Project admitted dates and recorded reasons only. The evidence module owns the bands and classifications.
  function waterDateDetails(evidence, compare) {
    const { water, reference } = evidence.domains.hydration;
    const amounts = new Map(water.date.observations.map(({ date, value }) => [date, value]));
    const bands = new Map(reference.date.observations.map(({ date, value }) => [date, value]));
    const explainUnavailable = reference.date.eligibleCount === 0;
    const showReasons = compare || explainUnavailable;
    const excludedDates = showReasons ? [...water.date.exclusions, ...reference.date.exclusions] : water.date.exclusions;
    const exclusions = new Map(excludedDates.map(({ date, reason }) => [date, reason]));
    const reasons = new Map();
    for (const { date, fields } of evidence.rows) {
      if (!reasons.has(date)) reasons.set(date, new Set());
      const { water, reference, activity, load } = fields;
      const why = reasons.get(date);
      if (water.reason === "normalized_zero") why.add("zeroWater");
      else if (water.state === "missing") why.add("missingWater");
      else if (water.state === "invalid") why.add("invalidWater");
      else if (showReasons && reference.reason === "activity_context_unavailable") {
        why.add(activity.state === "missing" ? "missingActivity" : "unusableActivity");
      } else if (showReasons && reference.reason === "load_context_unavailable") {
        why.add(load.state === "missing" ? "missingLoad" : "unusableLoad");
      }
    }
    return [...reasons].map(([date, why]) => {
      const detail = { date };
      if (amounts.has(date)) detail.ml = amounts.get(date);
      if (compare && bands.has(date)) return { ...detail, ...bands.get(date) };
      const excluded = exclusions.get(date);
      if (!compare && amounts.has(date) && !excluded && (!explainUnavailable || !why.size)) return detail;
      if (excluded) detail.reason = excluded === "partial_date" ? "partial" : "conflict";
      else detail.reason = why.size === 1 ? [...why][0] : why.size ? "mixed" : "unknown";
      return detail;
    });
  }

  function metricTrace(metric) {
    const { eligibleCount, denominator, observations, exclusions, status } = metric.date;
    const matchingDates = observations.filter(o => o.value === true).map(o => o.date);
    return {
      id: metric.id, basis: "date", status, unit: metric.unit, eligibleCount, denominator,
      recordCount: metric.record.eligibleCount, recordExclusions: { ...metric.counts },
      dates: observations.map(o => o.date), indices: observations.flatMap(o => o.indices),
      ...(metric.unit === "flag" ? { matchingDates } : {}),
      exclusions: exclusions.map(({ date, reason }) => ({ date, reason })),
      limitations: [...metric.limitations]
    };
  }

  function composePeriodReflection(evidence, { focus = "auto", language = "th", personalization = {} } = {}) {
    if (focus !== "auto" && !Object.hasOwn(anchors, focus)) throw new RangeError("Unsupported period focus");
    const locale = localized(language);
    const { say, label, records, days } = locale;
    const { coverage, domains } = evidence;
    const { earliestDate, latestDate, selectedCount, uniqueDateCount } = coverage;
    const range = earliestDate === latestDate ? earliestDate : earliestDate + " – " + latestDate;
    const heading = [range, records(selectedCount), days(uniqueDateCount)].filter(Boolean).join(" · ");
    const themes = pickThemes(domains, focus);
    const relationships = assessRelationships(evidence, focus);
    const claims = [];
    const trace = {};
    function add(rule, source, facts, text) {
      const { id } = source;
      if (source.kind === "co_occurrence") {
        trace[id] = { id, basis: "date", status: source.date.status, sources: [...source.sources], dates: [...source.date.dates],
          denominator: source.date.denominator, excludedDates: [...source.date.excludedDates], limitations: [...source.limitations] };
      } else if (source.kind === "exploratory_correlation") {
        trace[id] = { id, basis: "record", status: source.status, sources: [...source.sources], indices: [...source.indices],
          denominator: source.denominator, limitations: [...source.limitations] };
      } else {
        trace[id] = metricTrace(source);
      }
      claims.push({ rule, evidenceId: id, facts, text });
    }

    const primary = themes[0];
    let nextObservation = null;
    if (primary) {
      const [rule, facts, text] = describe(primary, locale);
      add(rule, primary, facts, text);
      const context = contextFor(primary, evidence, locale);
      const pair = relationships.filter(r => !r.withheld).sort((a, b) => b.denominator - a.denominator)[0];
      if (context && (focus !== "auto" || (context[0].date.count ?? context[0].date.eligibleCount) > 1)) {
        const [source, contextRule, details, wording] = context;
        add(contextRule, source, details, wording);
      } else if (pair) {
        pair.selected = true;
        const source = evidence.correlations.find(c => c.id === pair.id);
        add("exploratoryAssociation", source, { direction: pair.direction, phase: pair.phase, strength: pair.strength,
          coefficient: source.coefficient }, relationshipText(pair, locale));
      } else if (themes[1]) {
        const [secondRule, details, wording] = describe(themes[1], locale);
        add(secondRule, themes[1], details, wording);
      } else if (!primary.date.exclusions.length) {
        const question = invitation(rule, facts, locale);
        if (question) nextObservation = { text: question, evidenceId: primary.id, rule: "noticeVariation" };
      }
    }

    for (const pair of relationships) {
      if (!pair.selected && !pair.withheld) pair.withheld = "other_context_selected";
    }
    const considered = primary ? Object.values(trace) : Object.keys(anchors)
      .filter(domain => focus === "auto" || domain === focus)
      .flatMap(domain => anchors[domain].map(key => metricTrace(domains[domain][key])));
    const limitations = [];
    function qualify(code, text, ids) {
      limitations.push({ code, text, evidenceIds: ids });
    }
    if (!selectedCount) {
      qualify("empty", say("ยังไม่มีบันทึกที่ใช้ทบทวนช่วงนี้ได้ค่ะ", "There are no eligible records to look back on yet.",
        "这次还没有可供回顾的记录。"), ["coverage"]);
    } else if (!primary) {
      for (const metric of considered) trace[metric.id] = metric;
      qualify("insufficient", say(`ข้อมูลที่เลือกไว้ยังไม่พอให้สะท้อนเรื่อง${label(focus)}ค่ะ`,
        `There isn’t enough information here to reflect on ${label(focus)} yet.`,
        `所选记录里还没有足够的信息来回顾${label(focus)}。`), considered.map(m => m.id));
    }
    const comparison = trace["hydration.reference"];
    const water = trace["hydration.water"];
    if (comparison) comparison.dateDetails = waterDateDetails(evidence, true);
    else if (water) water.dateDetails = waterDateDetails(evidence, false);
    const conflicts = considered.filter(m => m.exclusions?.some(e => e.reason !== "partial_date"));
    if (conflicts.length) qualify("conflicting_dates", say(
      "ข้อมูลบางรายการในวันเดียวกันต่างกัน จึงเว้นส่วนนั้นไว้ค่ะ",
      "Some entries on the same date disagree, so those values were left out.",
      "同一天的部分记录有出入，这些值已略过。"), conflicts.map(m => m.id));
    if (coverage.partialBoundary) qualify("partial_date", say(
      "วันแรกมีบันทึกอยู่นอกชุดที่เลือก จึงเว้นวันนั้นไว้ในการอ่านรายวันค่ะ",
      "Only part of the first date was selected, so it was left out of the daily comparison.",
      "第一天只选入了部分记录，因此按天查看时略过了这一天。"), ["coverage"]);
    const ambiguous = considered.filter(m => m.recordExclusions?.ambiguous);
    const onlyComparison = ambiguous.length === 1 && ambiguous[0] === comparison;
    if (ambiguous.length === 1 && ambiguous[0].id === "hydration.water") qualify("ambiguous", say(
      "ส่วนค่าศูนย์อาจมาจากช่องว่าง หนูจึงเว้นค่านั้นไว้ค่ะ",
      "A zero can come from a blank entry, so zero values were left out.",
      "零值可能来自空白记录，因此没有计入。"), ["hydration.water"]);
    else if (onlyComparison) {
      // The comparison already states its coverage. Keep the qualification for the disclosure.
      qualify("ambiguous", say(
        "บางวันเลือกช่วงเปรียบเทียบไม่ได้",
        "A comparison range was unavailable on some dates.",
        "部分日期无法选出对照范围。"), [comparison.id]);
    } else if (ambiguous.length) qualify("ambiguous", say(
      "บางรายการยังไม่ชัดเจน จึงไม่นำมาคำนวณในส่วนที่เกี่ยวข้องค่ะ",
      "Some entries were unclear and were left out of the affected results.",
      "部分记录含义不明，未计入相关结果。"), ambiguous.map(m => m.id));

    const style = language === "th" ? thaiStyle(personalization) : { opening: "", closing: "" };
    const paragraphs = [...claims, ...limitations]
      .filter(item => !(onlyComparison && item.code === "ambiguous"))
      .map(item => item.text);
    paragraphs[0] = style.opening + paragraphs[0];
    if (style.closing) paragraphs.push(style.closing);
    return {
      focus, language, heading,
      coverage: { requestedLimit: coverage.requestedLimit, referenceDate: coverage.referenceDate,
        selectedCount, uniqueDateCount, earliestDate, latestDate, calendarSpanDays: coverage.calendarSpanDays,
        partialDate: coverage.partialBoundary?.date ?? null, invalidDateCount: coverage.invalidDateCount,
        futureDateCount: coverage.futureDateCount },
      text: paragraphs.join("\n\n"), nextObservation, claims, limitations,
      selectedEvidenceIds: claims.map(c => c.evidenceId), trace, relationships
    };
  }

  const api = Object.freeze({ composePeriodReflection, thaiStyle });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MHBLivingOverviewReflection = api;
})();
