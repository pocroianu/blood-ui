import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createElement as h} from 'react'
import {renderToStaticMarkup as render} from 'react-dom/server'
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
test('accessible components render without a browser',()=>{
  assert.match(render(h(ui.BarChart,{values:[10,5],label:'Power'})),/height:50%/)
  assert.match(render(h(ui.Switch,{label:'Test',checked:true})),/aria-checked="true"/)
  assert.match(render(h(ui.NumberSliderInput,{label:'Rate',step:.001,max:10,value:1.3})),/progress:13%/)
  assert.match(render(h(ui.Button,null,'Reset')),/type="button"/)
  assert.match(render(h(ui.Counter,{value:7})),/>7</)
})
