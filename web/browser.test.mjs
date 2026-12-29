import { chromium, firefox, webkit } from 'playwright-core'
import { existsSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import test from 'node:test'
import assert from 'node:assert/strict'

for (const engine of (process.env.BROWSERS || 'chrome').split(',')) {
  test(engine + ' Blood web surface', async () => {
    const browser = await (engine === 'chrome' ? chromium : { firefox, webkit }[engine]).launch(
      engine === 'chrome' ? { channel: 'chrome' } : {},
    )
    try {
      const p = await browser.newPage({ viewport: { width: 390, height: 720 } })
      const errors = []
      p.on('pageerror', (error) => errors.push(error.message))
      p.setDefaultTimeout(10000)
      let allowWasm = true
      await p.route('https://localhost/**', (route) => {
        const path = new URL(route.request().url()).pathname.slice(1)
        if (!existsSync(path)) return route.abort()
        const csp = "script-src 'self'" + (allowWasm ? " 'wasm-unsafe-eval'" : '')
        return route.fulfill({ path, headers: { 'Content-Security-Policy': csp } })
      })
      const url = 'https://localhost/web/goal/index.html'
      await p.goto(url)
      const slider = p.getByRole('slider'),
        field = p.getByRole('textbox'),
        bonus = p.getByRole('switch')
      const summary = async (text) =>
        p.waitForFunction((t) => document.querySelector('#summary').textContent.includes(t), text)
      await summary('30.0% saved')
      assert.equal(await field.inputValue(), '900')
      await slider.press('ArrowRight')
      await summary('2099 to go')
      assert.equal(await field.inputValue(), '901')
      await slider.press('End')
      await summary('Goal reached')
      const replace = async (value) => {
        await field.click()
        await field.press('ControlOrMeta+a')
        await p.keyboard.type(value)
      }
      await replace('3001')
      await summary('Enter 0 to 3000')
      await replace('1500')
      await summary('50.0% saved')
      await bonus.press('Space')
      await summary('58.3% saved')
      assert.equal(await bonus.getAttribute('aria-checked'), 'true')
      await p.getByRole('button', { name: 'Reset' }).press('Enter')
      await summary('30.0% saved')
      assert.equal(await field.inputValue(), '900')
      const box = await slider.boundingBox()
      await p.mouse.click(box.x + box.width / 2, box.y + 10)
      await summary('50.0% saved')
      await p.setViewportSize({ width: 1024, height: 700 })
      await p.waitForFunction(() => document.querySelector('[role=slider]').offsetWidth > 400)
      await summary('50.0% saved')
      allowWasm = false
      await p.goto(url)
      await p.locator('#error').waitFor()
      await p.locator('[data-fallback]').click()
      await p.waitForFunction(() => document.querySelector('#result')?.textContent === '30.0% saved')
      assert.equal(await p.textContent('#engine'), 'Blood / JavaScript')
      if (engine === 'chrome') {
        await p.goto(pathToFileURL('dist/savings.html').href)
        await summary('30.0% saved')
        await bonus.press('Space')
        await summary('38.3% saved')
      }
      assert.deepEqual(errors, [])
    } finally {
      await browser.close()
    }
  })
}
