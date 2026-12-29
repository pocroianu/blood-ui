import test from 'node:test'
import assert from 'node:assert/strict'
import { model } from './components/dom.js'

test('reducers see one snapshot and stores are isolated', () => {
  const engine = {
    update: (field, key, value, a, b) => (key === 0 ? field : field === 1 ? b : a),
    view_value: (key, index, a, b) => key * a + index * b,
  }
  const one = model(engine, 2)
  const two = model(engine, 2)
  assert.deepEqual(one.dispatch(1), [2, 1])
  assert.equal(one.read(2, 3), 7)
  const copy = one.snapshot()
  copy[0] = 100
  assert.deepEqual(one.snapshot(), [2, 1])
  assert.deepEqual(two.snapshot(), [1, 2])
  assert.deepEqual(one.dispatch(0), [1, 2])
})
