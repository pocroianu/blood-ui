import * as fallback from './core.js'
import { effect, mount, on } from './reactive.js'
export * from './reactive.js'
export { loadCore } from './wasm.js'
export { snap, scale, toggle, tween } from './core.js'

export function slider(root, onChange, { snap, scale } = fallback) {
  const text = root.querySelector('input[type=text]')
  const range = root.querySelector('input[type=range]')
  const factor = Number(root.dataset.factor || 1)
  const min = Number(range.min || 0)
  const limit = Number(range.max) - min
  const step = Number(range.step || 1)
  if (
    !Number.isSafeInteger(min) ||
    !Number.isSafeInteger(min + limit) ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 400000 ||
    !Number.isInteger(step) ||
    step < 1 ||
    limit % step ||
    !(factor > 0) ||
    !Number.isFinite(factor)
  )
    throw RangeError('Invalid slider')
  let value
  function set(raw) {
    value = min + snap(Math.round(Math.min(limit, Math.max(0, raw - min))), limit, step)
    text.value = String(value / factor)
    range.value = String(value)
    range.setAttribute('aria-valuetext', (text.value + ' ' + (root.dataset.unit ?? '')).trim())
    range.parentElement.style.setProperty('--pui-progress', scale(value - min, limit) / 100 + '%')
    return value
  }
  function commit(raw) {
    const previous = value
    set(Number.isFinite(raw) ? raw : value)
    if (previous !== value) onChange(value)
  }
  set.dispose = mount((use) => {
    use(on(range, 'input', () => commit(range.valueAsNumber)))
    use(on(text, 'focus', () => text.select()))
    use(
      on(text, 'keydown', (e) => {
        if (e.key === 'Escape') {
          set(value)
          text.select()
        }
        if (e.key === 'Enter') {
          e.preventDefault()
          text.blur()
        }
      }),
    )
    use(
      on(text, 'blur', () =>
        commit(text.value.trim() ? Number(text.value.replace(',', '.')) * factor : value),
      ),
    )
  })
  set(range.valueAsNumber)
  return set
}

export function switchControl(button, onChange, { toggle, tween } = fallback) {
  let checked = button.getAttribute('aria-checked') === 'true'
  let position = checked ? 1800 : 0
  let frame
  function set(next, animate = false) {
    checked = next
    button.setAttribute('aria-checked', String(next))
    button.dataset.state = next ? 'checked' : 'unchecked'
    cancelAnimationFrame(frame)
    const start = performance.now(),
      from = position,
      to = next ? 1800 : 0
    function draw(now) {
      const t = Math.min(1000, Math.max(0, Math.round(((now - start) * 1000) / 160)))
      position = tween(from, to, t)
      button.firstElementChild.style.transform = 'translateX(' + position / 100 + 'px)'
      if (t < 1000) frame = requestAnimationFrame(draw)
    }
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches)
      frame = requestAnimationFrame(draw)
    else draw(start + 160)
    return checked
  }
  const off = on(button, 'click', (e) => {
    set(Boolean(toggle(Number(checked), Number(button.disabled))), e.detail > 0)
    onChange(checked)
  })
  set.dispose = () => {
    off()
    cancelAnimationFrame(frame)
  }
  set(checked)
  return set
}

export function barChart(root, count, { scale } = fallback) {
  const bars = Array.from({ length: count }, () => document.createElement('span'))
  root.replaceChildren(...bars)
  return (values, barClass, label) => {
    const peak = Math.max(0, ...values)
    if (values.length !== count || peak > 400000 || values.some((n) => n < 0 || !Number.isInteger(n)))
      throw RangeError('Invalid chart')
    root.setAttribute('aria-label', label)
    bars.forEach((bar, i) => {
      const height = scale(values[i], peak) / 100 + '%'
      const name = barClass(i)
      if (name !== bar.className) bar.className = name
      if (height !== bar.style.height) bar.style.height = height
    })
  }
}

function bindControl(control, element, source, core) {
  return mount((use) => {
    let displayed
    const set = control(
      element,
      (value) => {
        displayed = value
        source.value = value
      },
      core,
    )
    use(set.dispose)
    use(
      effect(() => {
        if (!Object.is(displayed, source.value)) {
          displayed = source.value
          const normalized = set(displayed)
          if (!Object.is(normalized, displayed)) source.value = normalized
        }
      }),
    )
  })
}

export const bindSlider = (root, source, core) => bindControl(slider, root, source, core)
export const bindSwitch = (button, source, core) => bindControl(switchControl, button, source, core)
