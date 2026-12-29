# Blood UI 0.6

Blood UI connects Blood calculations to ordinary HTML controls. It works without a framework. The optional Preact bindings still use a separate entry point.

[Try the savings goal example](examples/goal.html) from a local HTTP server at the repo root. With Node installed, run `npx serve .` and open `/examples/goal.html`. The example shows which engine loaded. The JavaScript module can be read in [goal.js](examples/goal.js).

## Blood components with native HTML

[Calculator components](components/README.md) pair a Blood reducer with HTML fields, choices, switches, charts and formatted outputs. [Wattmeter](https://github.com/pocroianu/wattmeter) uses this route for sites with strict script policies.

## Build a view in Blood

The experimental [ui.web example](web/README.md) puts the savings calculator's model, events, validation, layout and widgets in Blood. A shared JavaScript host connects it to the browser. From a checkout, run `npm ci` and `npm run demo`, then open `dist/savings.html` offline. This optional runtime stays out of the npm package.

## Reactive controls

```html
<input id="gross" type="number" step="1">
<output id="annual"></output>
```

```js
import { signal, computed, mount, bindInput, bindText } from '@pocroianu/blood-ui/reactive'

const gross = signal(2000)
const annual = computed(() => gross.value * 12)
const euro = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' })

const dispose = mount(use => {
  use(bindInput(document.querySelector('#gross'), gross))
  use(bindText(document.querySelector('#annual'), annual, euro.format))
})
// Call dispose() when removing this component.
```

- `signal(initial)` exposes a writable `.value`. Assign a new value to notify subscribers. Mutating a nested property in place does not notify them.
- `computed(read)` caches a pure calculation and tracks the signals read on each branch. Read it via `.value`. A changed dependency invalidates subscribers even if the derived result is equal.
- `effect(fn)` runs immediately and synchronously on changes. Return a cleanup function to release resources before reruns and disposal. Keep reads synchronous.
- `batch(fn)` groups synchronous writes. Reads see current values and pending effects run once at the outer boundary unless they trigger further writes.
- `mount(use => ...)` groups disposers in reverse registration order. Register effects, bindings, child mounts and `on(element, event, listener)` with `use`. Call the returned function on teardown.
- `bindInput` supports text, checkbox, range and number inputs. Match the signal type to the control. Empty numbers revert on blur. Use `bindSlider` for paired inputs, formatting, clamping and snapping.

## Native Wasm or static JavaScript

The four functions in [main.blood](main.blood) use Blood's own export ABI. The compiler builds a freestanding WebAssembly library without host imports. Binaryen removes unrelated runtime exports and generates the static JS fallback from the same module. Browser events, dependency tracking and DOM updates live in JavaScript.

```js
import { bindSlider, signal, loadCore } from '@pocroianu/blood-ui'
import url from '@pocroianu/blood-ui/core.wasm?url&no-inline' // Vite asset URL
import '@pocroianu/blood-ui/styles.css'

const { core, engine } = await loadCore(url, { onFallback: console.warn })
const saved = signal(900)
const dispose = bindSlider(document.querySelector('#amount'), saved, core)
```

Pass a trusted module URL. If fetching or instantiation fails, the loader returns the generated JavaScript implementation. For a strict script policy that blocks Wasm, skip the loader and omit the core argument. This avoids a blocked request and console warning. The default controls work synchronously. Import `/wasm` alone to load the numerical functions without importing the DOM adapter.

Our native DOM adapter is independent of upstream [ui.web](https://github.com/anomalyco/blood/tree/dev/pkg/ui/web), which provides a browser host for Blood applications using a rendered surface.

## Controls

- `bindSlider(root, signal, core?)` binds a text input and a range input. Use integer ticks, a span from 1 to 400000 evenly divisible by step, and an optional positive data-factor to convert ticks to display units. Use data-unit for the accessible range label. See the example for markup.
- `bindSwitch(button, signal, core?)` binds a boolean signal to a role=switch button with a thumb child.
- Existing `slider(root, callback, core?)` and `switchControl(button, callback, core?)` return setters. Call `setter.dispose()` to remove listeners and stop animations.
- `barChart(root, count, core?)` returns a function accepting integer values from 0 to 400000, a bar class function and an accessible label.

## Development

Run `npm ci`, `npm test`, `npm run test:types` and `npm run test:browser` with Chrome installed. Set BROWSERS to chrome,firefox,webkit to include the matching Playwright binaries.

After changing main.blood run `npm run build` with Blood 0.0.26, a Wasm-capable Clang and wasm-ld. Set BLOOD, BLOOD_CC and BLOOD_WASM_LD to executable paths if needed. The build checks and lints Blood, runs VM tests and compiles the browser module. Commit both generated files. Normal installs require no Blood toolchain.

Import the optional Preact 10 bindings from `@pocroianu/blood-ui/preact`. After editing bindings run `npm run build:bindings` and commit the compiled preact directory. Styles and the original Preact component designs come from the MIT-licensed pocroianu/ui project. See UI-LICENSE.
