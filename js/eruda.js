import { loadN3xnErudaPlugins } from "./eruda-plugins.js";
/**
 * PenguinProxy-compatible Eruda integration for n3xn VFS.
 * Loads the same pinned Eruda bundle and initializes it hidden, so the
 * floating entry button / toolbar action are the only ways to reveal it.
 */
const ERUDA_URL = new URL("/eruda/eruda.js", document.baseURI).href;
let bundlePromise = null;
let initPromise = null;

function loadClassicBundle() {
  if (window.eruda) return Promise.resolve();
  if (!bundlePromise) {
    bundlePromise = new Promise((resolve, reject) => {
      let script = document.querySelector('script[data-n3xn-eruda-bundle="1"]');
      if (!script) {
        script = document.createElement("script");
        script.async = true;
        script.dataset.n3xnErudaBundle = "1";
        script.src = ERUDA_URL;
        (document.head || document.documentElement).appendChild(script);
      }
      const ready = () => {
        if (window.eruda) resolve();
        else reject(new Error("Eruda bundle loaded but did not expose window.eruda"));
      };
      if (window.eruda) { resolve(); return; }
      script.addEventListener("load", ready, { once: true });
      script.addEventListener("error", () => reject(new Error("Same-origin Eruda bundle could not load: " + script.src)), { once: true });
    }).catch(error => {
      bundlePromise = null;
      throw error;
    });
  }
  return bundlePromise;
}


function applyPenguinDefaults() {
  const eruda = window.eruda;
  if (!eruda || eruda._isInit !== true) return;
  const consoleTool = eruda.get("console");
  if (consoleTool?.config?.set) {
    const settings = {
      asyncRender: true,
      jsExecution: true,
      catchGlobalErr: true,
      overrideConsole: true,
      displayIfErr: false,
      displayExtraInfo: true,
      displayUnenumerable: true,
      displayGetterVal: true,
      lazyEvaluation: true,
      maxLogNum: "infinite",
    };
    Object.entries(settings).forEach(([key, value]) => consoleTool.config.set(key, value));
  }
  const elementsTool = eruda.get("elements");
  if (elementsTool?.config?.set) {
    elementsTool.config.set("overrideEventTarget", true);
  }
}

export async function openEruda() {
  // The global PenguinProxy preload owns this document when it is present.
  if (window.eruda && window.__penguinErudaReady && window.eruda._isInit === true) {
    try { const {installDexXErudaTab}=await import("./dexx-eruda-tab.js"); installDexXErudaTab(window,document); } catch (error) { console.warn("[DexX Eruda] Shared tab failed:",error); }
    try { const {installN3xnPerformanceTool}=await import("./performance-matrix-eruda.js"); installN3xnPerformanceTool(window,document); } catch (error) { console.warn("[N3XN Performance] Tool unavailable:",error); }
    await loadN3xnErudaPlugins(window, document);
    window.eruda.show();
    window.__n3xnErudaVisible = true;
    return window.eruda;
  }
  if (window.__n3xnErudaInitPromise) {
    await window.__n3xnErudaInitPromise;
    if (window.eruda && window.eruda._isInit === true) {
      window.__n3xnErudaReady = true;
      try { const {installDexXErudaTab}=await import("./dexx-eruda-tab.js"); installDexXErudaTab(window,document); } catch (error) { console.warn("[DexX Eruda] Shared tab failed:",error); }
      try { const {installN3xnPerformanceTool}=await import("./performance-matrix-eruda.js"); installN3xnPerformanceTool(window,document); } catch (error) { console.warn("[N3XN Performance] Shared tool unavailable:",error); }
      await loadN3xnErudaPlugins(window, document);
      window.eruda.show();
      window.__n3xnErudaVisible = true;
      return window.eruda;
    }
  }
  if (!initPromise) {
    initPromise = (async () => {
      await loadClassicBundle();
      if (!window.__n3xnErudaInitPromise) {
        window.__n3xnErudaInitPromise = Promise.resolve().then(() => {
          if (window.eruda._isInit !== true) {
            window.eruda.init({
              tool: ["console", "elements", "network", "resources", "sources", "info", "snippets"],
              useShadowDom: true,
              autoScale: true,
              defaults: {
                theme: "AMOLED",
                transparency: 0.93,
                displaySize: 46,
              },
            });
          }
          if (window.eruda._isInit !== true) throw new Error("Eruda init() did not complete.");
          window.__n3xnErudaInitialized = true;
          import("./dexx-eruda-tab.js").then(({installDexXErudaTab})=>installDexXErudaTab(window,document)).catch(error=>console.warn("[DexX Eruda] Shared tab failed:",error));
          import("./performance-matrix-eruda.js").then(({installN3xnPerformanceTool})=>installN3xnPerformanceTool(window,document)).catch(error=>console.warn("[n3xn Performance] Tool unavailable:",error));
          import("./f5-bridge.js").then(({installN3xnF5})=>installN3xnF5(window,document)).catch(error=>console.warn("[n3xn F5] Could not initialize:",error));
          applyPenguinDefaults();
          window.__n3xnErudaReady = true;
          return window.eruda;
        }).catch((error) => {
          window.__n3xnErudaInitPromise = null;
          throw error;
        });
      }
      await window.__n3xnErudaInitPromise;
      return window.eruda;
    })().catch((error) => {
      initPromise = null;
      throw error;
    });
  }
  const eruda = await initPromise;
  try { const {installDexXErudaTab}=await import("./dexx-eruda-tab.js"); installDexXErudaTab(window,document); } catch (error) { console.warn("[DexX Eruda] Shared tab failed:",error); }
  await loadN3xnErudaPlugins(window, document);
  eruda.show();
  return eruda;
}

export function toggleEruda() {
  const instance = window.eruda;
  if (instance && instance._isInit === true &&
      (window.__n3xnErudaReady || window.__penguinErudaReady || window.__n3xnErudaInitialized)) {
    // Trust Eruda's own visibility state. Its floating entry button can open
    // the panel independently of this module, so a mirrored boolean goes stale.
    const visible = typeof instance._isShow === "boolean"
      ? instance._isShow
      : !!window.__n3xnErudaVisible;
    if (visible) {
      instance.hide();
      window.__n3xnErudaVisible = false;
      return Promise.resolve(false);
    }
    instance.show();
    window.__n3xnErudaVisible = true;
    return Promise.resolve(true);
  }
  window.__n3xnErudaVisible = true;
  return openEruda().then(() => {
    window.__n3xnErudaVisible = true;
    return true;
  });
}
