import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as ui from './index.js'
import * as js from './core.js'
const wasm = (await WebAssembly.instantiate(readFileSync('core.wasm'))).instance.exports

test('generated JS agrees with Blood WebAssembly',()=>{
  for (let n=0;n<=1000;n++) {
    for(const [key,args] of [['scale',[n,800]],['toggle',[n%2,n%3]],['snap',[n,999,7]],
        ['tween',[0,4000000,n]],['tween',[4000000,100,n]]]) {
      assert.equal(js[key](...args),wasm[key](...args))
    }
  }
})
test('control boundaries',()=>{
  assert.equal(js.snap(17,16,5),15)
  assert.equal(js.snap(999,1000,0),0)
  assert.equal(js.scale(400000,400000),10000)
  assert.equal(js.scale(0,0),0)
  assert.equal(js.toggle(1,0),0)
  assert.equal(js.tween(13,17,1000),17)
})
test('bindings load without a browser or framework',()=>{
  for (const key of ['slider','switchControl','barChart']) assert.equal(typeof ui[key],'function')
})
