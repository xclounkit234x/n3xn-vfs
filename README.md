# n3xn VFS

### Your browser. Your files. Your development environment.

**A local-first, encrypted virtual filesystem and browser-based
development workspace.**

[![License:
MIT](https://img.shields.io/badge/license-MIT-22c55e?style=flat-square)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-browser-0ea5e9?style=flat-square)](https://github.com/xclounkit234x/n3xn-vfs)
[![Hosting](https://img.shields.io/badge/hosting-static%20web-f59e0b?style=flat-square)](#deployment)

[**Open n3xn VFS**](https://xvfs.pages.dev) · [**Source
repository**](https://github.com/xclounkit234x/n3xn-vfs) ·
[**Issues**](https://github.com/xclounkit234x/n3xn-vfs/issues) ·
[**Python Studio**](python/) · [**Dreamland Studio**](dreamland/) ·
[**DexX Browser**](dexx/)

------------------------------------------------------------------------

## What is n3xn VFS?

**n3xn VFS** is a browser application built around a persistent virtual
filesystem. It combines local file management, encrypted storage, a code
editor, a terminal, project runners, browser-based development tools,
and several standalone creative workspaces.

It is designed to run as static web content. The core filesystem does
not require a conventional application server, Node.js backend, or
remote database. Your account and project data live in browser-managed
storage on the origin where you use the app.

The project includes more than the VFS shell:

- An account-based virtual filesystem with encrypted file payloads.
- An OPFS-first storage path, with IndexedDB metadata and compatibility
  support.
- Monaco Editor, language tooling, local Monaco plugins, and optional
  Biome analysis.
- A browser terminal with filesystem commands, project tools, and
  runners.
- HTML, JavaScript, React/JSX, Python, Lua, SQL, Scheme, and
  WebAssembly-oriented workflows.
- HTML+ Studio for multi-file website editing and preview.
- N3XN WorkSpaces for VFS-backed application projects.
- DexX Browser, using the Scramjet proxy engine and a YukiOS-derived
  browser interface.
- Eruda diagnostics with locally vendored core and nine locally vendored
  plugins.
- Python Studio, Dreamland, JS Paint integration, Minecraft clients,
  media tools, and other workspaces.
- Optional GitHub, connector, collaboration, chat, and voice features.
- A service-worker-based cache and local asset delivery system.

**Local-first does not mean every feature is offline.** The core VFS is
local, while some runtimes, remote services, relays, APIs, and
first-time installers require network access. This README distinguishes
those cases instead of describing the entire application as universally
offline.

## Current project status

The active development branch documented here is **`beta`**.

The shared version source is [`js/version.js`](js/version.js). At the
time this README was refreshed, it reports **`4.0.193-beta`**. Some
standalone pages contain fallback version strings that can lag behind
the shared version module; use `js/version.js` as the source of truth
for the main VFS shell.

This is beta software. Interfaces, storage behavior, commands, and
integrations can change. For terminal commands, the running
application’s `help` output is more authoritative than a copied command
list in documentation.

### Implementation snapshot

| Area             | Current implementation                                                                            | Important boundary                                                                           |
|------------------|---------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------|
| Main application | Static HTML/CSS/JavaScript application                                                            | No build step or conventional application server is required for the core shell              |
| VFS storage      | Encrypted file payloads, OPFS-first storage, IndexedDB metadata/account support                   | Browser storage can be cleared, evicted, or unavailable                                      |
| Encryption       | Web Crypto AES-GCM-256; PBKDF2-SHA-256 key derivation                                             | Encryption at rest does not protect a compromised browser session or device                  |
| Editor           | Locally served Monaco 0.52.0 integration and custom language definitions                          | Monaco does not provide a full language server for every language                            |
| Intelligence     | Monaco model integration, tool registry, offline storage helpers, Biome WASM installer and worker | Biome must be explicitly installed; ESLint and Tree-sitter are not shipped as active engines |
| Diagnostics      | Static `debug`, legacy `xdebug`, and Eruda browser diagnostics                                    | These tools have different purposes and are not interchangeable                              |
| Offline delivery | Root service worker, local vendor assets, runtime caches and same-origin tool assets              | A feature is offline only after its required assets are installed and verified               |
| DexX Browser     | YukiOS-derived UI, Scramjet, local Bare-Mux/libcurl assets, WISP selection/failover               | Actual proxy browsing still requires a reachable relay and destination network               |
| Workspaces       | VFS-backed app folders, manifests, scoped APIs and sandboxed runtime documents                    | The host shell/account session must remain available for the VFS bridge                      |
| Other apps       | Python Studio, Dreamland, HTML+ Studio, JS Paint, Minecraft and other tools                       | Each app/runtime has its own compatibility and connectivity requirements                     |

------------------------------------------------------------------------

## Quick start

1.  Open [n3xn VFS](https://xvfs.pages.dev) over HTTPS.
2.  Create a local account or sign in to an account already stored in
    that browser profile and origin.
3.  Open the file explorer and create a project folder.
4.  Create or import files, then edit them in Monaco or use the
    terminal.
5.  Preview a supported file from the editor or terminal.

A quick first project:

``` text
help
pwd
ls
mkdir -p /projects/hello
touch /projects/hello/index.html
```

Put HTML in `/projects/hello/index.html`, then run:

``` text
run /projects/hello/index.html
```

The terminal is a browser-side command environment, **not a full Linux
shell**. It implements n3xn commands and browser workflows; it does not
provide arbitrary system processes or a Node.js runtime.

------------------------------------------------------------------------

## Accounts, filesystem, and storage

### Local accounts

- Accounts are associated with the browser origin and browser profile.
- Signing in on another browser, device, or deployment does not
  automatically transfer an account.
- There is no remote account service or server-side password reset.
- Use the application’s export/import tools to move or back up your
  data.

If you lose the password needed to unlock encrypted data, there may be
no way to recover that data. Keep backups and verify that you can
restore them.

### Encryption

The Web Crypto implementation in `js/crypto.js` uses:

| Item                    | Implementation      |
|-------------------------|---------------------|
| File encryption         | AES-GCM             |
| AES key size            | 256 bits            |
| Password key derivation | PBKDF2 with SHA-256 |
| PBKDF2 iterations       | 310,000             |
| Salt                    | 16 bytes            |
| AES-GCM IV              | 12 bytes            |

File payloads are encrypted before being persisted through the VFS
storage path. The current storage design uses OPFS for file payloads and
IndexedDB for account/index/metadata responsibilities, with
compatibility paths for browsers or records that need them.

Encryption at rest is not a substitute for device security. Files must
be decrypted while an authorized session uses them. A malicious
same-origin script, browser extension, compromised browser profile, or
compromised operating system may be able to access data available to the
active session.

### Storage backends

The storage abstraction includes:

| Backend   | Purpose                                      | Notes                                                     |
|-----------|----------------------------------------------|-----------------------------------------------------------|
| OPFS      | Origin Private File System                   | Primary large-file storage path where supported           |
| IndexedDB | Account, metadata, and compatibility storage | Persistent browser-managed database                       |
| Cache API | Runtime and application assets               | Cache storage is not a general-purpose encrypted database |
| Memory    | Temporary session storage                    | Data is lost when the session ends                        |

Storage support and fallback behavior vary by browser. OPFS is not
available everywhere, and browser quota or storage eviction can affect
any local-first application.

### Import and export

The VFS supports file and project workflows such as:

- Importing individual files and supported directory selections.
- Importing ZIP archives.
- Exporting files or directories as ZIP archives.
- Exporting and importing supported account/filesystem backups.
- Using browser file pickers and supported File System Access API
  features.

For important projects, keep independent backups outside the browser
profile.

------------------------------------------------------------------------

## Editor and n3xn Intelligence

### Monaco Editor

The main editor uses **Monaco Editor 0.52.0** with same-origin asset
delivery. It includes syntax highlighting, custom language definitions,
editor themes, file models, and configurable editor preferences.

Monaco's built-in JavaScript/TypeScript services remain in place. Basic
syntax highlighting for a language should not be confused with a
compiler, debugger, formatter, or complete semantic language server.

### Monaco plugin host

The repository includes a local Monaco plugin host. Its manifest is at
[`plugins/monaco/manifest.json`](plugins/monaco/manifest.json).

Plugins are same-origin JavaScript modules. The host exposes selected
Monaco/editor APIs and tracks plugin activation/disposal. This is
**not** a full Visual Studio Code extension host: VS Code extensions
that require the VS Code extension API, Node.js, remote extension hosts,
or unsupported services cannot be loaded unchanged.

Only install plugins whose code you trust. A browser plugin executes
with the privileges available to code on the n3xn origin.

### n3xn Intelligence

The `intelligence/` directory contains the shared language-tooling
foundation:

- `core/detect.js` — language detection from file names, extensions,
  shebangs, and content.
- `core/registry.js` — tool and language capability registry.
- `core/editor-manager.js` — Monaco model lifecycle and normalized
  diagnostics.
- `offline/database.js` — IndexedDB metadata and OPFS helpers.
- `offline/worker-loader.js` — same-origin worker loading and cache
  checks.
- `offline/biome-installer.js` — explicit package installation and
  integrity verification.
- `workers/analysis.worker.js` — analysis worker protocol and Biome
  integration.
- `manifest.json` — declared tool versions, runtime types, and
  requirements.

#### Biome WASM

Biome **2.6.11** is the first integrated analysis engine.

Use the editor toolbar:

- **Install tools** downloads the pinned package while online, verifies
  its SHA-512 integrity, and stores the required JavaScript/WASM assets
  in the local same-origin cache.
- **Check** runs diagnostics for supported file types.
- **Format** formats the active supported file.
- **Safe fix** applies Biome safe fixes.

The installer is explicit; Biome is not assumed to be preinstalled.
After successful installation, its worker uses the locally stored
assets. The intended runtime path has no silent CDN fallback.

Initial supported file families include JavaScript, TypeScript, JSX/TSX,
JSON/JSONC, CSS, HTML, GraphQL, YAML, Markdown, and MDX.

#### Planned tooling

ESLint compatibility, Tree-sitter parsing, richer project indexing, and
expanded language services are future integration targets. They should
not be treated as active capabilities until their pinned assets,
workers, and editor integrations are present and verified.

XDebug remains available as a legacy heuristic debugger during the
migration. It is not a replacement for a parser-backed language server.

------------------------------------------------------------------------

## Terminal, runners, and project execution

### Terminal

The terminal provides a browser-native command interface for VFS
navigation, file operations, editing, search, previews, project
inspection, and integrations.

Examples of command families include:

``` text
pwd
ls
cd <path>
cat <file>
mkdir -p <directory>
touch <file>
cp <source> <destination>
mv <source> <destination>
rm <path>
find <pattern>
grep <pattern> [path]
tree [path]
stat <path>
```

It also includes file-editing helpers, aliases, custom JavaScript
commands, project inspection, and runtime commands. Exact syntax and
available commands can change; run `help` in the current build.

Custom JavaScript terminal commands are executable code. Review them and
only use code from sources you trust.

### File preview and web projects

The runner supports browser previews and execution modes for common web
and data formats, including HTML, JavaScript, CSS, Markdown, JSON,
images, and related content.

Typical commands:

``` text
run <file>
run <mode> <file>
open <file>
preview <file>
web run [path]
web preview [path]
web open [path]
web stop
```

The runner can resolve common project entry files such as `index.html`,
`index.n3-site`, `main.jsx`, `App.jsx`, and `src/main.jsx`.

A browser preview is not a general-purpose server. Server-side routes,
backend code, build systems, and complex development-server behavior
require an appropriate external or workspace runtime.

### React / JSX

The React runner supports React **18.3.1**, JSX/TSX transformation,
multi-file projects, VFS-relative imports, and CSS imports.

``` text
react run <entry.jsx>
```

This is a browser-based runner, **not a full Vite or Node.js
environment**. It does not provide a Node development server or Vite
HMR. React dependencies may be retrieved from esm.sh; do not assume a
first-time React run is offline.

### Python runtime in the main VFS

The main VFS includes a Pyodide **0.26.2** integration:

``` text
python <file.py>
python -c <code>
python canvas
python hide
```

Pyodide runs Python in the browser using WebAssembly. It is not a remote
Python process or a native system Python installation. First-time
runtime loading may require network access unless the required assets
have already been cached.

### Other language runners

The language tooling includes browser-oriented support for Lua
(Wasmoon), SQL.js, Scheme/BiwaScheme, and other workflows.

C, C++, Rust, and Go project support includes project
discovery/packaging and optional execution of a compatible prebuilt
WebAssembly artifact. **The repository does not bundle a native compiler
toolchain for these languages.** A source file alone does not imply it
can be compiled in the browser.

------------------------------------------------------------------------

## N3XN WorkSpaces

WorkSpaces are VFS-backed application projects stored under
`/Workspaces/<id>/`. A workspace includes a `n3xn.app.json` manifest,
project files, a storage namespace, runtime policy, and a
capability-gated N3XN API.

The host mediates file access through the root service worker and a
message bridge. Workspace code does not receive the account password or
encryption keys.

New workspaces default to a sandboxed opaque-origin document mode. A
trusted same-origin compatibility mode is also available, but it is
**not a security boundary**: same-origin pages can potentially access
origin-scoped resources.

The host shell/account session must remain available while an app uses
the VFS bridge. See [WorkSpaces architecture and
security](docs/workspaces.md) for document modes, permissions, network
behavior, service-worker rules, and security invariants.

------------------------------------------------------------------------

## HTML+ Studio

HTML+ Studio lives at [`/html-editor/`](html-editor/). It is a
multi-file website editor hosted by the main VFS shell.

Current capabilities include:

- Monaco editing for HTML, CSS, JavaScript, JSON, Markdown, SVG/XML,
  TypeScript, SCSS, and related text files.
- Multiple file tabs, dirty-state tracking, save-all, and project file
  operations.
- Folder/file import and ZIP export.
- Live preview with local relative-asset mapping.
- Desktop, tablet, and mobile preview widths.
- Reusable page snippets and basic page-quality checks.
- JS Paint integration for creating and inserting image assets.
- Publishing a project as a VFS-backed WorkSpace.

The legacy visual DOM editor remains available separately as **Visual
designer**.

The preview is sandboxed and is not a full server runtime. For more
complex multi-file applications, publish or launch the project as a
WorkSpace. See [HTML+ Studio documentation](docs/html-plus-studio.md).

------------------------------------------------------------------------

## DexX Browser

DexX Browser is available under [`/dexx/`](dexx/). Its browser interface
is derived from YukiOS, while its proxy runtime uses the separate
DexX/Scramjet engine.

The integration includes:

- Tabbed browser UI, address/navigation controls, bookmarks, history,
  and per-site settings.
- Persistent per-tab proxy frames.
- Scramjet browser/controller bundles and WASM assets.
- Locally vendored Bare-Mux and libcurl/WISP transport assets.
- WISP selection and failover support.
- VFS URL schemes and integration with WorkSpaces and Cloaked windows.
- Shared n3xn diagnostics hooks.

### Service-worker ownership

The root [`sw.js`](sw.js) is the service worker for the main origin and
owns VFS routing, DexX proxy routing, worker initialization, and the
main shell cache policy. **Do not register a second service worker under
`/dexx/` or `/scramjet/`.**

### Network boundary

The browser interface and proxy engine assets can be cached locally.
Actual web browsing is not offline: it requires a reachable WISP relay
and network access to destination websites. Static hosting serves
application files; it does not operate the relay or provide arbitrary
outbound TCP.

See [DexX integration notes](dexx/README.md) and the included upstream
license/dependency notices before modifying vendored engine code.

------------------------------------------------------------------------

## Developer tools: Eruda and diagnostics

n3xn includes a locally vendored **Eruda 3.4.3** integration.

- Core bundle: [`eruda/eruda.js`](eruda/eruda.js)
- Theme stylesheet: [`eruda/n3xn-eruda.css`](eruda/n3xn-eruda.css)
- Shared plugin loader: [`js/eruda-plugins.js`](js/eruda-plugins.js)
- Plugin bundles: [`eruda-plugins/`](eruda-plugins/)
- Main integration modules: `js/eruda.js`, `js/penguin-eruda.js`,
  `js/runtime-devtools.js`, and `js/eruda-controls.js`

The nine pinned browser plugins are loaded from same-origin repository
assets:

| Plugin              | Purpose                            |
|---------------------|------------------------------------|
| `eruda-code`        | Code/source inspection             |
| `eruda-monitor`     | Runtime monitoring                 |
| `eruda-features`    | Browser feature information        |
| `eruda-timing`      | Timing information                 |
| `eruda-benchmark`   | Deliberate performance benchmarks  |
| `eruda-geolocation` | Geolocation tools                  |
| `eruda-orientation` | Device orientation tools           |
| `eruda-touches`     | Touch-event inspection             |
| `eruda-vue`         | Vue inspection when Vue is present |

The same shared loader is used across the supported Eruda entrypoints,
including the main integration, inspected runtime documents, and JS
Paint integration. The service worker caches the local integration
assets and plugin bundles.

**There is no CDN fallback for the Eruda core or its nine plugin
bundles.** A missing local asset should be treated as an
integration/deployment problem, not silently replaced with a third-party
runtime copy.

Plugin registration does not mean every feature is automatically
activated. Geolocation/orientation access and benchmark execution remain
user-initiated; Vue inspection is useful only on pages that actually use
Vue.

The integration also adds n3xn/DexX-specific diagnostics and appearance
tools. Eruda is a browser debugging console, not a security sandbox.

Other diagnostics include:

``` text
debug <file>
xdebug <path>
xdebug <path> --live
xdebug last
perf
performance
logs on
logs off
logs copy
logs clear
```

`debug` performs lightweight static checks. `xdebug` is the legacy
heuristic/runtime-probing debugger. `perf` reports browser/device and
storage information where the browser exposes it. Use the current
terminal `help` output for the exact command syntax.

------------------------------------------------------------------------

## Python Studio

Python Studio is the standalone application at [`/python/`](python/),
with its own UI/runtime and service-worker scope.

It uses **Pyodide 0.26.2** in a dedicated Web Worker. It supports
multi-file Python projects, a persistent Python console, package
installation for compatible Pyodide packages, project import/export,
graphics/game callbacks, and standalone HTML export.

The project includes example templates such as a modular Geometry
Dash-style platform game. The game is a single-player demo, not a
networked multiplayer game.

Python Studio is not native CPython: native extensions require
compatible Pyodide wheels, and arbitrary system packages, subprocesses,
and native binaries are not provided. Offline use requires
warming/caching the runtime and any packages the project needs. See
[Python Studio documentation](python/README.md).

------------------------------------------------------------------------

## Dreamland Studio and other workspaces

The repository includes additional browser-based applications and
integrations:

| Path            | Application                                |
|-----------------|--------------------------------------------|
| `/dreamland/`   | Dreamland playground and project templates |
| `/html-editor/` | HTML+ Studio                               |
| `/python/`      | Python Studio                              |
| `/dexx/`        | DexX Browser                               |
| `/settings/`    | Application/editor settings                |
| `/connectors/`  | Connector configuration UI                 |
| `/mc/`          | Minecraft client entrypoint                |
| `/jspaint/`     | Integrated JS Paint application            |
| `/music/`       | Music-related workspace/assets             |

Some applications have their own scoped service workers or runtime
requirements. Do not assume that caching the main VFS shell
automatically makes every standalone app or every third-party runtime
available offline.

The repository also includes media editing, visual editing,
game-running, file conversion, and related tools. Availability can
depend on the browser, local assets, and external services.

------------------------------------------------------------------------

## GitHub integration

The terminal includes a GitHub command integration for working with
repositories and GitHub-hosted content. It can authenticate with a
user-supplied personal access token and supports repository/branch
selection, browsing and pulling files, local caching, committing/pushing
files, pull requests, issues, gists, search, stars, and remote file
operations.

Typical command families include:

``` text
gh help
gh auth <token>
gh whoami
gh repos
gh use <owner/repo> [branch]
gh branches
gh pull [path]
gh pull-tree
gh commit <path> [message]
gh push-paths <file1> <file2> -m <message>
gh prs
gh issues
gh search <query>
```

Use the minimum token permissions required. Treat a saved token as a
sensitive credential, and never paste it into a public issue, shared
room, source file, or screenshot. GitHub access requires network
connectivity.

------------------------------------------------------------------------

## Connectors, collaboration, and chat

### Connector configuration

The `/connectors/` page contains configuration entries for services
including AI providers, GitHub/GitLab, Cloudflare, WSS relays, custom
HTTP endpoints, S3-compatible storage, Supabase, Firebase, Discord,
Telegram, Notion, and Spotify.

**Important credential warning:** the current connector UI stores its
configuration as plain JSON in browser `localStorage` under
`n3xn_connectors_v1`. Password-style fields are visually masked, but
their values are not encrypted by that UI. This is separate from the
encrypted VFS file storage.

Do not store high-privilege, long-lived, or production secrets in
connector settings. Prefer short-lived, narrowly scoped credentials;
revoke credentials that may have been exposed. A static browser
application cannot keep a service secret hidden from the browser user or
from scripts running with access to the same origin.

A configured connector is not a guarantee that every n3xn feature has a
complete integration with that service.

### WSS collaboration

The collaboration module supports configurable WebSocket/WSS relays for
room presence, chat, file sharing/transfers, filesystem push/pull, and
live text collaboration.

Example command families:

``` text
wss connect <wss-url> [roomPassword]
wss status
wss chat <message>
wss share <vfs-path>
wss pull <vfs-path>
wss collab <text-file-path>
wss disconnect
```

Relay availability and protocol compatibility are required. Application
payload encryption does not imply that every relay control frame or
metadata field is encrypted.

### Public chat and voice

The chat application includes public text/voice-room functionality and
related media features. Browser media permissions, a secure context,
compatible signaling/relay services, and network connectivity may be
required.

Public rooms are public. Do not use them for credentials, secrets, or
private conversations.

------------------------------------------------------------------------

## Offline behavior and service workers

The main VFS uses a root service worker to manage the application shell,
local vendor assets, selected runtime caches, VFS routes, and
DexX/WorkSpaces integrations.

The service worker can cache or serve assets for areas such as:

- Main application modules and styles.
- Monaco and local Monaco plugin assets.
- Eruda core, theme, and plugin bundles.
- JSZip and other locally vendored libraries.
- DexX/Scramjet, Bare-Mux, and transport assets.
- Selected Python, React, and other runtime dependencies.
- Explicitly installed Intelligence tooling such as Biome.

### What offline means here

- The first visit needs a network connection to retrieve anything not
  already present.
- Biome requires an explicit first-time installation.
- Pyodide and other optional runtimes may need warming or package
  downloads.
- React and some language runners may use external package hosts when
  their local proxy/cache path is unavailable.
- GitHub, remote URL fetching, WSS collaboration, public chat, proxy
  browsing, and destination websites require network access.
- Browser storage may be cleared or evicted.

The intended local-runtime policy is to use pinned same-origin assets
once installed, and to avoid silent runtime CDN substitution for
integrations that promise local-only assets. This is not a claim that
every optional runtime in the repository is already fully offline.

For an offline test, install/warm the exact feature first, reload the
application, disable network access, and test that feature again. Check
the browser Network panel for unexpected external requests.

------------------------------------------------------------------------

## Privacy and security notes

n3xn is local-first, but it is not an anonymity product and cannot
eliminate browser-origin security risks.

1.  **Protect account passwords.** There is no remote password-reset
    service.
2.  **Back up important data.** Browser storage can be removed or
    evicted.
3.  **Protect credentials.** GitHub tokens and connector values must be
    treated as secrets. Connector values are currently stored
    unencrypted in localStorage.
4.  **Review executable code.** Custom terminal commands, JavaScript,
    HTML, React projects, WorkSpaces, and `.nexc` packages can execute
    code.
5.  **Permission prompts are not a sandbox.** A `.nexc` permission
    prompt is a consent mechanism, not an operating-system security
    boundary.
6.  **Previewing is not isolation by itself.** HTML and JavaScript
    previews can execute active content. Do not preview untrusted
    projects in a session containing sensitive data.
7.  **Understand workspace modes.** Sandboxed opaque-origin WorkSpaces
    provide stronger isolation than trusted same-origin compatibility
    mode. Same-origin pages share origin-scoped browser capabilities.
8.  **Understand relay boundaries.** Collaboration and proxy relays can
    observe connection metadata and protocol information available to
    them.
9.  **Encryption has limits.** Encryption at rest does not protect
    plaintext while an authorized session is using it, or against a
    compromised browser/device/extension.
10. **Third-party services remain third parties.** Remote APIs, relays,
    package hosts, and websites have their own policies and security
    properties.

The experimental anti-Blocksi/installed-app behavior is not a security
feature, privacy guarantee, or dependable way to bypass browser, device,
school, or network administration. It must not be relied on as a
security boundary.

------------------------------------------------------------------------

## Deployment

n3xn VFS is designed for static hosting.

### Cloudflare Pages

1.  Push the repository to GitHub.
2.  Create a Cloudflare Pages project connected to the repository.
3.  Use these settings:

``` text
Framework preset: None
Build command:    (leave empty)
Build output:     /
```

4.  Deploy the repository root.

The deployed site must preserve the repository's directory structure and
serve the application files directly.

### Wrangler

From the repository root:

``` bash
npx wrangler pages deploy . --project-name n3xn-vfs
```

### Other static hosts

A compatible static host must:

- Publish the repository root and preserve paths.
- Serve the site over HTTPS.
- Serve JavaScript modules with appropriate JavaScript MIME types.
- Preserve service-worker scope and allow the root `sw.js` to be served
  from the origin root.
- Avoid rewriting missing JavaScript/WASM/worker files to an HTML
  fallback page.

The core project does not require a package-manager build step. Do not
add a generic build command unless the specific subsystem being changed
introduces one.

### Secure context

Use HTTPS for deployed sites. Service workers, Web Crypto,
camera/microphone access, and several browser APIs require a secure
context. `localhost` is generally treated as secure by modern browsers.

------------------------------------------------------------------------

## Repository layout

This is a simplified map of the current repository. It is not an
exhaustive file listing.

``` text
n3xn-vfs/
├── index.html                 # Main VFS shell
├── sw.js                      # Main origin service worker
├── manifest.webmanifest       # PWA metadata
├── css/                       # Application styles
├── icons/                     # App icons
├── js/
│   ├── app.js                 # Main application boot
│   ├── auth.js                # Account/authentication UI
│   ├── crypto.js              # Web Crypto helpers
│   ├── db.js                  # Account and VFS persistence
│   ├── fs.js                  # Virtual filesystem operations
│   ├── opfs-storage.js        # OPFS storage integration
│   ├── storage-backends.js    # Storage abstraction
│   ├── editor.js              # Monaco and Intelligence integration
│   ├── terminal.js            # Browser terminal and commands
│   ├── runner.js              # File preview/runtime orchestration
│   ├── python.js              # Main-shell Pyodide integration
│   ├── react-runner.js        # React/JSX runner
│   ├── lang-runner.js         # Additional language runners
│   ├── github.js              # GitHub API integration
│   ├── collab.js              # WSS collaboration
│   ├── chat.js                # Chat and voice features
│   ├── n3-site.js             # .n3-site processing
│   ├── nexc.js                # .nexc package support
│   ├── eruda.js               # Shared Eruda open/toggle API
│   ├── eruda-plugins.js       # Shared local plugin loader
│   ├── penguin-eruda.js       # Diagnostics capture/integration
│   ├── runtime-devtools.js    # Per-runtime Eruda bootstrap
│   ├── offline-proxy.js       # DexX controller/transport bridge
│   └── version.js             # Shared application version
├── intelligence/              # Editor tooling, workers, Biome installer
├── plugins/monaco/            # Local Monaco plugin manifest/modules
├── monaco/                    # Locally served Monaco assets
├── eruda/                     # Vendored Eruda core and theme
├── eruda-plugins/             # Nine pinned Eruda plugin bundles
├── bare-mux/                  # Local Bare-Mux assets
├── transport/                 # Local transport assets
├── dexx/                      # Browser UI and Scramjet integration
├── html-editor/               # HTML+ Studio
├── python/                    # Python Studio
├── dreamland/                 # Dreamland Studio
├── jspaint/                   # JS Paint source and integration
├── mc/                        # Minecraft client files
├── settings/                  # Settings page
├── connectors/                # Connector configuration page
├── docs/                      # Architecture and subsystem documentation
└── LICENSE                    # MIT license for the n3xn VFS core
```

Useful subsystem documentation:

- [WorkSpaces architecture](docs/workspaces.md)
- [HTML+ Studio](docs/html-plus-studio.md)
- [Offline editor stack](docs/OFFLINE-EDITOR-STACK.md)
- [Python Studio](python/README.md)
- [DexX integration](dexx/README.md)
- [Eruda bundle notes](eruda/README.md)
- [n3xn Intelligence](intelligence/README.md)

------------------------------------------------------------------------

## Browser compatibility

The best-supported experience is expected in a recent Chromium-based
browser.

| Capability                     | Requirements / caveats                                 |
|--------------------------------|--------------------------------------------------------|
| Core VFS                       | Modern JavaScript, Web Crypto, IndexedDB               |
| Encrypted large-file storage   | OPFS support; fallback behavior depends on browser     |
| Monaco                         | Modern browser and local editor assets                 |
| Service worker/offline caching | HTTPS or localhost                                     |
| File/directory picking         | File System Access API support varies                  |
| Python and WASM runtimes       | WebAssembly, worker support, sufficient memory/storage |
| Camera/microphone              | Secure context and user permission                     |
| Collaboration                  | Network access and a compatible WSS relay              |
| DexX browsing                  | Reachable WISP relay and destination network           |
| Offline use                    | Exact required assets must already be cached/installed |

Firefox and Safari may support core workflows while differing in OPFS,
directory picking, service-worker behavior, media APIs, and memory
limits. Large runtimes and multiple simultaneous previews can be
demanding on low-memory devices.

------------------------------------------------------------------------

## Troubleshooting

### The page loads, but modules or assets fail

- Confirm the deployment contains the complete repository structure.
- Check that failed JavaScript, worker, WASM, and CSS requests return
  the expected file—not an HTML 404 page.
- Verify MIME types and case-sensitive paths.
- Inspect the browser console and Network panel.

### Changes do not appear after deployment

- Hard-reload the page.
- Check whether the service worker is controlling the page and serving
  an older cache.
- Use browser site-data/service-worker controls only when needed to
  clear a stale test profile.
- Confirm the deployed branch and commit are the ones you intended to
  publish.

### A feature does not work offline

- First install or warm that feature while online.
- Verify its required assets are present in the relevant cache.
- Reload with the network disabled and test again.
- Remember that remote APIs, relays, websites, and uncached packages
  still require a connection.

### Biome is unavailable

- Use **Install tools** while online.
- Check the install status and browser console for integrity, storage,
  or worker errors.
- Reload after a successful install and retry **Check** or **Format**.

### Eruda plugins are missing

- Confirm `/eruda/eruda.js`, `/js/eruda-plugins.js`, and all nine
  `/eruda-plugins/*.js` files return successfully from the same origin.
- Check the Eruda console for the plugin registration summary.
- A complete registration reports `9/9`. Do not work around a missing
  local bundle by adding a CDN fallback.

### Python or another runtime does not start

- Check console/terminal output and worker errors.
- Confirm the runtime assets can be retrieved.
- Check browser memory and storage quota.
- For Python Studio, use its own **Warm offline** workflow before
  testing without a network.

### GitHub or collaboration requests fail

- Verify token permissions or relay URL/protocol.
- Check API rate limits and network restrictions.
- Do not share tokens or room passwords in bug reports.

------------------------------------------------------------------------

## Contributing

Bug reports, fixes, and focused improvements are welcome.

1.  Work on a dedicated branch.
2.  Keep changes scoped to the subsystem being modified.
3.  Preserve local-asset and service-worker ownership rules.
4.  Run syntax checks for changed JavaScript modules (for example,
    `node --check path/to/file.js` where applicable).
5.  Run the affected feature in a browser and inspect the console and
    Network panel.
6.  Test offline behavior when changing cache manifests, worker loading,
    or runtime assets.
7.  Describe the change and the tests performed in the pull request.

For bug reports, include browser/version, deployment URL or hosting
type, steps to reproduce, expected behavior, actual behavior, and
relevant sanitized console output. Remove passwords, tokens, private
room keys, and other secrets first.

------------------------------------------------------------------------

## Licensing

The n3xn VFS core is distributed under the **MIT License**; see
[`LICENSE`](LICENSE).

The repository also includes third-party and adapted components with
their own license and attribution requirements. In particular, the
DexX-derived browser/engine code retains its GPL-3.0 terms, and the
YukiOS-derived browser UI retains its attribution. See:

- [`dexx/DEXX-LICENSE.txt`](dexx/DEXX-LICENSE.txt)
- [`dexx/YUKIOS-LICENSE.txt`](dexx/YUKIOS-LICENSE.txt)
- [`dexx/DEPENDENCIES.md`](dexx/DEPENDENCIES.md)
- [`bare-mux/LICENSE.txt`](bare-mux/LICENSE.txt)
- The license and notice files included with other vendored projects.

Do not remove third-party notices when updating or replacing vendored
code.

------------------------------------------------------------------------

**n3xn VFS · Local-first browser workspace**

[Open the app](https://xvfs.pages.dev) ·
[Source](https://github.com/xclounkit234x/n3xn-vfs) · [Report an
issue](https://github.com/xclounkit234x/n3xn-vfs/issues)
