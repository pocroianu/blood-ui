# @pocroianu/blood-ui

Experimental Blood controls for React 18+ using the [shared UI stylesheet](https://github.com/pocroianu/ui). See [Wattmeter](https://pocroianu.net/wattmeter/) for a working integration.

Blood owns fixed-point slider snapping, switch transitions, chart scaling and counter easing. React owns DOM events, focus, formatting and accessibility. The package imports static JavaScript compiled from Blood via WebAssembly with Binaryen. It works under script-src 'self' without dynamic compilation. Low-level consumers can import @pocroianu/blood-ui/core or load core.wasm themselves.

Install with `npm install github:pocroianu/blood-ui github:pocroianu/ui`.

```jsx
import { useState } from 'react'
import { NumberSliderInput, Switch, Button, Counter, BarChart } from '@pocroianu/blood-ui'
import '@pocroianu/ui/styles.css'

export function Shift() {
  const [hours, setHours] = useState(8)
  const [enabled, setEnabled] = useState(true)
  return <>
    <NumberSliderInput label="Hours" value={hours} max={24} onChange={setHours} />
    <Switch label="Enabled" checked={enabled} onCheckedChange={setEnabled} />
    <Counter value={enabled ? hours : 0} />
    <BarChart values={[hours, 24-hours]} label="Active and idle hours" className="hours" barClass={()=> 'column'} />
    <Button onClick={()=>setHours(8)}>Reset</Button>
  </>
}
```

Set the chart container height and column background in CSS. Sliders accept a span up to 4,000 with up to three decimal places and a step dividing the span. Chart samples are integers from 0 to 400,000. Counters accept integers from 0 to 4,000,000. Use duration={0} for exact instantaneous readouts. Controls are controlled by their parent.

## Building

Use Node 24+, npm ci and npm test. The generated core.js and core.wasm are committed. Regenerate with npm run build followed by npm test after editing main.blood. The build requires Blood 0.0.26 (BLOOD or PATH) and uvx for Zig 0.15.2. The build script extracts the four integer functions from Blood LLVM IR, so compiler upgrades require verification. The CLI entry accepts three integer arguments to keep all control paths reachable. CI tests both generated targets without installing Blood.
