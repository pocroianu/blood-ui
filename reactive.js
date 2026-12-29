// Computeds remember signal versions. Only effects subscribe, so a discarded
// computed needs no manual teardown and a batch can't expose stale derived values.
let collector
let deriving = false
let depth = 0
let flushing = false
const pending = new Set()

function flush() {
  if (depth || flushing) return
  flushing = true
  const errors = []
  const runs = new Map()
  try {
    while (pending.size) {
      const job = pending.values().next().value
      pending.delete(job)
      const count = (runs.get(job) || 0) + 1
      if (count > 100) {
        errors.push(new Error('Reactive update cycle'))
        continue
      }
      runs.set(job, count)
      try {
        job()
      } catch (error) {
        errors.push(error)
      }
    }
  } finally {
    flushing = false
  }
  if (errors.length === 1) throw errors[0]
  if (errors.length) throw new AggregateError(errors, 'Reactive updates failed')
}

export function batch(fn) {
  depth++
  try {
    return fn()
  } finally {
    depth--
    flush()
  }
}

export function signal(initial) {
  let value = initial
  const source = { version: 0, subscribers: new Set() }
  return {
    get value() {
      collector?.(source)
      return value
    },
    set value(next) {
      if (deriving) throw new Error('Computed values must be pure')
      if (Object.is(value, next)) return
      value = next
      source.version++
      for (const job of source.subscribers) pending.add(job)
      flush()
    },
  }
}

export function computed(read) {
  let cache, versions
  let running = false
  function stale() {
    if (!versions) return true
    for (const [source, version] of versions) if (source.version !== version) return true
    return false
  }
  return {
    get value() {
      if (running) throw new Error('Circular computed value')
      if (stale()) {
        const previous = collector
        const wasDeriving = deriving
        const deps = new Map()
        collector = (source) => deps.set(source, source.version)
        running = deriving = true
        try {
          cache = read()
          versions = deps
        } catch (error) {
          // Keep the failed read observable so a later valid input can recover.
          versions = undefined
          for (const source of deps.keys()) previous?.(source)
          throw error
        } finally {
          collector = previous
          deriving = wasDeriving
          running = false
        }
      }
      if (collector) for (const source of versions.keys()) collector(source)
      return cache
    },
  }
}

export function effect(fn) {
  if (deriving) throw new Error('Effects cannot start inside computed values')
  const sources = new Set()
  let stopped = false
  let cleanup
  function reset() {
    for (const source of sources) source.subscribers.delete(run)
    sources.clear()
    const previous = cleanup
    cleanup = undefined
    if (typeof previous === 'function') previous()
  }
  function stop() {
    if (stopped) return
    stopped = true
    pending.delete(run)
    reset()
  }
  function run() {
    const previous = collector
    try {
      collector = undefined
      reset()
      if (stopped) return
      collector = (source) => {
        if (stopped) return
        sources.add(source)
        source.subscribers.add(run)
      }
      cleanup = fn()
      if (stopped) reset()
    } finally {
      collector = previous
    }
  }
  try {
    batch(run)
  } catch (error) {
    stop()
    throw error
  }
  return stop
}

// A component owns every disposer passed to use(), including nested mounts.
export function mount(setup) {
  const cleanups = []
  function dispose() {
    const errors = []
    while (cleanups.length) {
      try {
        cleanups.pop()()
      } catch (error) {
        errors.push(error)
      }
    }
    if (errors.length) throw new AggregateError(errors, 'Component cleanup failed')
  }
  try {
    setup((stop) => cleanups.push(stop))
  } catch (error) {
    dispose()
    throw error
  }
  return dispose
}

export function on(target, event, listener) {
  target.addEventListener(event, listener)
  return () => target.removeEventListener(event, listener)
}

export function bindText(element, source, format = String) {
  return effect(() => {
    const text = format(source.value)
    if (element.textContent !== text) element.textContent = text
  })
}

export function bindInput(input, source) {
  const checkbox = input.type === 'checkbox'
  const numeric = input.type === 'number' || input.type === 'range'
  return mount((use) => {
    use(
      effect(() => {
        const value = source.value
        if (checkbox) {
          input.checked = value
          return
        }
        if (numeric ? input.valueAsNumber !== value : input.value !== value) input.value = String(value)
      }),
    )
    use(
      on(input, 'input', () => {
        if (checkbox) source.value = input.checked
        else if (!numeric) source.value = input.value
        else if (Number.isFinite(input.valueAsNumber)) source.value = input.valueAsNumber
      }),
    )
    if (numeric)
      use(
        on(input, 'blur', () => {
          input.value = String(source.value)
        }),
      )
  })
}
