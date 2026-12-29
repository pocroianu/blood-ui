export type Dispose = () => void
export interface Readable<T> {
  readonly value: T
}
export interface Signal<T> {
  value: T
}
export function signal<T>(value: T): Signal<T>
export function computed<T>(read: () => T): Readable<T>
export function effect(fn: () => void | Dispose): Dispose
export function batch<T>(fn: () => T): T
export function mount(setup: (use: (dispose: Dispose) => void) => void): Dispose
export function on<E extends keyof HTMLElementEventMap>(
  element: HTMLElement,
  event: E,
  listener: (event: HTMLElementEventMap[E]) => void,
): Dispose
export function bindText<T>(element: Node, source: Readable<T>, format?: (value: T) => string): Dispose
export function bindInput(
  input: HTMLInputElement,
  source: Signal<number> | Signal<string> | Signal<boolean>,
): Dispose
