(function initializeAwarenessPreferences(registry, engine) {
  "use strict";

  const key = "mhb_awareness_preferences_v1";
  const { schemaVersion, policyVersion } = registry;
  const resolve = engine.resolveAwarenessPolicy;

  // Off short-circuits the engine. Validate retained choices separately so
  // a corrupt Off record cannot seed an active Custom draft.
  function validConfiguration(record) {
    if (!record || record.schemaVersion !== schemaVersion || record.policyVersion !== policyVersion) return false;
    if (record.mode === "off") return resolve({ ...record, mode: "auto" }).mode === "auto";
    return resolve(record).mode !== "off";
  }

  function sameSettings(a, b) {
    return a.mode === b.mode && a.custom?.water?.choice === b.custom?.water?.choice
      && a.custom?.water?.targetMl === b.custom?.water?.targetMl
      && Boolean(a.custom?.load) === Boolean(b.custom?.load);
  }

  function decode(raw) {
    if (raw === null) return { status: "missing", raw, effective: resolve(null) };
    const invalid = { status: "invalid", raw, effective: resolve(null) };
    let stored;
    try {
      stored = JSON.parse(raw);
    } catch {
      return invalid;
    }
    if (!stored || typeof stored !== "object" || Array.isArray(stored)) return invalid;
    // Consent belongs to the storage contract. Pass only policy fields to GYC-B.
    const { reflectionConsent, ...record } = stored;
    if (reflectionConsent !== undefined && (reflectionConsent !== true || record.mode === "off")) return invalid;
    if (record.schemaVersion !== schemaVersion) return { ...invalid, status: "unsupported_schema" };
    if (!Number.isSafeInteger(record.revision) || record.revision < 1
        || typeof record.policyVersion !== "string" || !record.policyVersion) return invalid;
    if (record.policyVersion !== policyVersion || (record.mode !== "off" && !reflectionConsent)) {
      // C.2 saved choices before the Reflection surface was available.
      // Keep them reviewable without granting permission to read the log.
      const review = { ...record, policyVersion };
      return { ...invalid, status: "review", review: validConfiguration(review) ? review : null };
    }
    if (!validConfiguration(record)) return invalid;
    return { status: "saved", raw, record, effective: resolve(record) };
  }

  function createStore(getStorage) {
    function read() {
      try {
        return decode(getStorage().getItem(key));
      } catch {
        return { status: "unavailable", effective: resolve(null) };
      }
    }

    function change(expected, draft) {
      const current = read();
      if (current.status === "unavailable") return { outcome: "failed", snapshot: current };
      if (current.raw !== expected.raw) return { outcome: "conflict", snapshot: current };

      let next = null;
      if (draft !== null) {
        if (!validConfiguration(draft) || current.status === "invalid" || current.status === "unsupported_schema") {
          return { outcome: "blocked", snapshot: current };
        }
        const record = { schemaVersion, policyVersion, mode: draft.mode };
        if (draft.mode !== "off") record.reflectionConsent = true;
        if (draft.mode === "custom") record.custom = draft.custom;
        else if (current.record?.custom) record.custom = current.record.custom;
        const revision = current.record?.revision ?? current.review?.revision ?? 0;
        if (current.record && sameSettings(record, current.record)) {
          return { outcome: "unchanged", snapshot: current };
        }
        if (revision === Number.MAX_SAFE_INTEGER) return { outcome: "blocked", snapshot: current };
        next = JSON.stringify({ ...record, revision: revision + 1 });
      }
      if (next === current.raw) return { outcome: "unchanged", snapshot: current };

      try {
        const storage = getStorage();
        if (next === null) storage.removeItem(key);
        else storage.setItem(key, next);
      } catch {
        return { outcome: "failed", snapshot: read() };
      }
      const verified = read();
      if (verified.status === "unavailable" || verified.raw === current.raw) {
        return { outcome: "failed", snapshot: verified };
      }
      if (verified.raw !== next) return { outcome: "conflict", snapshot: verified };
      return { outcome: next === null ? "forgotten" : "saved", snapshot: verified };
    }

    return Object.freeze({
      read,
      save: (expected, draft) => change(expected, draft ?? {}),
      forget: expected => change(expected, null)
    });
  }

  const api = Object.freeze({ key, createStore });
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  if (typeof window !== "undefined") window.MHBAwarenessPreferences = api;
})(typeof module !== "undefined" && module.exports ? require("./config/awarenessPolicy") : window.MHBAwarenessPolicy,
   typeof module !== "undefined" && module.exports ? require("./yesterdayContext") : window.MHBYesterdayContext);
