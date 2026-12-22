(function initializeAppCapabilities(globalScope) {
  // Internal release configuration shared by Desktop and mobile.
  globalScope.MHBAppCapabilities = Object.freeze({ mealVision: false });
})(typeof window !== "undefined" ? window : globalThis);
