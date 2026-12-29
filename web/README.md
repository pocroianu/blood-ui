# Blood views in the browser

The savings calculator uses Blood's ui.web package. [goal.blood](goal/goal.blood) owns the model, validation, arithmetic, events, widget tree and layout. The [frame adapter](goal/frame.blood) exposes the surface to a reusable [browser host](host/host.js). No application-specific JavaScript is needed.

## Try it

Run these commands from the repository root with Node 24 and npm. The compiled WebAssembly is checked in.

```sh
npm ci
npm run demo
npm run test:web
```

Open `dist/savings.html` directly. It embeds the host, shader and Wasm and requires JavaScript and WebAssembly. The test command uses installed Chrome by default. Set `BROWSERS=chrome,firefox,webkit` with the corresponding Playwright browsers installed to exercise all three engines.

For a side-by-side comparison, run `npx serve .` and open `/web/goal/index.html` and `/examples/goal.html`. The hosted page links to the HTML version, which can run with Wasm blocked. The offline file only includes the Blood version.

## Build another calculator

1. Copy `web/goal` to `web/my-app`. Keep the frame adapter and the `preview` namespace. Replace the model, messages, `on` and `draw` in [goal.blood](goal/goal.blood), and update the package name and tests.
2. Update the title, accessible names and fallback link in [index.html](goal/index.html). Set `data-height` for the surface and `data-range-label` for the slider. The hidden output mirrors the first `data-runs` text runs for screen readers. Check that the summary still makes sense after changing the layout.
3. Use Blood 0.0.26 with Clang and wasm-ld available. Set `BLOOD`, `BLOOD_CC` and `BLOOD_WASM_LD` to absolute executable paths if needed. The first build may need network access for the locked packages.
4. Run `npm run build:web -- web/my-app`. This checks, lints and runs the Blood VM tests, compiles the view, optimizes it and verifies the surface exports and absence of Wasm imports.
5. Serve the repository or run `npm run demo -- web/my-app` to replace `dist/savings.html`. Adapt [the browser tests](browser.test.mjs) to your controls.

## Browser boundary

The host handles browser events, text editing, accessibility overlays and painting via WebGPU or Canvas. This prototype assumes one surface per document and a single slider label. Test keyboard navigation and screen readers for each new layout. Prefer native HTML controls when form semantics, minimal downloads or a no-Wasm path are priorities.

The optimized savings surface is about 519 KB (226 KB gzipped) before the host and shader. The existing 511-byte core only provides calculation helpers. The two modules do different jobs. This experiment is available from the repository and adds no runtime dependency to existing npm consumers.

## Upstream

The host, shader and frame adapter derive from Anomaly's [ui.web](https://github.com/anomalyco/blood/tree/v0.0.26/pkg/ui/web), [shader source](https://github.com/anomalyco/blood/blob/v0.0.26/pkg/ui/linux/shaders.wgsl.inc) and [UI preview](https://github.com/anomalyco/blood/tree/v0.0.26/tools/ui-preview) under the [MIT license](LICENSE). Local changes include the page shell, surface sizing, slider keyboard handling, accessible summary and load error handling. See [package.lock](goal/package.lock) for the pinned Blood dependencies.
