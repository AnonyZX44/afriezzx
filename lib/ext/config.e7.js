'use strict'
Object.defineProperty(exports, "__esModule", { value: true });
const __vxDef = (m) => (m && m.__esModule ? m.default : m);
const __vxExports = {};
// Jembatan config: plugin hasil port × - Afriezzx </> memakai bentuk config yang sama dengan × - Afriezzx </>,
// jadi cukup pakai ulang × - Afriezzx </>/config.js (identitas bot, APIkey proxy, isOwner/isPremium, dll).
const __vxm0 = require("./config.e3.js"); const config = __vxDef(__vxm0); const { isOwner, isPremium, isPartner, isBanned, isSelf, getOwnerName, getConfig } = __vxm0;
const __vxDefault = config

// nama lama yang dipakai beberapa fitur × - Afriezzx </> (sebelumnya tidak diekspor -> fitur gagal dimuat)
const AFRIEZZX_CORE_CONFIG = config
const AFRIEZZX_DEVELOPER = (config && config.bot && (config.bot.developer || config.bot.author)) || '× - Afriezzx </>'

Object.defineProperty(__vxExports, "default", { enumerable: true, get: () => __vxDefault });
Object.defineProperty(__vxExports, "config", { enumerable: true, get: () => config });
Object.defineProperty(__vxExports, "isOwner", { enumerable: true, get: () => isOwner });
Object.defineProperty(__vxExports, "isPremium", { enumerable: true, get: () => isPremium });
Object.defineProperty(__vxExports, "isPartner", { enumerable: true, get: () => isPartner });
Object.defineProperty(__vxExports, "isBanned", { enumerable: true, get: () => isBanned });
Object.defineProperty(__vxExports, "isSelf", { enumerable: true, get: () => isSelf });
Object.defineProperty(__vxExports, "getOwnerName", { enumerable: true, get: () => getOwnerName });
Object.defineProperty(__vxExports, "getConfig", { enumerable: true, get: () => getConfig });
Object.defineProperty(__vxExports, "AFRIEZZX_CORE_CONFIG", { enumerable: true, get: () => AFRIEZZX_CORE_CONFIG });
Object.defineProperty(__vxExports, "AFRIEZZX_DEVELOPER", { enumerable: true, get: () => AFRIEZZX_DEVELOPER });
Object.defineProperties(exports, Object.getOwnPropertyDescriptors(__vxExports));
