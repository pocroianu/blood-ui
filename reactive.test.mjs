import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { signal, computed, batch, effect, mount, bindText, bindInput, loadCore } from './index.js'

test('lazy computed values cache and share dependencies without stale diamond updates', () => {
  const price = signal(5),
    qty = signal(2)
  let reads = 0
  const subtotal = computed(() => {
    reads++
    return price.value * qty.value
  })
  const doubled = computed(() => subtotal.value * 2)
  const seen = []
  assert.equal(reads, 0)
  const stop = effect(() => {
    seen.push([subtotal.value, doubled.value])
  })
  batch(() => {
    price.value = 10
    batch(() => {
      qty.value = 4
    })
    assert.equal(doubled.value, 80)
  })
  qty.value = 4
  stop()
  qty.value = 6
  assert.equal(reads, 2)
  assert.deepEqual(seen, [
    [10, 20],
    [40, 80],
  ])
})

test('conditional dependencies unsubscribe and cleanup runs exactly once', () => {
  const a = signal(2),
    b = signal(4),
    flag = signal(false)
  const choice = computed(() => (flag.value ? a.value : b.value))
  const events = []
  const stop = effect(() => {
    const n = choice.value
    events.push(n)
    return () => events.push(-n)
  })
  a.value = 3
  flag.value = true
  b.value = 5
  batch(() => {
    a.value = 8
    stop()
  })
  stop()
  assert.deepEqual(events, [4, -4, 3, -3])
})

test('errors do not leave the scheduler or failed components subscribed', () => {
  const n = signal(2)
  const checked = computed(() => {
    if (n.value < 0) throw Error('negative')
    return n.value
  })
  const result = {}
  const stop = bindText(result, checked)
  const other = {}
  const done = bindText(other, n)
  assert.throws(() => {
    n.value = -1
  }, /negative/)
  assert.equal(other.textContent, '-1')
  n.value = 4
  assert.equal(result.textContent, '4')
  stop()
  done()
  assert.throws(
    () =>
      mount((use) => {
        use(bindText(result, n))
        throw Error('mount')
      }),
    /mount/,
  )
  n.value = 5
  assert.equal(result.textContent, '4')
})
test('cycles and writes inside computed reads are rejected', () => {
  const a = computed(() => a.value)
  assert.throws(() => a.value, /Circular/)
  const b = signal(1)
  assert.throws(() => computed(() => ++b.value).value, /pure/)
  assert.throws(
    () =>
      effect(() => {
        b.value++
      }),
    /cycle/,
  )
  b.value = 0
})
test('input, derived text and teardown', () => {
  const input = Object.assign(new EventTarget(), { type: 'text', value: '' }),
    label = {}
  const name = signal('Joe')
  const unmount = mount((use) => {
    use(bindInput(input, name))
    use(bindText(label, name, (s) => 'Hello ' + s))
  })
  assert.equal(input.value, 'Joe')
  input.value = 'Jo'
  input.dispatchEvent(new Event('input'))
  assert.equal(label.textContent, 'Hello Jo')
  unmount()
  input.value = 'J'
  input.dispatchEvent(new Event('input'))
  assert.equal(name.value, 'Jo')
  name.value = 'Joe'
  assert.equal(label.textContent, 'Hello Jo')
})
test('real Wasm, invalid module and static fallback', async () => {
  const bytes = readFileSync('core.wasm')
  const result = await loadCore('data:application/wasm;base64,' + bytes.toString('base64'))
  assert.equal(result.engine, 'wasm')
  assert.equal(result.core.snap(15, 100, 10), 20)
  let reason
  const backup = await loadCore('data:application/wasm;base64,QQ==', { onFallback: (e) => (reason = e) })
  assert.ok(reason)
  assert.equal(backup.engine, 'js')
  assert.equal(backup.core.snap(15, 100, 10), 20)
})
