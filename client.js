const STYLE_ID = 'dsh-akr-tweaks-styles';
const REACT_GRAB_SCRIPT_ID = 'dsh-akr-tweaks-react-grab-fallback';
const REACT_GRAB_FALLBACK_SRC = 'akr-tweaks/react-grab.global.js';
const REACT_GRAB_PLUGIN_NAME = 'dsh-akr-context';
const OWNED_API_KEY = '__DSH_AKR_REACT_GRAB_API__';

const CSS = `
/* Compact single-row plugin detail header */
[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"]:has(> [class*="_identity"] > [class*="_headingRow"]) {
  grid-template-columns: minmax(0, 1fr);
  gap: 16px;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"]:has(> [class*="_identity"] > [class*="_headingRow"]) > [data-plugin-preview] {
  max-width: 520px;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) {
  display: grid;
  grid-template-columns: auto auto minmax(0, 1fr) auto;
  align-items: center;
  column-gap: 12px;
  row-gap: 8px;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_icon"] {
  grid-column: 1;
  grid-row: 1;
  width: 34px;
  height: 34px;
  margin: 0;
  flex-shrink: 0;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_icon"] > img,
[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_icon"] > svg {
  width: 22px;
  height: 22px;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_headingRow"] {
  grid-column: 2;
  grid-row: 1;
  margin: 0;
  flex-wrap: nowrap;
  flex-shrink: 0;
  gap: 6px;
  min-width: 0;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_headingRow"] h3 {
  font-size: 16px;
  font-weight: 600;
  line-height: 1.3;
  white-space: nowrap;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_description"] {
  grid-column: 3;
  grid-row: 1;
  margin: 0;
  min-width: 0;
  font-size: 13px;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_actions"] {
  --plugin-action-height: 30px;
  grid-column: 4;
  grid-row: 1;
  justify-self: end;
  margin: 0;
  padding-block-start: 0;
  flex-wrap: nowrap;
  flex-shrink: 0;
  gap: 6px;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_actions"] [class*="_actionControl"] {
  padding: 0 10px;
  font-size: 12.5px;
  white-space: nowrap;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_actions"] [class*="_moreAction"] {
  padding: 0;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_actions"] [class*="_secondaryActions"],
[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_actions"] [class*="_slotActions"] {
  gap: 6px;
  flex-wrap: nowrap;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_actions"] > [class*="_slotActions"]:not(:has(> [data-slot] > :not(:empty))) {
  display: none;
}

/* Keep error notices readable on a full-width second row */
[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"][data-has-error]:has(> [class*="_headingRow"]) > [class*="_description"] {
  grid-column: 3 / -1;
  margin-block-end: 0;
}

[class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"][data-has-error]:has(> [class*="_headingRow"]) > [class*="_actions"] {
  grid-column: 1 / -1;
  grid-row: 2;
  justify-self: stretch;
  flex-wrap: wrap;
  row-gap: 10px;
}

/* Tighten spacing below the compact header */
[class*="_detail"]:not([data-plugin-loading]):has(> [class*="_hero"] > [class*="_identity"] > [class*="_headingRow"]) > [class*="_sectionNavigation"] {
  margin-top: 16px;
}

[class*="_detail"]:not([data-plugin-loading]):has(> [class*="_hero"] > [class*="_identity"] > [class*="_headingRow"]) > [class*="_columns"] {
  margin-top: 20px;
}

[class*="_detail"]:not([data-plugin-loading]):has(> [class*="_hero"] > [class*="_identity"] > [class*="_headingRow"]) > [class*="_shellFactsArea"] {
  margin-top: 20px;
  padding-top: 20px;
}

/* Gracefully wrap description to row 2 on narrow containers */
@container plugin-detail (max-width: 720px) {
  [class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) {
    grid-template-columns: auto minmax(0, 1fr) auto;
  }

  [class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_headingRow"] {
    flex-wrap: wrap;
  }

  [class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_description"] {
    grid-column: 1 / -1;
    grid-row: 2;
    white-space: normal;
    overflow: visible;
    text-overflow: clip;
  }

  [class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"]:has(> [class*="_headingRow"]) > [class*="_actions"] {
    grid-column: 3;
    grid-row: 1;
  }

  [class*="_detail"]:not([data-plugin-loading]) > [class*="_hero"] > [class*="_identity"][data-has-error]:has(> [class*="_headingRow"]) > [class*="_actions"] {
    grid-column: 1 / -1;
    grid-row: 3;
  }
}
`;

const CSS_MODULE_CLASS_RE = /^[A-Za-z0-9_-]{3,}_([a-zA-Z][a-zA-Z0-9-]*)$/;
const IGNORED_DATA_ATTRS = new Set(['data-plugin', 'data-slot', 'data-slot-item', 'data-slot-factory']);

