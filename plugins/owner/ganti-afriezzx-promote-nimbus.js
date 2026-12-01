// owner/ganti-afriezzx-promote — satu file: metadata + kode fitur (gabungan dari engine3/plugins/owner/ganti-afriezzx-promote.js)
const __vx = require("../../lib/adapter/e3.js")
const __meta = {
  "name": "ganti-afriezzx-promote.jpg",
  "command": [
    "ganti-afriezzx-promote.jpg",
    "gantiafriezzxpromote",
    "setafriezzxpromote",
    "gantiafriezzxpromote",
    "setafriezzxpromote"
  ],
  "category": "owner",
  "desc": "Ganti gambar afriezzx-promote.jpg",
  "usage": ".ganti-afriezzx-promote.jpg (reply/kirim gambar)",
  "owner": true,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 5,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/owner").split('\\').join('/')
module.exports = __vx.plugin("owner/ganti-afriezzx-promote", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/ganti-afriezzx-promote.js'
  const __vxDef = (m) => (m && m.__esModule ? m.default : m);
  const __vxExports = {};
  const fs = __vxDef(require("fs"));
  const path = __vxDef(require("path"));
  const te = __vxDef(require("../../lib/ext/src/lib/afriezzx-error.js"));
  const { updateAssetUrl } = require("../../lib/ext/src/lib/afriezzx-uploader.js");
  const pluginConfig = {
      name: 'ganti-afriezzx-promote.jpg',
      alias: ['gantiafriezzxpromote', 'setafriezzxpromote'],
      category: 'owner',
      description: 'Ganti gambar afriezzx-promote.jpg',
      usage: '.ganti-afriezzx-promote.jpg (reply/kirim gambar)',
      example: '.ganti-afriezzx-promote.jpg',
      isOwner: true,
      isPremium: false,
      isGroup: false,
      isPrivate: false,
      cooldown: 5,
      energi: 0,
      isEnabled: true
  }
  
  async function handler(m, { sock }) {
      const isImage = m.isImage || (m.quoted && m.quoted.type === 'imageMessage')
      if (!isImage) return m.reply(`🖼️ *ɢᴀɴᴛɪ AFRIEZZX-PROMOTE.JPG*\n\n> Kirim/reply gambar untuk mengganti\n> File: assets/images/afriezzx-promote.jpg`)
      try {
          let buffer = m.quoted && m.quoted.isMedia ? await m.quoted.download() : await m.download()
          if (!buffer) return m.reply('❌ Gagal mendownload gambar')
          await m.reply(`⏳ Sedang mengupload gambar...`)
          try {
              const newUrl = await updateAssetUrl('afriezzx-promote', buffer, 'afriezzx-promote.jpg')
              m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar afriezzx-promote.jpg telah diganti ke URL baru:\n> ${newUrl}\n> Config telah diupdate secara realtime!`)
          } catch (e) {
              m.reply(`❌ Gagal mengupload gambar: ${e.message}`)
          }
      } catch (error) {
          await m.reply(te(m.prefix, m.command, m.pushName))
      }
  }
  
  
  Object.defineProperty(__vxExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__vxExports, "handler", { enumerable: true, get: () => handler });
  return __vxExports
})
