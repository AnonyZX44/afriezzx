// owner/ganti-afriezzx-large — satu file: metadata + kode fitur (gabungan dari engine3/plugins/owner/ganti-afriezzx-large.js)
const __vx = require("../../lib/adapter/e3.js")
const __meta = {
  "name": "afriezzx-large",
  "command": [
    "afriezzx-large",
    "setafriezzxlarge",
    "gantiafriezzxlarge",
    "setafriezzxlarge",
    "gantiafriezzxlarge"
  ],
  "category": "owner",
  "desc": "Preset: Ganti gambar × - Afriezzx </>.jpg, serta afriezzx-v7 hingga afriezzx-v11.jpg sekaligus",
  "usage": ".afriezzx-large (reply/kirim gambar)",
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
module.exports = __vx.plugin("owner/ganti-afriezzx-large", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/ganti-afriezzx-large.js'
  const __vxDef = (m) => (m && m.__esModule ? m.default : m);
  const __vxExports = {};
  const fs = __vxDef(require("fs"));
  const path = __vxDef(require("path"));
  const te = __vxDef(require("../../lib/ext/src/lib/afriezzx-error.js"));
  const pluginConfig = {
      name: 'afriezzx-large',
      alias: ['setafriezzxlarge', 'gantiafriezzxlarge'],
      category: 'owner',
      description: 'Preset: Ganti gambar × - Afriezzx </>.jpg, serta afriezzx-v7 hingga afriezzx-v11.jpg sekaligus',
      usage: '.afriezzx-large (reply/kirim gambar)',
      example: '.afriezzx-large',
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
          return m.reply(`🖼️ *× - Afriezzx </> ʟᴀʀɢᴇ ᴘʀᴇsᴇᴛ*\n\n> Kirim/reply gambar untuk mengganti kumpulan foto besar (× - Afriezzx </>.jpg, afriezzx-v8.jpg, afriezzx-v10.jpg) sekaligus.\n> Pastikan rasio gambar sesuai dengan yang diinginkan.`)
      }
      
      await m.react('🕕')
      
      try {
          let buffer
          if (m.quoted && m.quoted.isMedia) {
              buffer = await m.quoted.download()
          } else if (m.isMedia) {
              buffer = await m.download()
          }
          
          if (!buffer) {
              await m.react('❌')
              return m.reply(`❌ Gagal mendownload gambar`)
          }
          
          const targetImages = [
              '× - Afriezzx </>.jpg',
              'afriezzx-v8.jpg',
              'afriezzx-v10.jpg'
          ]
          
          const assetsDir = path.join(process.cwd(), 'assets', 'images')
          if (!fs.existsSync(assetsDir)) {
              fs.mkdirSync(assetsDir, { recursive: true })
          }
          
          for (const imgName of targetImages) {
              const targetPath = path.join(assetsDir, imgName)
              fs.writeFileSync(targetPath, buffer)
          }
          
          await m.react('✅')
          m.reply(`✅ *ʙᴇʀʜᴀsɪʟ*\n\n> Gambar bundle *afriezzx-large* berhasil diganti secara massal.\n> Mencakup: ${targetImages.join(', ')}\n> Restart bot jika gambar tidak langsung berubah.`)
          
      } catch (error) {
          await m.react('☢')
          await m.reply(te(m.prefix, m.command, m.pushName))
      }
  }
  
  
  Object.defineProperty(__vxExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__vxExports, "handler", { enumerable: true, get: () => handler });
  return __vxExports
})
