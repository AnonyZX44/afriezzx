// ai/ai-afriezzx-vortex — satu file: metadata + kode fitur (gabungan dari engine6/plugins/ai/ai-afriezzx-vortex.js)
const __vx = require("../../lib/adapter/e6.js")
const __meta = {
  "name": "× - Afriezzx </>",
  "command": [
    "afriezzx-vortex"
  ],
  "category": "ai",
  "desc": "Perintah × - Afriezzx </>",
  "usage": "× - Afriezzx </> <teks>",
  "owner": false,
  "group": false,
  "admin": false,
  "botAdmin": false,
  "premium": false
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/ai").split('\\').join('/')
module.exports = __vx.plugin("ai/ai-afriezzx-vortex", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/ai-afriezzx-vortex.js'
  const module = { exports: {} }; const exports = module.exports;
  module.exports = async function (__afriezzx_imp, __afriezzx_meta) {
  
  
  let handler = async (m, { conn, text }) => {
    if (!text) return m.reply("Masukkan teks.\nContoh: .afriezzx kamu siapa?")
  
    try {
      const prompt = encodeURIComponent(
        "Kamu adalah Killua Zoldyck dari anime Hunter x Hunter. " +
        "Kamu berbicara dengan gaya santai, sedikit usil, cuek tapi peduli, " +
        "suka cokelat, dan jangan menyebut dirimu sebagai AI."
      )
  
      const query = encodeURIComponent(text)
      const url = `https://api.deline.web.id/ai/openai?text=${query}&prompt=${prompt}`
  
      const res = await fetch(url)
      const data = await res.json()
  
      if (!data.status || !data.result) {
        return m.reply("AI × - Afriezzx </> tidak merespon.")
      }
  
      await conn.sendMessage(m.chat, {
        text: data.result,
        contextInfo: {
          externalAdReply: {
            title: "Killua Zoldyck AI",
            thumbnail: global.thumb,
            mediaType: 1,
            renderLargerThumbnail: true
          }
        }
      }, { quoted: m })
  
    } catch (err) {
      console.error(err)
      m.reply("Terjadi error saat menghubungi AI × - Afriezzx </>.")
    }
  }
  
  handler.help = ['× - Afriezzx </> <teks>']
  handler.tags = ['ai']
  handler.command = /^afriezzx$/i
  handler.limit = true
  
  const __afriezzx_default = handler;
  
  ;return { default: __afriezzx_default };
  }
  
  return module.exports
})
