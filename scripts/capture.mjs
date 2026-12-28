import { readFileSync, mkdirSync, statSync } from 'node:fs'
import { createRequire } from 'node:module'
import { isAbsolute, join, relative, resolve } from 'node:path'

class CaptureError extends Error {
  constructor(message, exitCode = 1) {
    super(message)
    this.exitCode = exitCode
  }
}

const infraError = message => new CaptureError(message, 75)
const defectError = message => new CaptureError(message, 1)

function phase(label, start) {
  console.error(`[timing] ${label}: ${Date.now() - start} ms`)
}

async function timed(label, fn) {
  const start = Date.now()
  try {
    return await fn()
  } finally {
    phase(label, start)
  }
}

const projectDir = resolve(process.env.PROJECT_DIR || process.cwd())
const captureUrl = process.env.CAPTURE_URL
const captureDir = process.env.CAPTURE_DIR

if (!captureUrl || !captureDir) {
  throw defectError('Set CAPTURE_URL and CAPTURE_DIR environment variables.')
}

let targetUrl
try {
  targetUrl = new URL(captureUrl)
} catch {
  throw defectError(`CAPTURE_URL is not a valid URL: ${captureUrl}`)
}
if (targetUrl.protocol !== 'http:' && targetUrl.protocol !== 'https:') {
  throw defectError(`CAPTURE_URL must use http or https: ${captureUrl}`)
}

const outputDir = resolve(captureDir)
const relativeOutput = relative(projectDir, outputDir)
if (relativeOutput === '' || (!relativeOutput.startsWith('..') && !isAbsolute(relativeOutput))) {
  throw defectError(`CAPTURE_DIR must be outside the project source directory: ${outputDir}`)
}

await timed('prepare capture directory', async () => {
  mkdirSync(outputDir, { recursive: true })
})

const runtimeDir = join(process.env.HOME || '', '.local/share/omgithub-playwright')
let chromium
let launchOptions
try {
  const require = createRequire(join(runtimeDir, 'package.json'))
  ;({ chromium } = require('playwright'))
  const configName = process.platform === 'darwin' ? 'metal.json' : 'linux.json'
  const config = JSON.parse(readFileSync(join(runtimeDir, configName), 'utf8'))
  launchOptions = config?.browser?.launchOptions || { headless: true }
  if (process.platform === 'linux' && !process.env.DISPLAY) {
    try {
      process.env.DISPLAY = ':' + readFileSync(join(runtimeDir, 'display'), 'utf8').trim()
    } catch {
      // The launch error below will be reported as browser infrastructure failure.
    }
  }
} catch (error) {
  throw infraError(`Playwright browser runtime is unavailable: ${error.message}`)
}

const devices = [
  {
    name: 'desktop',
    options: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 },
  },
  {
    name: 'mobile',
    options: {
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    },
  },
]

let browser
let exitCode = 0

