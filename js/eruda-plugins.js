/*
 * N3XN VFS — shared local Eruda plugin loader.
 * All plugin bundles are loaded from the same-origin repository assets.
 */
const PLUGINS = [
  ["eruda-code@2.2.0.js", "erudaCode"],
  ["eruda-monitor@1.1.2.js", "erudaMonitor"],
  ["eruda-features@2.1.0.js", "erudaFeatures"],
  ["eruda-timing@2.0.1.js", "erudaTiming"],
  ["eruda-benchmark@2.0.1.js", "erudaBenchmark"],
  ["eruda-geolocation@2.1.0.js", "erudaGeolocation"],
  ["eruda-orientation@2.1.1.js", "erudaOrientation"],
  ["eruda-touches@2.1.0.js", "erudaTouches"],
  ["eruda-vue@1.1.1.js", "erudaVue"]
];

export function loadN3xnErudaPlugins(win = window, doc = win.document) {
  const instance = win.eruda;

  if (!instance || instance._isInit !== true) {
    return Promise.resolve(0);
  }

  if (win.__n3xnErudaPluginsPromise) {
    return win.__n3xnErudaPluginsPromise;
  }

  const promise = (async () => {
    let loaded = 0;

    for (const [filename, globalName] of PLUGINS) {
      const pluginName = globalName.replace(/^eruda/, "").toLowerCase();

      try {
        if (instance.get && instance.get(pluginName)) {
          loaded++;
          continue;
        }

        if (typeof win[globalName] === "undefined") {
          await new Promise((resolve, reject) => {
            const script = doc.createElement("script");
            script.async = true;
            script.dataset.n3xnErudaPlugin = filename;
            script.src = new URL(
              "/eruda-plugins/" + filename,
              import.meta.url
            ).href;
            script.onload = resolve;
            script.onerror = () => reject(
              new Error("Could not load local plugin: " + filename)
            );
            (doc.head || doc.documentElement).appendChild(script);
          });
        }

        const plugin = win[globalName];
        if (!plugin) {
          throw new Error("Plugin global missing: " + globalName);
        }

        instance.add(plugin);
        loaded++;
        win.console.info("[n3xn Eruda] Plugin enabled:", filename);
      } catch (error) {
        win.console.warn("[n3xn Eruda] Plugin unavailable:", filename, error);
      }
    }

    win.__n3xnErudaPluginsLoaded = loaded;
    win.__n3xnErudaPluginsReady = loaded === PLUGINS.length;

    win.console.info(
      "[n3xn Eruda] Plugins registered:",
      loaded + "/" + PLUGINS.length
    );

    return loaded;
  })();

  win.__n3xnErudaPluginsPromise = promise;

  promise.then(
    () => {
      if (win.__n3xnErudaPluginsPromise === promise &&
          win.__n3xnErudaPluginsLoaded !== PLUGINS.length) {
        win.__n3xnErudaPluginsPromise = null;
      }
    },
    () => {
      if (win.__n3xnErudaPluginsPromise === promise) {
        win.__n3xnErudaPluginsPromise = null;
      }
    }
  );

  return promise;
}
