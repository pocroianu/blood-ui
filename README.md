# Blood UI 0.3

Framework-free controls used by [Wattmeter](https://pocroianu.net/wattmeter/). Blood provides integer snapping, scaling, switch state and easing. The browser adapter binds native elements and updates the DOM. The static JS target is generated from Blood through WebAssembly and Binaryen, so no dynamic compilation is required at runtime.

Version 0.2 replaces the React API. Existing applications can keep using commit e3dd8b6. Import slider, switchControl and barChart from @pocroianu/blood-ui and import @pocroianu/blood-ui/styles.css for the shared theme. Use native buttons and outputs. See Wattmeter's index.html and app.js for markup and usage.

- slider(root, callback) binds a text and range input and returns a setter. Values are integer ticks from zero to max (up to 400000). data-factor converts ticks to display units and data-unit labels the value.
- switchControl(button, callback) binds a role=switch button with a thumb child and returns a setter.
- barChart(root, count) returns a function accepting integer values (0 to 400000), a class function and an accessible label.

Run npm ci and npm test. To regenerate core.js and core.wasm from main.blood, run npm run build with Blood 0.0.26 on PATH (or set BLOOD) and uvx for Zig 0.15.2. The LLVM extraction depends on that compiler version. Test after rebuilding. The optional CLI accepts three integers and keeps input branches reachable.

styles.css is the MIT-licensed stylesheet from pocroianu/ui at ce38030. See UI-LICENSE.

## Optional Preact bindings

Import controls from `@pocroianu/blood-ui/preact` in Preact 10 apps. These bindings adapt the MIT-licensed pocroianu/ui components to the Blood core for slider snapping, switch state and proportional breakdown bars. Numeric readouts update immediately. Run `npm run build:bindings` after changing bindings and commit the compiled preact directory. The native DOM entry remains independent of Preact.