function collectDshMetadata(element) {
  const plugins = [];
  const slots = [];
  const domChain = [];

  let current = element;
  let depth = 0;

  while (current && current.nodeType === 1 && current !== document.body && current !== document.documentElement) {
    const pluginName = current.getAttribute('data-plugin');
    if (pluginName && !plugins.includes(pluginName) && plugins.length < 3) {
      plugins.push(pluginName);
    }

    const slotName = current.getAttribute('data-slot') || current.getAttribute('data-slot-factory');
    if (slotName && !slots.includes(slotName) && slots.length < 4) {
      slots.push(slotName);
    }

    if (domChain.length < 6) {
      const classes = Array.from(current.classList || []);
      const moduleClasses = classes.filter((cls) => CSS_MODULE_CLASS_RE.test(cls));
      const dataAttrs = [];
      for (const attr of Array.from(current.attributes || [])) {
        if (
          attr.name.startsWith('data-') &&
          !attr.name.startsWith('data-react-grab') &&
          !IGNORED_DATA_ATTRS.has(attr.name)
        ) {
          dataAttrs.push(attr.value ? `[${attr.name}="${attr.value.slice(0, 32)}"]` : `[${attr.name}]`);
          if (dataAttrs.length >= 2) break;
        }
      }

      if (depth === 0 || moduleClasses.length > 0 || dataAttrs.length > 0) {
        const tag = current.tagName.toLowerCase();
        const classPart = (moduleClasses.length > 0 ? moduleClasses : classes)
          .slice(0, 2)
          .map((cls) => `.${cls}`)
          .join('');
        domChain.unshift(`${tag}${classPart}${dataAttrs.join('')}`);
      }
    }

    if (current.id === 'root') break;
    current = current.parentElement;
    depth += 1;
  }

  const lines = [];
  if (plugins.length > 0) {
    lines.push(`  dsh-plugin: ${plugins.join(' < ')}`);
  }
  if (slots.length > 0) {
    lines.push(`  dsh-slots: ${slots.join(' < ')}`);
  }
  if (domChain.length > 0) {
    lines.push(`  dsh-dom: ${domChain.join(' > ')}`);
  }
  return lines;
}

function createDshContextPlugin() {
  return {
    name: REACT_GRAB_PLUGIN_NAME,
    hooks: {
      transformCopyContent(content, elements) {
        if (!Array.isArray(elements) || elements.length === 0) {
          return content;
        }

        if (elements.length === 1) {
          const extraLines = collectDshMetadata(elements[0]);
          if (extraLines.length === 0) return content;
          return `${content}\n${extraLines.join('\n')}`;
        }

        const sections = [];
        elements.forEach((el, index) => {
          const extraLines = collectDshMetadata(el);
          if (extraLines.length > 0) {
            sections.push(`[#${index + 1}]\n${extraLines.join('\n')}`);
          }
        });
        if (sections.length === 0) return content;
        return `${content}\n\n${sections.join('\n')}`;
      },
    },
  };
}

function mountReactGrab(mod) {
  const previous = globalThis[OWNED_API_KEY];
  if (previous && typeof previous.dispose === 'function') {
    try {
      previous.dispose();
    } catch {
      // Ignore disposal errors from a previous hot reload.
    }
    delete globalThis[OWNED_API_KEY];
  }

  const api = mod.init({
    telemetry: false,
    activationMode: 'toggle',
    allowActivationInsideInput: false,
    maxContextLines: 6,
    freezeReactUpdates: false,
  });
  api.registerPlugin(createDshContextPlugin());
  if (typeof mod.setGlobalApi === 'function') {
    mod.setGlobalApi(api);
  }
  globalThis[OWNED_API_KEY] = api;
  window.dispatchEvent(new CustomEvent('react-grab:init', { detail: api }));

  return () => {
    try {
      api.unregisterPlugin(REACT_GRAB_PLUGIN_NAME);
    } catch {
      // Ignore cleanup errors if already disposed.
    }
    try {
      api.dispose();
    } catch {
      // Ignore cleanup errors if already disposed.
    }
    if (globalThis[OWNED_API_KEY] === api) {
      delete globalThis[OWNED_API_KEY];
    }
    if (window.__REACT_GRAB__ === api) {
      delete window.__REACT_GRAB__;
    }
  };
}

function setupReactGrab() {
  let disposed = false;
  let cleanupApi = null;
  let fallbackScript = null;

  const start = (mod) => {
    if (disposed || !mod || typeof mod.init !== 'function') return;
    cleanupApi = mountReactGrab(mod);
  };

  if (globalThis.__REACT_GRAB_MODULE__) {
    start(globalThis.__REACT_GRAB_MODULE__);
  } else {
    // HMR fallback when the plugin is loaded on an already-open page before refresh.
    // On the next full page load, index.js injects the bundle in <head> before React boots.
    globalThis.__REACT_GRAB_DISABLED__ = true;
    document.getElementById(REACT_GRAB_SCRIPT_ID)?.remove();
    const script = document.createElement('script');
    script.id = REACT_GRAB_SCRIPT_ID;
    script.src = REACT_GRAB_FALLBACK_SRC;
    script.async = true;
    script.onload = () => {
      start(globalThis.__REACT_GRAB_MODULE__);
    };
    script.onerror = (err) => {
      console.error('[dsh-akr-tweaks] Failed to load React Grab bundle:', err);
    };
    document.head.appendChild(script);
    fallbackScript = script;
  }

  return () => {
    disposed = true;
    if (cleanupApi) {
      cleanupApi();
      cleanupApi = null;
    }
    if (fallbackScript) {
      fallbackScript.onload = null;
      fallbackScript.onerror = null;
      fallbackScript.remove();
      fallbackScript = null;
    }
  };
}

window.__ModuleLoader__.load({
  id: '@local/dsh-akr-tweaks',
  factory() {
    return {
      apply(ctx) {
        ctx.effect(() => {
          document.getElementById(STYLE_ID)?.remove();
          const style = document.createElement('style');
          style.id = STYLE_ID;
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => {
            style.remove();
          };
        });

        ctx.effect(() => setupReactGrab());
      },
    };
  },
});
