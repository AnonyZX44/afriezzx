// owner/ganti-afriezzx-levelup — satu file: metadata + kode fitur (gabungan dari engine3/plugins/owner/ganti-afriezzx-levelup.js)
const __vx = require("../../lib/adapter/e3.js")
const __meta = {
  "name": "ganti-afriezzx-levelup.jpg",
  "command": [
    "ganti-afriezzx-levelup.jpg",
    "gantiafriezzxlevelup",
    "setafriezzxlevelup",
    "gantiafriezzxlevelup",
    "setafriezzxlevelup"
  ],
  "category": "owner",
  "desc": "Ganti gambar afriezzx-levelup.jpg",
  "usage": ".ganti-afriezzx-levelup.jpg (reply/kirim gambar)",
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
module.exports = __vx.plugin("owner/ganti-afriezzx-levelup", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/ganti-afriezzx-levelup.js'
  const __vxDef = (m) => (m && m.__esModule ? m.default : m);
  const __vxExports = {};
  const fs = __vxDef(require("fs"));
  const path = __vxDef(require("path"));
  const te = __vxDef(require("../../lib/ext/src/lib/afriezzx-error.js"));
  const { updateAssetUrl } = require("../../lib/ext/src/lib/afriezzx-uploader.js");
  const pluginConfig = {
      name: 'ganti-afriezzx-levelup.jpg',
      alias: ['gantiafriezzxlevelup', 'setafriezzxlevelup'],
      category: 'owner',
      description: 'Ganti gambar afriezzx-levelup.jpg',
      usage: '.ganti-afriezzx-levelup.jpg (reply/kirim gambar)',
      example: '.ganti-afriezzx-levelup.jpg',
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
      if (!isImage) return m.reply(`🖼️ *ɢᴀɴᴛɪ AFRIEZZX-LEVELUP.JPG*\n\n> Kirim/reply gambar untuk mengganti\n> File: assets/images/afriezzx-levelup.jpg`)
      try {
          let buffer = m.quoted && m.quoted.isMedia ? await m.quoted.download() : await m.download()
          if (!buffer) return m.reply('❌ Gagal mendownload gambar')
          await m.reply(`⏳ Sedang mengupload gambar...`)
          try {
              const newUrl = await updateAssetUrl('afriezzx-levelup', buffer, 'afriezzx-levelup.jpg')
              m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar afriezzx-levelup.jpg telah diganti ke URL baru:\n> ${newUrl}\n> Config telah diupdate secara realtime!`)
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
