// owner/ganti-afriezzx-winner — satu file: metadata + kode fitur (gabungan dari engine3/plugins/owner/ganti-afriezzx-winner.js)
const __vx = require("../../lib/adapter/e3.js")
const __meta = {
  "name": "ganti-afriezzx-winner.jpg",
  "command": [
    "ganti-afriezzx-winner.jpg",
    "gantiafriezzxwinner",
    "setafriezzxwinner",
    "gantiafriezzxwinner",
    "setafriezzxwinner"
  ],
  "category": "owner",
  "desc": "Ganti gambar afriezzx-winner.jpg (thumbnail game winner)",
  "usage": ".ganti-afriezzx-winner.jpg (reply/kirim gambar)",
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
module.exports = __vx.plugin("owner/ganti-afriezzx-winner", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/ganti-afriezzx-winner.js'
  const __vxDef = (m) => (m && m.__esModule ? m.default : m);
  const __vxExports = {};
  const fs = __vxDef(require("fs"));
  const path = __vxDef(require("path"));
  const te = __vxDef(require("../../lib/ext/src/lib/afriezzx-error.js"));
  const { updateAssetUrl } = require("../../lib/ext/src/lib/afriezzx-uploader.js");
  const pluginConfig = {
      name: 'ganti-afriezzx-winner.jpg',
      alias: ['gantiafriezzxwinner', 'setafriezzxwinner'],
      category: 'owner',
      description: 'Ganti gambar afriezzx-winner.jpg (thumbnail game winner)',
      usage: '.ganti-afriezzx-winner.jpg (reply/kirim gambar)',
      example: '.ganti-afriezzx-winner.jpg',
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
      
      if (!isImage) {
          return m.reply(`🏆 *ɢᴀɴᴛɪ Afriezzx-ᴡɪɴɴᴇʀ.ᴊᴘɢ*\n\n> Kirim/reply gambar untuk mengganti\n> File: assets/images/afriezzx-winner.jpg`)
      }
      
      try {
          let buffer
          if (m.quoted && m.quoted.isMedia) {
              buffer = await m.quoted.download()
          } else if (m.isMedia) {
              buffer = await m.download()
          }
          
          if (!buffer) {
              return m.reply(`❌ Gagal mendownload gambar`)
          }
          
          await m.reply(`⏳ Sedang mengupload gambar...`)
          try {
              const newUrl = await updateAssetUrl('afriezzx-winner', buffer, 'afriezzx-winner.jpg')
              m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar afriezzx-winner.jpg telah diganti ke URL baru:\n> ${newUrl}\n> Config telah diupdate secara realtime!`)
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