try {
  browser = await timed('launch browser', async () => {
    try {
      return await chromium.launch({ ...launchOptions, timeout: 30000 })
    } catch (error) {
      throw infraError(`Browser launch failed: ${error.message}`)
    }
  })

  const defects = []

  for (const device of devices) {
    const deviceStart = Date.now()
    let page

    try {
      page = await timed(`${device.name}: open page`, async () => {
        try {
          return await browser.newPage(device.options)
        } catch (error) {
          throw infraError(`${device.name}: could not create browser page: ${error.message}`)
        }
      })
      page.setDefaultTimeout(30000)

      const pageDefects = []
      page.on('pageerror', error => {
        console.error(`[${device.name}] page error: ${error.message}`)
        pageDefects.push(`page error: ${error.message}`)
      })
      page.on('console', message => {
        if (message.type() === 'error') {
          console.error(`[${device.name}] console error: ${message.text()}`)
          pageDefects.push(`console error: ${message.text()}`)
        }
      })
      page.on('response', response => {
        try {
          if (response.status() >= 400 && new URL(response.url()).origin === targetUrl.origin) {
            pageDefects.push(`HTTP ${response.status()}: ${response.url()}`)
          }
        } catch {
          // Ignore non-HTTP responses in diagnostics.
        }
      })

      const response = await timed(`${device.name}: navigate to exact URL`, async () => {
        try {
          return await page.goto(captureUrl, { waitUntil: 'load', timeout: 60000 })
        } catch (error) {
          if (!browser.isConnected()) {
            throw infraError(`${device.name}: browser disconnected during navigation: ${error.message}`)
          }
          throw infraError(`${device.name}: navigation to ${captureUrl} failed: ${error.message}`)
        }
      })

      if (!response) {
        throw infraError(`${device.name}: navigation returned no HTTP response for ${captureUrl}`)
      }
      if (!response.ok()) {
        const status = response.status()
        const transient = status === 408 || status === 429 || status >= 500
        const message = `${device.name}: HTTP ${status} loading ${captureUrl}`
        if (transient) throw infraError(message)
        throw defectError(message)
      }

      let appState
      try {
        appState = await timed(`${device.name}: wait for rendered app`, async () => {
          const handle = await page.waitForFunction(() => {
            const app = document.getElementById('app')
            const state = app?.dataset.state
            return state === 'landing' || state === 'playing' || state === 'error' ? state : null
          }, null, { timeout: 120000 })
          return handle.jsonValue()
        })
      } catch (error) {
        if (!browser.isConnected()) {
          throw infraError(`${device.name}: browser disconnected while waiting for render: ${error.message}`)
        }
        throw defectError(`${device.name}: app did not finish rendering: ${error.message}`)
      }

      if (appState === 'error') {
        const message = await page.locator('#loading-text').textContent({ timeout: 2000 }).catch(() => '')
        throw defectError(`${device.name}: app reported a rendering error: ${message || 'unknown error'}`)
      }

      await timed(`${device.name}: verify visible content`, async () => {
        if (appState === 'landing') {
          await page.locator('#landing').waitFor({ state: 'visible', timeout: 30000 })
        }
        await page.locator('#scene').waitFor({ state: 'visible', timeout: 30000 })
        await page.waitForFunction(() => document.fonts.status === 'loaded', null, { timeout: 30000 })
        await page.waitForFunction(() => {
          const canvas = document.getElementById('scene')
          if (!canvas || canvas.width <= 0 || canvas.height <= 0) return false
          const rect = canvas.getBoundingClientRect()
          return rect.width > 0 && rect.height > 0
        }, null, { timeout: 30000 })
      })

      let started = appState === 'playing'
      if (!started && process.env.CAPTURE_AUTO_START !== 'false') {
        const selector = process.env.CAPTURE_START_SELECTOR || '#start-btn'
        await timed(`${device.name}: start gameplay`, async () => {
          try {
            const button = page.locator(selector)
            await button.waitFor({ state: 'visible', timeout: 15000 })
            await button.click({ timeout: 5000 })
            started = true
          } catch (error) {
            if (!browser.isConnected()) {
              throw infraError(`${device.name}: browser disconnected while starting gameplay: ${error.message}`)
            }
            throw defectError(`${device.name}: could not click start button "${selector}": ${error.message}`)
          }
          await page.waitForFunction(() => document.getElementById('app')?.dataset.state === 'playing', null, { timeout: 30000 }).catch(error => {
            if (!browser.isConnected()) {
              throw infraError(`${device.name}: browser disconnected after starting gameplay: ${error.message}`)
            }
            throw defectError(`${device.name}: gameplay did not become active: ${error.message}`)
          })
          await page.locator('#hud').waitFor({ state: 'visible', timeout: 15000 })
        })
      }

      if (started) {
        await page.waitForTimeout(1200)
      } else {
        await page.waitForTimeout(600)
      }

      const screenshotPath = join(outputDir, `final-${device.name}.png`)
      await timed(`${device.name}: capture final-${device.name}.png`, async () => {
        try {
          await page.screenshot({ path: screenshotPath, type: 'png', timeout: 60000 })
        } catch (error) {
          if (error.name === 'TimeoutError' || !browser.isConnected()) {
            throw infraError(`${device.name}: screenshot browser failure: ${error.message}`)
          }
          throw error
        }
      })

      const bytes = statSync(screenshotPath).size
      console.error(`[capture] ${device.name}: ${screenshotPath} (${bytes} bytes)`)
      if (bytes < 15000) {
        pageDefects.push(`final-${device.name}.png is suspiciously small (${bytes} bytes)`)
      }
      defects.push(...pageDefects.map(defect => `${device.name}: ${defect}`))
    } finally {
      await page?.close().catch(() => {})
      phase(`${device.name}: capture total`, deviceStart)
    }
  }

  if (defects.length > 0) {
    throw defectError(`Rendering defects detected:\n${defects.join('\n')}`)
  }
} catch (error) {
  console.error(error?.stack || String(error))
  exitCode = error instanceof CaptureError ? error.exitCode : 1
} finally {
  if (browser) {
    const closeStart = Date.now()
    try {
      await Promise.race([
        browser.close(),
        new Promise((_, reject) => setTimeout(() => reject(new Error('browser close timed out')), 15000)),
      ])
    } catch (error) {
      console.error(`Browser close failed: ${error.message}`)
      if (exitCode === 0) exitCode = 75
    }
    phase('close browser', closeStart)
  }
}

process.exit(exitCode)
