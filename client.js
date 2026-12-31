const STYLE_ID = 'dsh-akr-tweaks-styles';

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
      },
    };
  },
});
