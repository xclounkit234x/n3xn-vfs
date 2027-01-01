# N3XN VFS — Local Eruda

This directory contains the vendored Eruda 3.4.3 browser bundle.

- `eruda.js` — committed Eruda 3.4.3 browser bundle.
- `n3xn-eruda.css` — local N3XN Eruda styling.
- `/js/penguin-eruda.js` — integration, diagnostic capture, and proxy-safe Blob script loading.
- `/js/eruda.js` — shared public open/toggle API and optional Eruda plugins.

## Offline operation

The Eruda core bundle is served exclusively from the same-origin `/eruda/eruda.js` asset.

The root service worker validates and caches this local bundle. The integration reads the local vendor cache first and uses the same-origin asset as its fallback.

There is no CDN fallback for the Eruda core bundle. Once deployed and cached, the core bundle can operate without an internet connection.

All nine version-pinned Eruda plugin bundles are committed in `../eruda-plugins/`
and loaded from same-origin `/eruda-plugins/*.js` paths.

There is no CDN fallback for the Eruda core or plugin bundles. Both are
served from repository assets and cached by the service worker.

Eruda integration modules have their own loading and caching behavior.
