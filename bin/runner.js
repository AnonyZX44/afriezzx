const { spawn } = require('child_process')
const fs = require('fs')
const path = require('path')

const ROOT = path.join(__dirname, '..')
const SYNC = path.join(__dirname, 'session-sync.js')
const RUN_ID = process.env.RUN_ID || `${Date.now()}-${Math.random().toString(16).slice(2, 8)}`
const MAX_MS = Number(process.env.RUN_MS || 21000000)
const SYNC_MS = Number(process.env.SYNC_MS || 60000)
const SESSION = path.join(ROOT, process.env.SESSION_DIR || 'session')

process.env.RUN_ID = RUN_ID

function sync(args, inherit) {
  return new Promise((resolve) => {
    const p = spawn(process.execPath, [SYNC, ...args], {
      cwd: ROOT,
      env: process.env,
      stdio: inherit ? 'inherit' : 'pipe'
    })
    p.on('close', (code) => resolve(code))
    p.on('error', () => resolve(1))
  })
}

function fingerprint() {
  try {
    return fs.readdirSync(SESSION).map((f) => {
      const s = fs.statSync(path.join(SESSION, f))
      return `${f}:${s.size}:${s.mtimeMs}`
    }).join('|')
  } catch {
    return ''
  }
}

async function main() {
  const locked = await sync(['lock'], true)
  if (locked === 2) process.exit(0)

  const started = Date.now()
  let last = ''

  const bot = spawn(process.execPath, [path.join(ROOT, 'index.js')], {
    cwd: ROOT,
    env: process.env,
    stdio: 'inherit'
  })

  const tick = setInterval(async () => {
    await sync(['ping'])
    const now = fingerprint()
    if (now && now !== last) {
      last = now
      await sync(['push'])
    }
  }, SYNC_MS)

  const stop = async (reason) => {
    clearInterval(tick)
    try { bot.kill('SIGTERM') } catch {}
    await new Promise((r) => setTimeout(r, 4000))
    try { bot.kill('SIGKILL') } catch {}
    await sync(['push'], true)
    await sync(['unlock'], true)
    console.log(`[RUNNER] selesai: ${reason} (${Math.round((Date.now() - started) / 1000)}s)`)
    process.exit(0)
  }

  setTimeout(() => stop('batas waktu'), MAX_MS)
  process.on('SIGTERM', () => stop('sigterm'))
  process.on('SIGINT', () => stop('sigint'))
  bot.on('exit', (code) => stop(`bot keluar kode ${code}`))
}

main().catch(async (e) => {
  console.error('[RUNNER]', e.message)
  await sync(['unlock'], true)
  process.exit(1)
})
