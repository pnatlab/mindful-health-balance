(function initializeAppCapabilities(globalScope) {
  // Internal release configuration shared by Desktop and mobile.
  globalScope.MHBAppCapabilities = Object.freeze({ meal: false, mealVision: false, extendedPersonalContext: false, mealFoodType: false });
})(typeof window !== "undefined" ? window : globalThis);
