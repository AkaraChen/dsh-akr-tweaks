import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const REACT_GRAB_ROUTE = '/akr-tweaks/react-grab.global.js';
const REACT_GRAB_BUNDLE_PATH = fileURLToPath(
  new URL('./vendor/react-grab/index.global.js', import.meta.url),
);

const bundleBytes = readFileSync(REACT_GRAB_BUNDLE_PATH);
const bundleRev = createHash('sha256').update(bundleBytes).digest('hex').slice(0, 12);
const bundleEtag = `W/"${bundleRev}"`;
const bundleSrc = `${REACT_GRAB_ROUTE.slice(1)}?v=${bundleRev}`;

/**
 * Host entry for @local/dsh-akr-tweaks.
 * Serves the vendored React Grab global bundle and injects it into `<head>`
 * before React boots so bippy can instrument React fibers.
 */
export function apply(ctx, _config) {
  ctx.inject(['webServer'], (webCtx) => {
    webCtx.effect(
      () =>
        webCtx.webServer.register({
          kind: 'exact',
          path: REACT_GRAB_ROUTE,
          auth: 'anonymous',
          resource: async (request) => {
            const url = new URL(request.url);
            const isVersioned = url.searchParams.get('v') === bundleRev;
            const headers = {
              'content-type': 'text/javascript; charset=utf-8',
              'cache-control': isVersioned
                ? 'public, max-age=31536000, immutable'
                : 'no-cache',
              etag: bundleEtag,
            };
            if (request.headers.get('if-none-match') === bundleEtag) {
              return new Response(null, { status: 304, headers });
            }
            return new Response(bundleBytes, { status: 200, headers });
          },
        }),
      'dsh-akr-tweaks: react-grab route',
    );

    webCtx.on('webserver/index-inject', (table) => {
      // Unshift ahead of boot scripts so bippy hooks __REACT_DEVTOOLS_GLOBAL_HOOK__
      // before React mounts. __REACT_GRAB_DISABLED__ prevents auto-init & telemetry;
      // client.js initializes React Grab with DSH-specific options and cleanup.
      table.unshift(
        { kind: 'global', name: '__REACT_GRAB_DISABLED__', value: true },
        { kind: 'script-src', placement: 'head', src: bundleSrc },
      );
    });
  });
}
