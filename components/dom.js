import { slider, switchControl, barChart, mount, on } from '../index.js'

// Each call reads the same snapshot. Publish only after every field has been reduced.
export function model(engine, size) {
  let state = Array(size).fill(0)
  function dispatch(key, value = 0) {
    state = state.map((_, i) => engine.update(i + 1, key, value, ...state))
    return state.slice()
  }
  dispatch(0)
  return {
    dispatch,
    read: (key, index = 0) => engine.view_value(key, index, ...state),
    snapshot: () => state.slice(),
  }
}

// Native controls handle focus and text composition. Blood owns all decisions.
export function calculator(root, engine, { fields, outputs, formats = {} }) {
  const store = model(engine, fields.length)
  const keys = new Map(fields.map((name, i) => [name, i + 1]))
  const ids = new Map(outputs.map((name, i) => [name, i + 1]))
  function read(name, index) {
    if (keys.has(name)) return state[keys.get(name) - 1]
    if (!ids.has(name)) throw new Error('Unknown output ' + name)
    return store.read(ids.get(name), index)
  }
  function template(text) {
    return text.replace(/\{(\w+)(?::(\w+))?\}/g, (_, key, format) =>
      format ? formats[format](read(key)) : read(key),
    )
  }
  let state = store.snapshot()
  const renders = []
  function send(key, value) {
    const previous = state
    state = store.dispatch(key, value)
    for (const render of renders) render(previous)
  }
  return mount((use) => {
    for (const el of root.querySelectorAll('[data-key]')) {
      const key = keys.get(el.dataset.key)
      if (!key) throw new Error('Unknown field ' + el.dataset.key)
      const toggle = el.getAttribute('role') === 'switch'
      const set = (toggle ? switchControl : slider)(el, (value) => send(key, Number(value)))
      use(set.dispose)
      renders.push((previous) => {
        const value = state[key - 1]
        if (
          previous[key - 1] !== value &&
          !(toggle && el.getAttribute('aria-checked') === String(Boolean(value)))
        )
          set(toggle ? Boolean(value) : value)
      })
    }
    for (const el of root.querySelectorAll('[data-choice]')) {
      use(on(el, 'change', () => send(fields.length + 1, Number(el.dataset.choice))))
      renders.push(() => {
        el.checked = read(el.dataset.selected) === Number(el.dataset.choice)
      })
    }
    for (const el of root.querySelectorAll('[data-reset]')) use(on(el, 'click', () => send(0)))
    for (const el of root.querySelectorAll('[data-text]'))
      renders.push(() => {
        const text = template(el.dataset.text)
        if (el.textContent !== text) el.textContent = text
      })
    for (const el of root.querySelectorAll('[data-show]'))
      renders.push(() => {
        el.hidden = read(el.dataset.show) !== Number(el.dataset.when)
      })
    for (const el of root.querySelectorAll('[data-class]'))
      renders.push(() => {
        el.classList.toggle(el.dataset.class, read(el.dataset.match) === Number(el.dataset.when))
      })
    for (const el of root.querySelectorAll('[data-columns]')) {
      const count = Number(el.dataset.columns)
      const classes = el.dataset.classes.split(' ')
      const draw = barChart(el, count)
      renders.push(() =>
        draw(
          Array.from({ length: count }, (_, i) => read(el.dataset.values, i)),
          (i) => classes[read(el.dataset.series, i)],
          template(el.dataset.label),
        ),
      )
    }
    for (const render of renders) render([])
  })
}
