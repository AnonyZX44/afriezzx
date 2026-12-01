// lib/banner.js — banner console × - Afriezzx </> (tampilannya ada di lib/console.js). Matikan: NO_BANNER=1 | tanpa warna: NO_COLOR=1
function print(version = '') {
  try { require('./console.js').banner(version) } catch (e) { console.log('× - Afriezzx </>', version ? 'v' + version : '') }
}
module.exports = { print }
