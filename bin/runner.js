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

const SUPABASE_URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '')
const SUPABASE_KEY = process.env.SUPABASE_KEY || ''
const BUCKET = process.env.SESSION_BUCKET || 'wa-session'
let tail = ''
let logBuf = ''

async function publishLog() {
  if (!SUPABASE_URL || !SUPABASE_KEY || !logBuf) return
  const body = logBuf.slice(-60000)
  try {
    await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/state/log.txt`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'text/plain',
        'x-upsert': 'true'
      },
      body
    })
  } catch {}
}

async function publishPairing(code) {
  if (!SUPABASE_URL || !SUPABASE_KEY) return
  try {
    await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}/state/pairing.txt`, {
      method: 'POST',
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        'Content-Type': 'text/plain',
        'x-upsert': 'true'
      },
      body: `${code}\n${new Date().toISOString()}\n`
    })
    console.log(`[RUNNER] kode pairing disimpan: ${code}`)
  } catch (e) {
    console.error('[RUNNER] gagal simpan pairing', e.message)
  }
}

function scan(chunk) {
  tail = (tail + chunk).slice(-4000)
  const m = tail.match(/\b[A-Z0-9]{4}-[A-Z0-9]{4}\b/)
  if (m) {
    tail = ''
    publishPairing(m[0])
  }
}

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
    stdio: ['ignore', 'pipe', 'pipe']
  })

  const relay = (chunk) => {
    process.stdout.write(chunk)
    const text = String(chunk)
    logBuf = (logBuf + text).slice(-60000)
    scan(text)
  }
  bot.stdout.on('data', relay)
  bot.stderr.on('data', relay)

  const tick = setInterval(async () => {
    await sync(['ping'])
    await publishLog()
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
