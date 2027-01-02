import { chromium, firefox, webkit } from 'playwright-core'
import { existsSync } from 'node:fs'
import assert from 'node:assert/strict'
import test from 'node:test'

for (const engine of (process.env.BROWSERS || 'chrome').split(',')) {
  test(engine + ' reactive bindings using Wasm and fallback', async () => {
    const browser = await (engine === 'chrome' ? chromium : { firefox, webkit }[engine]).launch(
      engine === 'chrome' ? { channel: 'chrome' } : {},
    )
    try {
      for (const allow of [true, false]) {
        const page = await browser.newPage()
        page.setDefaultTimeout(5000)
        const errors = []
        page.on('pageerror', (e) => errors.push(e.message))
        await page.route('https://localhost/**', (route) => {
          const path = new URL(route.request().url()).pathname.slice(1)
          if (!existsSync(path)) return route.abort()
          const csp = "script-src 'self'" + (allow ? " 'wasm-unsafe-eval'" : '')
          return route.fulfill({ path, headers: { 'Content-Security-Policy': csp } })
        })
        await page.goto('https://localhost/examples/goal.html')
        await page.waitForFunction(() => document.querySelector('#result').textContent !== '')
        assert.equal(await page.textContent('#engine'), allow ? 'Blood / WebAssembly' : 'Blood / JavaScript')
        const result = async (expected) =>
          assert.equal(await page.textContent('#result'), expected + '% saved')
        for (const width of [360, 1280]) {
          await page.setViewportSize({ width, height: 800 })
          await page.click('[data-mode=dark]')
          assert.equal(await page.getAttribute('body', 'data-theme'), 'dark')
          assert.equal(await page.getAttribute('[data-mode=dark]', 'aria-pressed'), 'true')
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth))
          await page.click('[data-mode=system]')
        }
        assert.equal(await page.textContent('#remaining'), '€2,100')
        await result('30.0')
        await page.fill('#saved', '1496')
        await page.press('#saved', 'Enter')
        await result('50.0')
        assert.equal(await page.inputValue('#saved'), '1500')
        await page.click('#bonus')
        await result('58.3')
        await page.fill('input[type=range]', '3000')
        await result('100.0')
        await page.click('#reset')
        const normalized = await page.evaluate(async () => {
          const { signal, bindSlider } = await import('/index.js')
          const root = document.querySelector('#amount').cloneNode(true)
          root.querySelector('input[type=range]').min = '1000'
          const value = signal(2004)
          const stop = bindSlider(root, value)
          const observed = [value.value, root.querySelector('input[type=text]').value]
          value.value = 100
          observed.push(value.value)
          stop()
          return observed
        })
        assert.deepEqual(normalized, [2000, '2000', 1000])
        await result('30.0')
        assert.equal(await page.getAttribute('#bonus', 'aria-checked'), 'false')
        await page.evaluate(async () => {
          ;(await import('/examples/goal.js')).dispose()
        })
        await page.fill('input[type=range]', '2600')
        await page.click('#bonus')
        await result('30.0')
        assert.equal(await page.getAttribute('#bonus', 'aria-checked'), 'false')
        assert.deepEqual(errors, [])
        await page.close()
      }
    } finally {
      await browser.close()
    }
  })
}
