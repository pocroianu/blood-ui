export * from './core.js'
export * from './reactive.js'
export * from './wasm.js'
import type { Core } from './wasm.js'
import type { Signal, Dispose } from './reactive.js'
export function slider(
  root: HTMLElement,
  onChange: (value: number) => void,
  core?: Core,
): ((value: number) => void) & { dispose: Dispose }
export function switchControl(
  button: HTMLButtonElement,
  onChange: (value: boolean) => void,
  core?: Core,
): ((checked: boolean, animate?: boolean) => void) & { dispose: Dispose }
export function barChart(
  root: HTMLElement,
  count: number,
  core?: Core,
): (values: number[], barClass: (index: number) => string, label: string) => void
export function bindSlider(root: HTMLElement, source: Signal<number>, core?: Core): Dispose
export function bindSwitch(button: HTMLButtonElement, source: Signal<boolean>, core?: Core): Dispose
