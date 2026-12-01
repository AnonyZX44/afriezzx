// ai/afriezzx-ai — satu file: metadata + kode fitur (gabungan dari engine3/plugins/ai/afriezzx-ai.js)
const __vx = require("../../lib/adapter/e3.js")
const __meta = {
  "name": "afriezzx-ai",
  "command": [
    "afriezzx-ai",
    "afriezzxai",
    "× - Afriezzx </>"
  ],
  "category": "ai",
  "desc": "Chat dengan × - Afriezzx </> — Asisten bot cerdas",
  "usage": ".afriezzx-ai <pertanyaan>",
  "owner": false,
  "group": false,
  "private": false,
  "premium": false,
  "admin": false,
  "botAdmin": false,
  "cooldown": 10,
  "energi": 2,
  "needs": {
    "apikeys": [],
    "scrapers": [],
    "assets": []
  }
}
const __vdir = require('path').join(__dirname, "../../lib/ext/plugins/ai").split('\\').join('/')
module.exports = __vx.plugin("ai/afriezzx-ai", __meta, async function () {
  const __dirname = __vdir, __filename = __vdir + '/afriezzx-ai.js'
  const __vxDef = (m) => (m && m.__esModule ? m.default : m);
  const __vxExports = {};
  const { UnlimitedAI } = require("../../lib/ext/src/scraper/unlimitedai.js");
  const te = __vxDef(require("../../lib/ext/src/lib/afriezzx-error.js"));
  
  const pluginConfig = {
    name: "afriezzx-ai",
    alias: ["afriezzxai", "× - Afriezzx </>"],
    category: "ai",
    description: "Chat dengan × - Afriezzx </> — Asisten bot cerdas",
    usage: ".afriezzx-ai <pertanyaan>",
    example: ".afriezzx-ai Apa itu Node.js?",
    isOwner: false,
    isPremium: false,
    isGroup: false,
    isPrivate: false,
    cooldown: 10,
    energi: 2,
    isEnabled: true,
  };
  
  async function handler(m, { sock }) {
    const text = m.args.join(" ");
    if (!text) {
      return m.reply(
        `🤖 *× - Afriezzx </>*\n\n` +
          `> Asisten cerdas siap membantu\n\n` +
          `*PENGGUNAAN:*\n` +
          `> *${m.prefix}afriezzx-ai <pertanyaan>*\n\n` +
          `*CONTOH:*\n` +
          `> *${m.prefix}afriezzx-ai Apa itu Node.js?*`
      );
    }
  
    await m.react("🕕");
  
    try {
      const result = await UnlimitedAI(text, "afriezzx-ai");
  
      if (!result.status) {
        await m.react("☢");
        return m.reply(`❌ *× - Afriezzx </> Error*\n\n> ${result.error || "Gagal mendapatkan respons"}`);
      }
  
      await m.react("✅");
      const reply = result.answer;
      await m.reply(reply.length > 4096 ? reply.slice(0, 4096) + "..." : reply);
    } catch (e) { globalThis.__afriezzxCatch?.(e);
      console.error(e);
      await m.react("☢");
      m.reply(te(m.prefix, m.command, m.pushName));
    }
  }
  
  
  
  Object.defineProperty(__vxExports, "config", { enumerable: true, get: () => pluginConfig });
  Object.defineProperty(__vxExports, "handler", { enumerable: true, get: () => handler });
  return __vxExports
})
