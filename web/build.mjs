import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdtempSync, rmSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { tmpdir } from 'node:os'
import { fileURLToPath } from 'node:url'

const cwd = resolve(process.argv[2] || 'web/goal')
const scratch = mkdtempSync(join(tmpdir(), 'blood-surface-'))
const raw = join(scratch, 'surface.wasm')
const opt = join(scratch, 'optimized.wasm')
const binaryen = fileURLToPath(new URL('../node_modules/binaryen/bin/wasm-opt', import.meta.url))
const blood = (...args) => execFileSync(process.env.BLOOD || 'blood', args, { cwd, stdio: 'inherit' })

try {
  blood('check')
  blood('lint')
  blood('test', '--engine', 'vm')
  blood(
    'build',
    'preview.open_surface',
    '--emit',
    'cdylib',
    '--target',
    'wasm32-unknown-unknown',
    '--opt',
    'z',
    '-o',
    raw,
  )
  execFileSync(process.execPath, [binaryen, raw, '-Oz', '--all-features', '-o', opt], { stdio: 'inherit' })
  const bytes = readFileSync(opt)
  const module = new WebAssembly.Module(bytes)
  if (WebAssembly.Module.imports(module).length) throw Error('The browser surface must be freestanding')
  const exports = new Set(WebAssembly.Module.exports(module).map((e) => e.name))
  for (const name of ['open_surface', 'close_surface', 'step_surface', 'edit_surface', 'memory']) {
    if (!exports.has(name)) throw Error('Missing export: ' + name)
  }
  writeFileSync(join(cwd, 'surface.wasm'), bytes)
  console.log('Built', cwd, bytes.length, 'bytes')
} finally {
  rmSync(scratch, { recursive: true, force: true })
}
