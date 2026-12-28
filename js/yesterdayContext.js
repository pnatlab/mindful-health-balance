(function initializeYesterdayContext(registry) {
  "use strict";

  const { policyVersion, schemaVersion, rules } = registry;
  const water = rules.find(rule => rule.domain === "water");
  const load = rules.find(rule => rule.domain === "load");

  function hasOnlyKeys(value, allowed) {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const prototype = Object.getPrototypeOf(value);
    if (prototype !== null && Object.getPrototypeOf(prototype) !== null) return false;
    return Reflect.ownKeys(value).every(key => allowed.includes(key)
      && Object.hasOwn(Object.getOwnPropertyDescriptor(value, key), "value"));
  }

  function validCustom(custom) {
    if (!hasOnlyKeys(custom, rules.map(rule => rule.domain))) return false;
    for (const domain of Reflect.ownKeys(custom)) {
      const setting = custom[domain];
      if (!hasOnlyKeys(setting, ["choice", "targetMl"]) || !Object.hasOwn(setting, "choice")) return false;
      const rule = rules.find(item => item.domain === domain);
      if (!rule.available || typeof setting.choice !== "string" || !Object.hasOwn(rule.custom, setting.choice)) return false;
      if (setting.choice === "app" && !Object.hasOwn(setting, "targetMl")) continue;
      if (setting.choice !== "target" || !Object.hasOwn(setting, "targetMl")) return false;
      const { min, max, step } = rule.custom.target;
      const target = setting.targetMl;
      if (!Number.isInteger(target) || target < min || target > max || (target - min) % step !== 0) return false;
    }
    return true;
  }

  function comparison(rule, mode, setting) {
    const personal = setting?.choice === "target";
    const definition = personal ? rule.custom.target : rule.defaultRule;
    return {
      policyId: rule.id, policyVersion, mode, domain: rule.domain,
      operator: definition.operator, threshold: personal ? setting.targetMl : definition.threshold,
      unit: rule.unit, source: definition.source, evidence: rule.evidence,
      explanation: {
        name: rule.copy.name, why: personal ? rule.copy.targetWhy : rule.copy.why,
        limit: rule.copy.limit, context: rule.context, limitation: rule.limitation
      }
    };
  }

  function resolveAwarenessPolicy(preferences) {
    const inactive = reason => ({ mode: "off", policyVersion, reason, activeDomains: [], comparisons: [] });
    if (preferences == null) return inactive("missing_preference");
    if (!hasOnlyKeys(preferences, ["schemaVersion", "policyVersion", "revision", "mode", "custom"])
        || !Object.hasOwn(preferences, "mode")) return inactive("invalid_preference");
    const { mode } = preferences;
    if (mode === "off") return inactive("off");
    if (mode !== "auto" && mode !== "custom") return inactive("unsupported_mode");
    if (!Object.hasOwn(preferences, "schemaVersion") || !Object.hasOwn(preferences, "policyVersion")
        || preferences.schemaVersion !== schemaVersion || preferences.policyVersion !== policyVersion) {
      return inactive("incompatible_version");
    }
    if (Object.hasOwn(preferences, "revision")
        && (!Number.isSafeInteger(preferences.revision) || preferences.revision < 0)) {
      return inactive("invalid_preference");
    }
    const custom = Object.hasOwn(preferences, "custom") ? preferences.custom : undefined;
    if ((mode === "custom" || Object.hasOwn(preferences, "custom")) && !validCustom(custom)) {
      return inactive("invalid_custom");
    }
    const comparisons = rules
      .filter(rule => rule.available && (mode === "auto" ? rule.auto : Object.hasOwn(custom, rule.domain)))
      .map(rule => comparison(rule, mode, mode === "custom" ? custom[rule.domain] : undefined));
    if (!comparisons.length) return inactive("empty_custom");
    return { mode, policyVersion, activeDomains: comparisons.map(rule => rule.domain), comparisons };
  }

  function validDate(label) {
    if (typeof label !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(label)) return false;
    const date = new Date(label + "T12:00:00Z");
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === label;
  }

  // The caller supplies local calendar labels. UTC is only a calendar arithmetic tool.
  function previousCalendarDate(selectedDate) {
    if (!validDate(selectedDate)) return null;
    const date = new Date(selectedDate + "T12:00:00Z");
    date.setUTCDate(date.getUTCDate() - 1);
    const previous = date.toISOString().slice(0, 10);
    return validDate(previous) && previous < selectedDate ? previous : null;
  }

  const blank = value => value == null || (typeof value === "string" && !value.trim());
  const excluded = (state, reason) => ({ state, reason });

  function savedNumber(value) {
    if (blank(value)) return excluded("missing", "missing_observation");
    if (typeof value !== "number" && typeof value !== "string") {
      return excluded("unsupported", "unsupported_representation");
    }
    if (typeof value === "string" && !/^\d+(?:\.\d+)?$/.test(value.trim())) {
      return excluded("invalid", "invalid_number");
    }
    const number = Number(value);
    if (!Number.isFinite(number) || number < 0) return excluded("invalid", "invalid_number");
    return { state: "eligible", value: number === 0 ? 0 : number };
  }

  const fieldValue = (row, field) => Object.hasOwn(row, field) ? row[field] : undefined;

  function waterEvidence(row) {
    const amount = savedNumber(fieldValue(row, water.field));
    return amount.value === 0 ? excluded("ambiguous", "normalized_zero") : amount;
  }

  // These are the exact aliases accepted by Living Overview's projectRecord.
  const levels = {
    high: ["high", "Load สูง", "High load", "High Load", "Load 高"],
    medium: ["medium", "Load กลาง", "Moderate Load", "Load 中"],
    light: ["light", "Load เบา", "Light Load", "Load 轻"]
  };
  const restLabels = ["rest", "วันพัก", "Rest day", "休息日"];

  function loadEvidence(row) {
    const score = savedNumber(fieldValue(row, load.field));
    const label = fieldValue(row, "Load_Level");
    const activities = fieldValue(row, "Activities");
    const entries = typeof activities === "string" ? activities.split("|").map(s => s.trim()).filter(Boolean) : [];
    const restOnly = entries.length === 1 && restLabels.includes(entries[0]);
    if (!blank(label)) {
      const level = typeof label === "string" && Object.keys(levels).find(key => levels[key].includes(label.trim()));
      if (!level) return excluded("unsupported", "unsupported_load_level");
      score.level = level;
    }
    if (restOnly) score.restOnly = true;
    if (score.state !== "eligible") return score;
    if (score.value === 0 && !restOnly) return excluded("ambiguous", "normalized_zero");
    return score;
  }

  function loadConflict(value, entries) {
    const level = matches(value, load.defaultRule) ? "high" : value >= 3 ? "medium" : "light";
    if (entries.some(entry => entry.level && entry.level !== level)) return "load_label_mismatch";
    if (value > 0 && entries.some(entry => entry.restOnly)) return "rest_score_mismatch";
    return null;
  }

  function resolveEvidence(rows, rule) {
    const project = rule === water ? waterEvidence : loadEvidence;
    const entries = rows.map(({ row, index }) => ({ index, ...project(row) }));
    const observed = entries.filter(entry => entry.state === "eligible");
    const rejected = entries.filter(entry => entry.state !== "eligible" && entry.state !== "missing");
    const indices = entries.map(entry => entry.index);
    const values = new Set(observed.map(entry => entry.value));
    if (values.size > 1) return { ...excluded("conflicting", "conflicting_values"), indices };
    if (rejected.length) {
      const reasons = [...new Set(rejected.map(entry => entry.reason))].sort();
      if (observed.length || reasons.length > 1) {
        return { ...excluded("conflicting", "disputed_evidence"), reasons, indices };
      }
      return { ...excluded(rejected[0].state, reasons[0]), indices };
    }
    if (!observed.length) return { ...excluded("missing", "missing_observation"), indices };

    const value = observed[0].value;
    if (rule === load) {
      const conflict = loadConflict(value, entries);
      if (conflict) return { ...excluded("conflicting", conflict), indices };
    }
    return { state: "eligible", value, indices: observed.map(entry => entry.index) };
  }

  function matches(value, { operator, threshold }) {
    switch (operator) {
      case "lte": return value <= threshold;
      case "lt": return value < threshold;
      case "gte": return value >= threshold;
      default: throw new Error("Unsupported awareness comparator");
    }
  }

  function evaluateYesterdayContext(input = {}) {
    const policy = resolveAwarenessPolicy(input?.preferences);
    const result = { policy, observations: [] };
    if (policy.mode === "off") return { ...result, status: "inactive" };

    const { selectedDate, today, rolloverPending = false } = input;
    if (rolloverPending) return { ...result, status: "rollover_pending" };
    const yesterday = previousCalendarDate(selectedDate);
    if (!yesterday || !validDate(today)) return { ...result, status: "invalid_date" };
    if (selectedDate > today) return { ...result, status: "future_date" };

    const dated = { ...result, selectedDate, yesterday };
    const records = input.records;
    if (!Array.isArray(records)) return { ...dated, status: "unavailable_records" };
    const rows = [];
    for (let index = 0; index < records.length; index++) {
      const row = records[index];
      if (!row || typeof row !== "object" || Array.isArray(row)) {
        return { ...dated, status: "invalid_records" };
      }
      if (fieldValue(row, "Date") === yesterday) rows.push({ row, index });
    }

    const trace = [];
    for (const rule of rules) {
      const { domain, field, unit } = rule;
      const effective = policy.comparisons.find(item => item.domain === domain);
      if (!effective) {
        trace.push({ domain, outcome: "disabled" });
        continue;
      }
      const evidence = rows.length ? resolveEvidence(rows, rule) : excluded("missing", "missing_yesterday");
      if (evidence.state !== "eligible") {
        trace.push({ domain, field, unit, comparison: effective, evidence, outcome: "suppressed" });
        continue;
      }
      const triggered = matches(evidence.value, effective);
      const decision = {
        domain, field, unit, comparison: effective, evidence,
        outcome: triggered ? "triggered" : "quiet"
      };
      trace.push(decision);
      if (triggered) {
        result.observations.push({
          domain, date: yesterday, field, value: evidence.value, unit,
          indices: evidence.indices, comparison: effective
        });
      }
    }
    return { ...dated, status: rows.length ? "evaluated" : "missing_yesterday", trace };
  }

  const api = Object.freeze({ resolveAwarenessPolicy, previousCalendarDate, evaluateYesterdayContext });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MHBYesterdayContext = api;
})(typeof module !== "undefined" && module.exports
  ? require("./config/awarenessPolicy")
  : window.MHBAwarenessPolicy);
