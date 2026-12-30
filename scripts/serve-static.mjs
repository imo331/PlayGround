/* Minimal static file server for the built NOCTURNE FC 27 app. */
import { createServer } from 'node:http'
import { createReadStream, existsSync, statSync } from 'node:fs'
import { extname, resolve, sep } from 'node:path'

const root = resolve(process.argv[2] || 'dist')
const port = Number(process.argv[3] || process.env.PORT || 3000)
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.glb': 'model/gltf-binary',
  '.map': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2'
}

if (!existsSync(resolve(root, 'index.html'))) {
  console.error(`Static root is missing index.html: ${root}`)
  process.exit(1)
}

const server = createServer((req, res) => {
  try {
    const url = new URL(req.url || '/', 'http://localhost')
    let pathname
    try { pathname = decodeURIComponent(url.pathname) } catch { res.writeHead(400); res.end('Bad request'); return }
    let file = resolve(root, '.' + pathname)
    if (file !== root && !file.startsWith(root + sep)) { res.writeHead(403); res.end('Forbidden'); return }
    if (existsSync(file) && statSync(file).isDirectory()) file = resolve(file, 'index.html')
    if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404); res.end('Not found'); return }
    res.writeHead(200, {
      'Content-Type': MIME[extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff'
    })
    if (req.method === 'HEAD') { res.end(); return }
    createReadStream(file).on('error', () => { if (!res.headersSent) res.writeHead(500); res.end() }).pipe(res)
  } catch (error) {
    console.error(error)
    if (!res.headersSent) res.writeHead(500)
    res.end('Internal server error')
  }
})

server.on('error', error => { console.error(error); process.exit(1) })
server.listen(port, '0.0.0.0', () => console.log(`Serving ${root} on http://0.0.0.0:${port}`))
const shutdown = () => server.close(() => process.exit(0))
process.on('SIGTERM', shutdown)
process.on('SIGINT', shutdown)
