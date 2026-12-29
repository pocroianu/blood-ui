// Browser bindings. The numeric operations come from main.blood via wasm2js.
import {snap, scale, toggle, tween} from './core.js'
export {snap, scale, toggle, tween}

export function slider(root, onChange) {
  const text = root.querySelector('input[type=text]')
  const range = root.querySelector('input[type=range]')
  const factor = Number(root.dataset.factor || 1)
  const limit = Number(range.max)
  const step = Number(range.step || 1)
  if (!Number.isInteger(limit) || limit < 1 || limit > 400000 ||
      !Number.isInteger(step) || step < 1 || limit % step || !(factor > 0)) throw RangeError('Invalid slider')
  let value
  function set(raw) {
    value = snap(Math.round(Math.min(limit, Math.max(0,raw))), limit, step)
    text.value = String(value/factor)
    range.value = String(value)
    range.setAttribute('aria-valuetext',text.value+' '+root.dataset.unit)
    range.parentElement.style.setProperty('--pui-progress',scale(value,limit)/100+'%')
  }
  function commit(raw) {
    const previous = value
    set(Number.isFinite(raw) ? raw : value)
    if (previous !== value) onChange(value)
  }
  range.oninput = () => commit(range.valueAsNumber)
  text.onfocus = () => text.select()
  text.onkeydown = e => {
    if (e.key === 'Escape') { set(value); text.select() }
    if (e.key === 'Enter') { e.preventDefault(); text.blur() }
  }
  text.onblur = () => commit(text.value.trim() ? Number(text.value.replace(',','.'))*factor : value)
  set(range.valueAsNumber)
  return set
}

export function switchControl(button, onChange) {
  let checked = button.getAttribute('aria-checked') === 'true'
  let position = checked ? 1800 : 0
  let frame
  function set(next, animate=false) {
    checked = next
    button.setAttribute('aria-checked', String(next))
    button.dataset.state = next ? 'checked' : 'unchecked'
    cancelAnimationFrame(frame)
    const start = performance.now(), from = position, to = next ? 1800 : 0
    function draw(now) {
      const t = Math.min(1000,Math.max(0,Math.round((now-start)*1000/160)))
      position = tween(from,to,t)
      button.firstElementChild.style.transform = 'translateX('+position/100+'px)'
      if (t < 1000) frame = requestAnimationFrame(draw)
    }
    if (animate && !matchMedia('(prefers-reduced-motion: reduce)').matches) frame = requestAnimationFrame(draw)
    else draw(start+160)
  }
  button.onclick = e => {
    set(Boolean(toggle(Number(checked),Number(button.disabled))), e.detail > 0)
    onChange(checked)
  }
  set(checked)
  return set
}

export function barChart(root,count) {
  const bars = Array.from({length:count},()=>document.createElement('span'))
  root.replaceChildren(...bars)
  return (values,barClass,label)=>{
    const peak = Math.max(0,...values)
    if (values.length !== count || peak > 400000 || values.some(n=>n<0 || !Number.isInteger(n))) throw RangeError('Invalid chart')
    root.setAttribute('aria-label',label)
    bars.forEach((bar,i)=>{
      const height = scale(values[i],peak)/100+'%'
      const name = barClass(i)
      if (name !== bar.className) bar.className = name
      if (height !== bar.style.height) bar.style.height = height
    })
  }
}
