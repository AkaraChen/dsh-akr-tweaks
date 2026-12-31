# dsh-akr-tweaks

Personal customization plugin bundle for DeepSeek Harness.

## Features

- **Compact plugin detail header**: Collapses the Plugin Manager detail hero into a compact single-row layout on wide viewports.
- **Built-in React Grab inspector**:
  - Serves a locally vendored `react-grab` (`0.2.0`) global bundle from `/akr-tweaks/react-grab.global.js` (zero external CDN requests, `telemetry: false`).
  - Injects `<script>` in `<head>` via `webserver/index-inject` before React mounts so `bippy` instruments React fibers and recovers DSH component names.
  - Enriches copied element context with DSH-specific metadata:
    - `dsh-plugin`: nearest owning `[data-plugin]` package chain.
    - `dsh-slots`: nearest enclosing `[data-slot]` / `[data-slot-factory]` chain.
    - `dsh-dom`: CSS Modules & `data-*` ancestor path for writing tweak selectors.
  - Configured with `activationMode: 'toggle'`, `allowActivationInsideInput: false`, `freezeReactUpdates: false`, and `maxContextLines: 6` so it never interferes with DSH streaming or composer input.

## Layout

- `index.js`: Host plugin entry serving the vendored React Grab bundle and injecting it into `<head>`.
- `client.js`: Web Client plugin entry (`window.__ModuleLoader__.load`) registering CSS tweaks and initializing React Grab with the `dsh-akr-context` plugin.
- `vendor/react-grab/index.global.js`: Vendored React Grab global bundle (MIT licensed; see `vendor/react-grab/LICENSE`).
- `cordis.patch.yml`: Cordis loader patch inserting the `dsh-akr-tweaks` row.
- `locale/en.json`, `locale/zh.json`: Display metadata for Plugin Manager.
- `icon.svg`: Plugin icon.

## Reloading changes

After editing files in this directory, reload the plugin in the active DSH profile by triggering a recompose (for example, toggling or calling `plugin_manager` `set_plugin` on `dsh-akr-tweaks` with `enabled: true`). Refresh the browser tab once after enabling so the `<head>` injection runs before React boots and enables full React component stack names.
