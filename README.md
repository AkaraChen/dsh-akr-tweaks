# dsh-akr-tweaks

Personal customization plugin bundle for DeepSeek Harness.

## Layout

- `index.js`: Host plugin entry (`apply(ctx, config)`).
- `client.js`: Web Client plugin entry (`window.__ModuleLoader__.load`).
- `cordis.patch.yml`: Cordis loader patch inserting the `dsh-akr-tweaks` row.
- `locale/en.json`, `locale/zh.json`: Display metadata for Plugin Manager.
- `icon.svg`: Plugin icon.

## Reloading changes

After editing files in this directory, reload the plugin in the active DSH profile by triggering a recompose (for example, toggling or calling `plugin_manager` `set_plugin` on `dsh-akr-tweaks` with `enabled: true`).
