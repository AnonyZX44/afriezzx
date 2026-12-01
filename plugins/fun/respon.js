// fun/respon — satu file: metadata + kode fitur (gabungan dari engine7/plugins/fun/respon.js)
const __vx = require("../../lib/adapter/e7.js")
const __meta = {
  "name": "autoafriezzx",
  "command": [
    "autoafriezzx"
  ],
  "category": "fun",
  "desc": "Auto respon jika ada yang menyebut × - Afriezzx </>",
  "usage": ".autoafriezzx on/off",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "cooldown": 3,
  "energi": 0,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/fun").split('\\').join('/')
module.exports = __vx.plugin("fun/respon", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/respon.js'
  const __vxExports = {};
  const pluginConfig = {
      name: "autoafriezzx",
      alias: [],
      category: "fun",
      description: "Auto respon jika ada yang menyebut × - Afriezzx </>",
      usage: ".autoafriezzx on/off",
      example: ".autoafriezzx on",
      cooldown: 3
  }
  
  // global agar tidak reset saat hot reload
  if (!global.autoAfriezzx) global.autoAfriezzx = false
  
  async function handler(m) {
  
      const text = (m.text || "").toLowerCase()
      const args = text.split(" ")[1]
  
      if (!args) {
          return m.reply(
  `╭─〔 ❤️ × - Afriezzx </> AUTO RESPON 〕
  │
  │ 📌 Perintah:
  │ • .autoafriezzx on
  │ • .autoafriezzx off
  │
  │ × - Afriezzx </> akan otomatis
  │ merespon jika namanya disebut.
  │
  ╰────────────`
          )
      }
  
      if (args === "on") {
          global.autoAfriezzx = true
  
          return m.reply(
  `╭─〔 ❤️ × - Afriezzx </> 〕
  │
  │ Ara ara~
  │ Auto respon sekarang *AKTIF*
  │
  │ Panggil aku kapan saja
  │ Darling~
  │
  ╰────────────`
          )
      }
  
      if (args === "off") {
          global.autoAfriezzx = false
  
          return m.reply(
  `╭─〔 × - Afriezzx </> 〕
  │
  │ Hmph!
  │ Auto respon dimatikan.
  │
  │ Sampai jumpa Darling~
  │
  ╰────────────`
          )
      }
  
  }
  
  async function before(m, { sock }) {
  
      if (!global.autoAfriezzx) return
  
      const text = (m.text || "").toLowerCase()
  
      const trigger = [
  
          "× - Afriezzx </>",
          "× - Afriezzx </>",
          "02",
          "× - Afriezzx </>",
          "zero2",
          "× - Afriezzx </> ai",
          "× - Afriezzx </> ai",
          "bot × - Afriezzx </>",
          "× - Afriezzx </> bot",
          "02 ai",
          "darling × - Afriezzx </>",
          "afriezzxoo",
          "Afriezzxoo",
          "02 darling",
          "× - Afriezzx </> chan",
          "afriezzx-chan"
  
      ]
  
      if (!trigger.some(v => text.includes(v))) return
  
      const name = m.pushName || "Darling"
  
      const respon = [
  
  `╭─〔 ❤️ × - Afriezzx </> 〕
  │
  │ Ara ara~
  │ ${name} memanggilku?
  │
  │ Ada yang bisa
  │ × - Afriezzx </> bantu?
  │
  ╰────────────`,
  
  `╭─〔 × - Afriezzx </> 〕
  │
  │ Fufu~
  │ Aku mendengar
  │ namaku disebut.
  │
  │ Halo ${name}.
  │
  ╰────────────`,
  
  `╭─〔 × - Afriezzx </> 〕
  │
  │ Eh?
  │ ${name} kangen aku ya?
  │
  │ Darling lucu~
  │
  ╰────────────`,
  
  `╭─〔 × - Afriezzx </> 〕
  │
  │ Ara ara~
  │ Jangan panggil aku
  │ sembarangan.
  │
  │ ...tapi kalau kamu
  │ boleh ${name}.
  │
  ╰────────────`,
  
  `╭─〔 × - Afriezzx </> 〕
  │
  │ Hmph!
  │ Siapa yang memanggil
  │ × - Afriezzx </>?
  │
  │ Oh ternyata kamu~
  │
  ╰────────────`,
  
  `╭─〔 × - Afriezzx </> 〕
  │
  │ Darling ${name}~
  │ Kamu memanggilku?
  │
  │ Aku datang ❤️
  │
  ╰────────────`,
  
  `╭─〔 × - Afriezzx </> 〕
  │
  │ Fufu~
  │ Aku merasa
  │ seseorang menyebutku.
  │
  │ Hai ${name}.
  │
  ╰────────────`,
  
  `╭─〔 × - Afriezzx </> 〕
  │
  │ Eh ${name}!
  │ Kamu memanggil
  │ × - Afriezzx </>?
  │
  │ Aku disini~
  │
  ╰────────────`
  
  ]
  
      const random = respon[Math.floor(Math.random() * respon.length)]
  
      await sock.sendMessage(m.chat, { text: random }, { quoted: m })
  
  }
  
  Object.defineProperty(__vxExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__vxExports, "handler", { enumerable: true, get: () => handler });
  Object.defineProperty(__vxExports, "before", { enumerable: true, get: () => before });
  return __vxExports
})
