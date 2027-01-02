import {
  signal,
  computed,
  effect,
  mount,
  on,
  batch,
  bindText,
  bindSlider,
  bindSwitch,
  loadCore,
} from '../index.js'

const { core, engine } = await loadCore(new URL('../core.wasm', import.meta.url))
const $ = (selector) => document.querySelector(selector)
$('#engine').textContent = engine === 'wasm' ? 'Blood / WebAssembly' : 'Blood / JavaScript'

const saved = signal(900)
const bonus = signal(false)
const total = computed(() => saved.value + (bonus.value ? 250 : 0))
const progress = computed(() => core.scale(total.value, 3000))

export const dispose = mount((use) => {
  const theme = signal('system')
  const options = document.querySelectorAll('[data-mode]')
  for (const button of options) {
    use(on(button, 'click', () => { theme.value = button.dataset.mode }))
  }
  use(effect(() => {
    document.body.dataset.theme = theme.value
    for (const button of options) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === theme.value))
    }
  }))
  const euros = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 })
  use(bindText($('#remaining'), total, (n) => euros.format(Math.max(0, 3000 - n))))
  use(bindSlider($('#amount'), saved, core))
  use(bindSwitch($('#bonus'), bonus, core))
  use(bindText($('#result'), progress, (n) => (n / 100).toFixed(1) + '% saved'))
  use(
    effect(() => {
      $('progress').value = progress.value
    }),
  )
  use(
    on($('#reset'), 'click', () =>
      batch(() => {
        saved.value = 900
        bonus.value = false
      }),
    ),
  )
})
