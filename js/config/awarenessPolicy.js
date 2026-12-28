(function initializeAwarenessPolicy() {
  "use strict";

  // The registry contains only the two supported domains. Research explains
  // the limits of the observations and never supplies a comparison operand.
  const registry = {
    policyVersion: "0.1",
    schemaVersion: 1,
    rules: [
      {
        id: "gyc.water",
        domain: "water",
        available: true,
        auto: true,
        evidence: "positiveSavedWater",
        field: "Water_ml",
        unit: "ml",
        defaultRule: { operator: "lte", threshold: 1500, source: "mhbHeuristic" },
        custom: {
          app: "defaultRule",
          target: { operator: "lt", source: "userDeclaration", min: 500, max: 4000, step: 250 }
        },
        internal: ["rowHasLowOrModerateWaterCue", "getHydrationStatus", "getHydrationBaseTarget"],
        context: ["efsaWater2010"],
        privacy: "explicitMode",
        rationale: "The earlier-log water cue covers the low and rising bands.",
        limitation: "Recorded water may be partial and cannot establish total intake or hydration status.",
        copy: { name: "aw.water", why: "aw.waterWhy", targetWhy: "aw.waterTargetWhy", limit: "aw.waterLimit" }
      },
      {
        id: "gyc.load",
        domain: "load",
        available: true,
        auto: true,
        evidence: "consistentSavedLoad",
        field: "Load_Score",
        unit: "appPoints",
        defaultRule: { operator: "gte", threshold: 6, source: "mhbHeuristic" },
        custom: { app: "defaultRule" },
        internal: ["getLoadLevel", "getRecoveryLoadSignal"],
        context: ["whoActivity2020", "recovery2018"],
        privacy: "explicitMode",
        rationale: "MHB's high load band includes work, sport and recovery selections.",
        limitation: "App points cannot establish physiological strain, exercise volume or recovery needs.",
        copy: { name: "aw.load", why: "aw.loadWhy", limit: "aw.loadLimit" }
      }
    ],
    sources: {
      efsaWater2010: {
        role: "researchContext",
        title: "Scientific Opinion on Dietary Reference Values for water",
        organization: "EFSA NDA Panel",
        year: 2010,
        url: "https://www.efsa.europa.eu/en/efsajournal/pub/1459",
        scope: "Total water includes food moisture and other beverages.",
        limitation: "The water counter represents only one component."
      },
      whoActivity2020: {
        role: "researchContext",
        title: "WHO guidelines on physical activity and sedentary behaviour",
        organization: "WHO",
        year: 2020,
        url: "https://www.who.int/publications/i/item/9789240015128",
        scope: "Adult activity guidance uses duration and intensity over time.",
        limitation: "Daily app points cannot be converted to weekly minutes."
      },
      recovery2018: {
        role: "researchContext",
        title: "Recovery and Performance in Sport: Consensus Statement",
        organization: "Kellmann et al., International Journal of Sports Physiology and Performance",
        year: 2018,
        url: "https://pubmed.ncbi.nlm.nih.gov/29345524/",
        scope: "Athlete responses vary across people and over time.",
        limitation: "A category sum cannot establish how demanding a day felt."
      }
    }
  };

  function freeze(value) {
    for (const child of Object.values(value)) {
      if (child && typeof child === "object") freeze(child);
    }
    return Object.freeze(value);
  }

  freeze(registry);
  if (typeof module !== "undefined" && module.exports) module.exports = registry;
  if (typeof window !== "undefined") window.MHBAwarenessPolicy = registry;
})();
