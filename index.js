import {createElement as h, useEffect, useId, useRef, useState} from 'react'
import {scale, snap, toggle, tween} from './core.js'

function integer(n, max = 400000) {
  if (!Number.isInteger(n) || n < 0 || n > max) throw RangeError('Outside Blood UI integer range')
  return n
}

// Preserve the last displayed position when a transition is reversed mid-flight.
function useTween(value, duration) {
  integer(value, 4000000)
  const [frame, setFrame] = useState(value)
  const current = useRef(value)
  useEffect(() => {
    const from = current.current
    if (!duration || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      current.current = value
      setFrame(value)
      return
    }
    if (from === value) return
    const start = performance.now()
    let id
    function tick(now) {
      const t = Math.max(0, Math.min(1000, Math.round((now-start)*1000/duration)))
      current.current = tween(from, value, t)
      setFrame(current.current)
      if (t < 1000) id = requestAnimationFrame(tick)
    }
    id = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(id)
  }, [value, duration])
  return duration ? frame : value
}

export function Counter({value, duration = 160, format = String, ...props}) {
  return h('span', {...props, 'data-blood':'counter'}, format(useTween(value, duration)))
}

export function Button({type='button', className='', ...props}) {
  return h('button', {type, 'data-blood':'button', className:'pui-btn pui-btn-sm pui-btn-ghost '+className, ...props})
}

export function Switch({label, description, checked, onCheckedChange, disabled=false}) {
  const id = useId()
  const [keyboard, setKeyboard] = useState(false)
  const x = useTween(checked ? 1800 : 0, keyboard ? 0 : 160)
  return h('div', {className:'pui-switch-row','data-blood':'switch'},
    h('div', {className:'pui-switch-copy'},
      h('label', {htmlFor:id, className:'pui-switch-label'}, label),
      description && h('span', {id:id+'-desc', className:'pui-switch-desc'}, description)),
    h('button', {id, type:'button', role:'switch', disabled, className:'pui-switch',
      'aria-checked':checked, 'data-state':checked?'checked':'unchecked',
      'aria-describedby':description ? id+'-desc' : undefined,
      onClick:e=>{
        setKeyboard(e.detail === 0)
        onCheckedChange(Boolean(toggle(Number(checked),Number(disabled))))
      }},
      h('span', {className:'pui-switch-thumb',style:{transform:'translateX('+x/100+'px)'}})))
}

// Convert decimal inputs into fixed-point ticks before calling the Blood core.
export function NumberSliderInput({label, suffix='', value, max, min=0, step=1, onChange}) {
  const id = useId()
  const factor = 1000
  const ticks = n => integer(Math.round(n*factor), 4000000)
  const limit = ticks(max-min)
  const stride = ticks(step)
  if (!stride || limit % stride) throw RangeError('Step must divide the slider range')
  const [draft,setDraft] = useState(null)
  const change = n => {
    if (!Number.isFinite(n)) return
    const bounded = Math.min(max,Math.max(min,n))
    onChange(Math.round(min*factor + snap(ticks(bounded-min),limit,stride))/factor)
  }
  const progress = scale(Math.round((value-min)*100), integer(Math.round((max-min)*100)))
  return h('div', {className:'pui-slider-field pui-nums','data-blood':'slider'},
    h('div',{className:'pui-slider-head'},h('label',{className:'pui-field-label',htmlFor:id},label)),
    h('div',{className:'pui-input-box'},
      h('input',{id, inputMode:'decimal', value:draft ?? String(value),
        'aria-describedby':suffix ? id+'-unit' : undefined,
        onFocus:e=>e.target.select(),
        onChange:e=>setDraft(e.target.value),
        onKeyDown:e=>{
          if (e.key==='Escape') { setDraft(null); e.currentTarget.select() }
          if (e.key==='Enter') { e.preventDefault(); e.currentTarget.blur() }
        },
        onBlur:()=>{
          if (draft?.trim()) change(Number(draft.trim().replace(',','.')))
          setDraft(null)
        }}),
      suffix && h('span',{id:id+'-unit',className:'pui-affix'},suffix)),
    h('div',{className:'pui-range-wrap',style:{'--pui-progress':progress/100+'%'}},
      h('input',{type:'range',min,max,step,value,'aria-label':label+' slider',
        'aria-valuetext':value+' '+suffix,onChange:e=>change(e.target.valueAsNumber)})))
}

export function BarChart({values, label, className='', barClass=()=>''}) {
  const peak = values.reduce((m,v)=>Math.max(m,integer(v)),0)
  return h('div', {role:'img','aria-label':label,'data-blood':'chart',className,
    style:{display:'flex',alignItems:'end'}},
    values.map((value,i)=>h('span',{key:i,className:barClass(i),style:{
      flex:1,height:scale(value,peak)/100+'%'
    }})))
}
