// An optional single-file build for opening the demo without an HTTP server.
import { build } from 'esbuild'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve, join } from 'node:path'
const app = resolve(process.argv[2] || 'web/goal')
const assets = {
  'surface.wasm': readFileSync(join(app, 'surface.wasm')).toString('base64'),
  'ui.wgsl': readFileSync('web/host/ui.wgsl').toString('base64'),
}
const { outputFiles } = await build({
  entryPoints: ['web/host/host.js'],
  bundle: true,
  format: 'esm',
  write: false,
  minify: true,
  define: { fetch: 'readEmbedded' },
  banner: {
    js: `const assets=${JSON.stringify(assets)}
async function readEmbedded(url){
 const key=String(url).split('/').pop()
 if(!Object.hasOwn(assets,key))throw Error('Unknown resource')
 return new Response(Uint8Array.from(atob(assets[key]),ch=>ch.charCodeAt(0)))
}`,
  },
})
const html = readFileSync(join(app, 'index.html'), 'utf8')
  .replace(/<a href="[^"]+" data-fallback>[^<]+<\/a>/, '')
  .replace(
    '<script type="module" src="../host/host.js"></script>',
    () => '<script type="module">' + outputFiles[0].text.replace(/<\/script/gi, '<\\/script') + '</script>',
  )
  .replace('</html>', () => '<!--\n' + readFileSync('web/LICENSE', 'utf8') + '\n-->\n</html>')
mkdirSync('dist', { recursive: true })
writeFileSync('dist/savings.html', html)
console.log('Open dist/savings.html')
