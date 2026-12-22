(function initializeMhbPwa(windowRef, documentRef) {
  if (!windowRef.isSecureContext || !windowRef.navigator?.serviceWorker) return;

  const updateNotice = documentRef.querySelector("#pwaUpdateNotice");

  function showUpdateNotice() {
    if (updateNotice) updateNotice.hidden = false;
  }

  function observeInstallingWorker(worker) {
    if (!worker) return;
    const showWhenInstalled = () => {
      if (worker.state === "installed" && windowRef.navigator.serviceWorker.controller) {
        showUpdateNotice();
      }
    };
    worker.addEventListener("statechange", showWhenInstalled);
    showWhenInstalled();
  }

  windowRef.navigator.serviceWorker.register("./sw.js", {
    scope: "./",
    updateViaCache: "none"
  }).then((registration) => {
    if (registration.waiting && windowRef.navigator.serviceWorker.controller) showUpdateNotice();

    registration.addEventListener("updatefound", () => {
      observeInstallingWorker(registration.installing);
    });
    observeInstallingWorker(registration.installing);
  }).catch(() => {
    // The browser still provides the regular online application when workers are unavailable.
  });
})(window, document);
