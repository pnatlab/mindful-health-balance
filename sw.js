const CACHE_PREFIX = "mhb-app-shell-";
const CACHE_NAME = `${CACHE_PREFIX}v0.1.31`;
const SHELL_ASSETS = [
  "./",
  "./index.html",
  "./image-prep.html",
  "./style.css",
  "./manifest.webmanifest",
  "./assets/brand/mhb-header-mark.png",
  "./assets/pwa/mhb-app-icon-180.png",
  "./assets/pwa/mhb-app-icon-192.png",
  "./assets/pwa/mhb-app-icon-512.png",
  "./assets/field-review/field-room-drinks-context.png",
  "./assets/field-review/field-room-hydration.png",
  "./assets/field-review/field-room-load-recovery.png",
  "./assets/field-review/field-room-mind-note.png",
  "./assets/field-review/field-room-missing-blank.png",
  "./assets/field-review/field-room-sleep-recovery.png",
  "./js/config/appCapabilities.js",
  "./js/config/workbookSchema.js",
  "./js/config/reflectionRootMatrix.js",
  "./js/mealCompositionRuntime.js",
  "./js/mealExcelBridge.js",
  "./js/dailyLogStorageIntegrity.js",
  "./js/localRuntimeGuard.js",
  "./js/mealVisionImageNormalizer.js",
  "./js/imagePrep/imagePrepBridge.js",
  "./js/imagePrep/imagePrepUI.js",
  "./js/visionObservationVocabulary.js",
  "./js/visionVocabularyAuditUI.js",
  "./js/savedMealHistoryUI.js",
  "./js/mealVisionReview.js",
  "./js/mealDraftReflectionContext.js",
  "./js/mealCompositionUI.js",
  "./js/drinkReflectionAcknowledgement.js",
  "./js/mealNameProposal.mjs",
  "./js/localVisionProvider.mjs",
  "./js/vendor/heic-converter/index.mjs",
  "./js/vendor/heic-converter/heic-decoder.wasm",
  "./js/pwa.js",
  "./js/livingOverviewEvidence.js",
  "./js/livingOverviewReflection.js",
  "./js/config/awarenessPolicy.js",
  "./js/yesterdayContext.js",
  "./js/awarenessPreferences.js",
  "./script.js",
  "./js/awarenessProfile.js",
  "./js/yesterdaySurface.js"
];

const workerScope = new URL(self.registration.scope);
const shellAssetByPath = new Map(SHELL_ASSETS.map((asset) => {
  const assetUrl = new URL(asset, workerScope);
  return [assetUrl.pathname, assetUrl.href];
}));

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(CACHE_NAME);
      const requests = SHELL_ASSETS.map((asset) => new Request(new URL(asset, workerScope).href, { cache: "reload" }));
      await cache.addAll(requests);
    } catch (error) {
      await caches.delete(CACHE_NAME);
      throw error;
    }
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();
    await Promise.all(cacheNames
      .filter((name) => name.startsWith(CACHE_PREFIX) && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));
  })());
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const requestUrl = new URL(request.url);
  if (requestUrl.origin !== workerScope.origin || !requestUrl.pathname.startsWith(workerScope.pathname)) return;

  const cacheUrl = shellAssetByPath.get(requestUrl.pathname);
  if (!cacheUrl) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const response = await cache.match(cacheUrl);
    return response || new Response("MHB application shell is incomplete and cannot be opened offline.", {
      status: 503,
      statusText: "Application shell unavailable",
      headers: { "Content-Type": "text/plain; charset=utf-8" }
    });
  })());
});
