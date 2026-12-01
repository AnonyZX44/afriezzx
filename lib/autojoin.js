// lib/autojoin.js — bot otomatis mengikuti 1 Saluran resmi × - Afriezzx </> saat pertama terhubung.
// DIKUNCI: tidak bisa dimatikan lewat settings.js. File ini dijaga lib/integrity.js (kalau diubah, bot menolak menyala).
// Developer: × - Afriezzx </>
// Hanya dijalankan sekali per instalasi (status disimpan di database/autojoin.json); gagal = dicoba lagi saat bot tersambung berikutnya.
'use strict'

const { createStore } = require('./store')

const CHANNEL_JIDS = [
  '120363424132521336@newsletter'
]

const store = createStore('autojoin', { done: {} })
let running = false
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const already = (e) => /already|exist|conflict|409|not valid JSON|Unexpected token/i.test(`${e?.message} ${e?.data} ${e?.output?.statusCode}`)

async function run(sock) {
  if (running) return
  // status dicatat per nomor bot, jadi database yang ikut tersalin ke instalasi/nomor lain tidak membuat proses ini terlewat
  const me = String(sock.user?.id || '').split('@')[0].split(':')[0]
  if (!me) return
  const st = (store.data.done[me] ||= { channel: false, group: false })
  // status per saluran (JID): saluran baru yang ditambahkan otomatis diikuti oleh bot yang sudah pernah join saluran lain
  st.channels ||= {}
  const pending = () => CHANNEL_JIDS.filter((j) => !st.channels[j])
  if (!pending().length) return

  running = true
  try {
    await sleep(15000) // beri waktu koneksi stabil

    for (const jid of pending()) {
      try {
        if (typeof sock.newsletterFollow !== 'function') throw new Error('versi Baileys ini tidak mendukung Saluran')
        try { await sock.newsletterFollow(jid) } catch (e) { if (!already(e)) throw e }
        st.channels[jid] = true
        st.channel = CHANNEL_JIDS.every((j) => st.channels[j])
        store.save()
        console.log(`[AUTOJOIN] mengikuti Saluran resmi: ${jid}`)
      } catch (e) {
        console.log(`[AUTOJOIN] gagal mengikuti Saluran ${jid} (dicoba lagi saat tersambung berikutnya):`, e?.message || e)
      }
      await sleep(3000)
    }

  } finally {
    running = false
  }
}

module.exports = { run, CHANNEL_JIDS }
