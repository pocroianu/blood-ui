# Calculator components

Install blood-ui from Git and add `node_modules/@pocroianu/blood-ui/components` to the Blood workspace. Reference that folder as a .Path dependency named `controls`. [Wattmeter](https://github.com/pocroianu/wattmeter) is the complete example.

Use `controls.Change` with `controls.number` and `controls.switch_value` to reduce field events. A `controls.Split` exposes chart values and series by column. Export two functions with unsigned 32-bit arguments and results.

- `update(field, key, value, ...previous)` returns one field of the next model. All fields see the same previous state. Fields are numbered from 1. Key 0 initializes or resets. The key after the last field selects a preset.
- `view_value(output, index, ...state)` returns one computed value. Outputs are numbered from 1. Chart indices start at 0.

```js
import { calculator } from '@pocroianu/blood-ui/components'
import * as engine from './meter.js'
const dispose = calculator(document.querySelector('main'), engine, {
  fields: ['watts', 'off'],
  outputs: ['bill'],
  formats: { money: cents => (cents / 100).toFixed(2) },
})
```

Use `data-key="watts"` on a slider wrapper and `data-key="off"` on a switch. Add `data-text="{bill:money} RON"` to an output. A button with `data-reset` restores defaults. Radio choices use `data-choice` with a numeric value and `data-selected` naming a selector. Conditional elements use `data-show` and `data-when`. Charts take `data-columns`, `data-values`, `data-series`, space-separated `data-classes` and a templated `data-label`. Call dispose before remounting.

The host stores numeric snapshots and connects DOM events. The Blood module supplies the transitions and computed values. Pass either WebAssembly exports or the static module generated with Binaryen wasm2js. No runtime compilation is needed for the latter.
