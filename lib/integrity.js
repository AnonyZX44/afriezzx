// =====================================================================
//  lib/integrity.js — penjaga auto join: memastikan lib/autojoin.js tidak diubah
//
//  Memakai SHA-256 (line ending dinormalkan, jadi aman dari CRLF Windows/git).
//  Kalau tidak cocok -> bot berhenti dengan pesan jelas.
//
//  Catatan jujur: ini pagar, bukan brankas. JavaScript yang dibagikan terbuka tetap bisa diedit orang yang
//  mau repot menghapus pengecekan ini. Untuk perlindungan lebih kuat, obfuscate file (mis. javascript-obfuscator).
//
//  Developer: × - Afriezzx </>
// =====================================================================
'use strict'

const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

const TARGET = path.join(__dirname, 'autojoin.js')
const EXPECTED = '9f06590058659cc538b6169ac81e4fae36161a86335fd24a4b0d2ed77335a78c'

const hashOf = () => crypto.createHash('sha256').update(fs.readFileSync(TARGET, 'utf8').replace(/\r\n?/g, '\n')).digest('hex')

function check() {
  let ok = false
  try {
    ok = hashOf() === EXPECTED
  } catch {}
  if (!ok) {
    console.log('\n[LOCK] lib/autojoin.js telah diubah / hilang. Auto join Saluran & Grup resmi dikunci dan tidak boleh diubah.')
    console.log('[LOCK] Pulihkan file aslinya lalu jalankan ulang bot.\n')
    process.exit(1)
  }
  return true
}

if (require.main === module) {
  if (process.argv.includes('--update')) {
    const self = fs.readFileSync(__filename, 'utf8').replace(/const EXPECTED = '[0-9a-f_A-Z]+'/, `const EXPECTED = '${hashOf()}'`)
    fs.writeFileSync(__filename, self)
    console.log('hash autojoin diperbarui:', hashOf())
  } else console.log(hashOf() === EXPECTED ? 'autojoin utuh' : 'autojoin BERUBAH')
}

module.exports = { check, hashOf }
