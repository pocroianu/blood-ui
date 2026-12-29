// Opt in only on pages that permit WebAssembly. A URL may point to a
// fingerprinted asset produced by a bundler. No eval or inline scripts.
export async function loadCore(url, { onFallback } = {}) {
  try {
    const response = await fetch(url)
    if (!response.ok) throw new Error('Blood UI core returned HTTP ' + response.status)
    const { instance } = await WebAssembly.instantiate(await response.arrayBuffer())
    const core = instance.exports
    for (const name of ['snap', 'scale', 'toggle', 'tween']) {
      if (typeof core[name] !== 'function') throw new TypeError('Missing Blood export: ' + name)
    }
    return { engine: 'wasm', core }
  } catch (error) {
    onFallback?.(error)
    return { engine: 'js', core: await import('./core.js') }
  }
}
