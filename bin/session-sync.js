const fs = require('fs')
const path = require('path')

const URL = (process.env.SUPABASE_URL || '').replace(/\/$/, '')
const KEY = process.env.SUPABASE_KEY || ''
const BUCKET = process.env.SESSION_BUCKET || 'wa-session'
const DIR = process.env.SESSION_DIR || 'session'
const PREFIX = 'data'

if (!URL || !KEY) {
  console.error('[SYNC] SUPABASE_URL / SUPABASE_KEY kosong')
  process.exit(1)
}

const headers = { apikey: KEY, Authorization: `Bearer ${KEY}` }

async function list(prefix) {
  const r = await fetch(`${URL}/storage/v1/object/list/${BUCKET}`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prefix, limit: 1000, offset: 0, sortBy: { column: 'name', order: 'asc' } })
  })
  if (!r.ok) throw new Error(`list ${r.status} ${await r.text()}`)
  return r.json()
}

async function download(name) {
  const r = await fetch(`${URL}/storage/v1/object/${BUCKET}/${PREFIX}/${name}`, { headers })
  if (!r.ok) throw new Error(`get ${name} ${r.status}`)
  return Buffer.from(await r.arrayBuffer())
}

async function upload(name, buf) {
  const r = await fetch(`${URL}/storage/v1/object/${BUCKET}/${PREFIX}/${name}`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/octet-stream', 'x-upsert': 'true', 'cache-control': 'no-cache' },
    body: buf
  })
  if (!r.ok) throw new Error(`put ${name} ${r.status} ${await r.text()}`)
}

async function removeAll() {
  const items = await list(PREFIX)
  const names = (items || []).map((x) => x.name).filter(Boolean)
  if (!names.length) return
  const r = await fetch(`${URL}/storage/v1/object/${BUCKET}`, {
    method: 'DELETE',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prefixes: names.map((n) => `${PREFIX}/${n}`) })
  })
  if (!r.ok) console.error('[SYNC] hapus gagal', r.status)
}

async function ensureBucket() {
  const r = await fetch(`${URL}/storage/v1/bucket`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: BUCKET, name: BUCKET, public: false, file_size_limit: 10485760 })
  })
  if (!r.ok && r.status !== 400 && r.status !== 409) console.error('[SYNC] bucket', r.status, await r.text())
}

async function pull() {
  await ensureBucket()
  fs.mkdirSync(DIR, { recursive: true })
  const items = await list(PREFIX)
  let n = 0
  for (const item of items || []) {
    if (!item || !item.name) continue
    const buf = await download(item.name)
    fs.writeFileSync(path.join(DIR, item.name), buf)
    n++
  }
  console.log(`[SYNC] pull ${n} berkas sesi`)
}

async function push() {
  if (!fs.existsSync(DIR)) return console.log('[SYNC] belum ada folder sesi')
  const files = fs.readdirSync(DIR).filter((f) => fs.statSync(path.join(DIR, f)).isFile())
  for (const f of files) await upload(f, fs.readFileSync(path.join(DIR, f)))
  console.log(`[SYNC] push ${files.length} berkas sesi`)
}

async function lock(id, ttlMs) {
  const lockPath = `${BUCKET}/lock.json`
  const body = JSON.stringify({ id, at: Date.now() })
  const put = (upsert) =>
    fetch(`${URL}/storage/v1/object/${lockPath}`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json', 'x-upsert': upsert ? 'true' : 'false' },
      body
    })
  let r = await put(false)
  if (r.ok) return console.log('[SYNC] lock didapat')
  const cur = await fetch(`${URL}/storage/v1/object/${lockPath}`, { headers })
  if (cur.ok) {
    const data = await cur.json().catch(() => ({}))
    if (Date.now() - Number(data.at || 0) > ttlMs) {
      r = await put(true)
      if (r.ok) return console.log('[SYNC] lock basi diambil alih')
    }
  }
  console.error('[SYNC] lock dipegang proses lain, keluar')
  process.exit(2)
}

async function unlock() {
  await fetch(`${URL}/storage/v1/object/${BUCKET}/lock.json`, { method: 'DELETE', headers })
  console.log('[SYNC] lock dilepas')
}

async function ping(id) {
  await fetch(`${URL}/storage/v1/object/${BUCKET}/lock.json`, {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json', 'x-upsert': 'true' },
    body: JSON.stringify({ id, at: Date.now() })
  })
}

const cmd = process.argv[2]
const run = {
  pull,
  push,
  clear: removeAll,
  lock: () => lock(process.env.RUN_ID || String(process.pid), Number(process.env.LOCK_TTL_MS || 600000)),
  unlock,
  ping: () => ping(process.env.RUN_ID || String(process.pid))
}[cmd]

if (!run) {
  console.error('pakai: session-sync.js pull|push|clear|lock|unlock|ping')
  process.exit(1)
}

run().catch((e) => {
  console.error('[SYNC]', e.message)
  process.exit(1)
})
