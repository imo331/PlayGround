/* Capture desktop and mobile screenshots of the running app. */
import { createRequire } from 'node:module'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const url = process.env.CAPTURE_URL
const outputDir = process.env.CAPTURE_DIR
if (!url || !outputDir) {
  console.error('CAPTURE_URL and CAPTURE_DIR must be set.')
  process.exit(1)
}
let target
try {
  target = new URL(url)
  if (!/^https?:$/.test(target.protocol)) throw new Error('unsupported protocol')
} catch {
  console.error(`CAPTURE_URL is not a valid http(s) URL: ${url}`)
  process.exit(1)
}

const runtimeRoot = process.env.OMGITHUB_PLAYWRIGHT_ROOT || join(process.env.HOME || '', '.local/share/omgithub-playwright')
const require = createRequire(join(runtimeRoot, 'package.json'))
let chromium
try {
  ({ chromium } = require('playwright'))
} catch (error) {
  console.error(`Playwright is unavailable at ${runtimeRoot}: ${error.message}`)
  process.exit(1)
}
const configFile = join(runtimeRoot, process.platform === 'darwin' ? 'metal.json' : 'linux.json')
let config = { browser: { launchOptions: { headless: true } } }
try { config = JSON.parse(readFileSync(configFile, 'utf8')) } catch { /* use defaults */ }
if (process.platform === 'linux' && !process.env.DISPLAY) {
  try { process.env.DISPLAY = ':' + readFileSync(join(runtimeRoot, 'display'), 'utf8').trim() } catch { /* keep default */ }
}

const transient = error => Object.assign(error instanceof Error ? error : new Error(String(error)), { exitCode: 75 })
const defect = error => Object.assign(error instanceof Error ? error : new Error(String(error)), { exitCode: 1 })
const now = () => Number(process.hrtime.bigint() / 1000000n)
async function timed(label, fn) {
  const start = now()
  try { return await fn() }
  finally { console.log(`[time] ${label}: ${now() - start} ms`) }
}

const views = [
  { name: 'desktop', file: 'final-desktop.png', options: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 } },
  { name: 'mobile', file: 'final-mobile.png', options: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true } }
]

let browser
try {
  browser = await timed('browser launch', () => chromium.launch({ ...config.browser.launchOptions, timeout: 30000 }).catch(error => { throw transient(error) }))

  for (const view of views) {
    let context
    try {
      context = await timed(`${view.name} context`, () => browser.newContext(view.options).catch(error => { throw transient(error) }))
      const page = await timed(`${view.name} page`, () => context.newPage().catch(error => { throw transient(error) }))
      page.setDefaultTimeout(30000)
      const failures = []
      page.on('pageerror', error => { console.error(`[pageerror:${view.name}] ${error.message}`); failures.push(`page error: ${error.message}`) })
      page.on('response', response => {
        try {
          if (response.status() >= 400 && new URL(response.url()).origin === target.origin) {
            const message = `HTTP ${response.status()}: ${response.url()}`
            console.error(`[http:${view.name}] ${message}`)
            failures.push(message)
          }
        } catch { /* ignore malformed response URL */ }
      })
      const response = await timed(`${view.name} navigation`, () => page.goto(url, { waitUntil: 'load', timeout: 45000 }).catch(error => {
        if (!browser.isConnected()) throw transient(error)
        throw transient(error)
      }))
      if (!response) throw transient(new Error(`No response loading ${url}`))
      if (!response.ok()) {
        const status = response.status()
        const error = new Error(`HTTP ${status} loading ${url}`)
        throw [408, 429, 500, 502, 503, 504].includes(status) || status >= 500 ? transient(error) : defect(error)
      }

      await timed(`${view.name} render wait`, () => page.waitForFunction(() => {
        const app = window.NOCTURNE
        if (!app || !app.engine || !app.state) return false
        if (document.querySelector('#boot')) return false
        const active = [...document.querySelectorAll('.screen.active')].some(element => {
          const rect = element.getBoundingClientRect()
          const style = getComputedStyle(element)
          return rect.width > 0 && rect.height > 0 && style.display !== 'none' && style.visibility !== 'hidden'
        })
        if (!active || document.body.innerText.trim().length < 20) return false
        const frame = app.engine.renderer?.info?.render?.frame || 0
        return frame >= 2
      }, null, { timeout: 60000 }).catch(error => {
        if (!browser.isConnected()) throw transient(error)
        throw defect(new Error(`Rendered content did not become ready for ${view.name}: ${error.message}`))
      }))
      await page.waitForTimeout(900)
      if (failures.length) throw defect(new Error(`Rendering failures for ${view.name}: ${failures.join('; ')}`))

      const output = join(outputDir, view.file)
      const bytes = await timed(`${view.name} screenshot`, () => page.screenshot({ type: 'png', fullPage: false, timeout: 60000 }).catch(error => {
        if (error.name === 'TimeoutError' || !browser.isConnected()) throw transient(error)
        throw defect(error)
      }))
      if (!Buffer.isBuffer(bytes) || bytes.length < 4096 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
        throw defect(new Error(`Screenshot for ${view.name} is empty or not a valid PNG`))
      }
      try { writeFileSync(output, bytes) } catch (error) { throw defect(new Error(`Could not write ${output}: ${error.message}`)) }
      console.log(`Captured ${view.name}: ${output} (${bytes.length} bytes)`)
    } catch (error) {
      throw error?.exitCode ? error : defect(error)
    } finally {
      if (context) await context.close().catch(error => console.error(`Context close failed: ${error.message}`))
    }
  }
} catch (error) {
  console.error(error?.stack || String(error))
  process.exitCode = error?.exitCode === 75 ? 75 : 1
} finally {
  if (browser) {
    await timed('browser close', () => browser.close().catch(error => {
      console.error(`Browser close failed: ${error.message}`)
      if (!process.exitCode) process.exitCode = 75
    }))
  }
}
