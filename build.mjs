import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import binaryen from 'binaryen'

const dir = mkdtempSync(join(tmpdir(), 'blood-ui-'))
const wasm = join(dir, 'controls.wasm')
const js = join(dir, 'controls.js')
const blood = (...args) => execFileSync(process.env.BLOOD || 'blood', args, { stdio: 'inherit' })
blood('check')
blood('lint')
blood('test', '--engine', 'vm')
blood('build', 'blood_ui.snap', '--emit', 'cdylib', '--target', 'wasm32-unknown-unknown', '--opt', 'z', '-o', wasm)

// Keep the four public functions. No allocation or trap inspection API crosses this boundary.
const bytes = readFileSync(wasm)
const module = new WebAssembly.Module(bytes)
if (WebAssembly.Module.imports(module).length) throw Error('Expected freestanding controls')
const names = new Set(['snap', 'scale', 'toggle', 'tween'])
const core = binaryen.readBinary(bytes)
for (const { name, kind } of WebAssembly.Module.exports(module)) {
  if (kind !== 'function' || !names.delete(name)) core.removeExport(name)
}
if (names.size) throw Error('Missing controls: ' + [...names])
core.setFeatures(binaryen.Features.All)
core.optimize()
const optimized = core.emitBinary()
core.dispose()
writeFileSync(wasm, optimized)
execFileSync(process.execPath, ['node_modules/binaryen/bin/wasm2js', wasm, '-O3', '-o', js], {
  stdio: 'inherit',
})
writeFileSync(
  'core.js',
  readFileSync(js, 'utf8')
    .replace(/[ \t]+$/gm, '')
    .trim() + '\n',
)
writeFileSync('core.wasm', optimized)
