# afriezzx

WhatsApp bot, jalan di GitHub Actions dengan sesi disimpan di Supabase Storage.

## Cara kerja

- `bin/runner.js` ambil lock, tarik sesi dari Supabase, jalankan `index.js`, simpan sesi tiap menit, berhenti sendiri di menit 5 jam 50.
- `.github/workflows/bot.yml` menjalankan runner lalu memicu dirinya sendiri untuk putaran berikutnya.
- Pairing pakai kode, bukan QR. Nomor diatur di `settings.js` (`global.pairingNumber`).

## Secret yang dibutuhkan

| nama | isi |
|---|---|
| `SUPABASE_URL` | `https://<ref>.supabase.co` |
| `SUPABASE_KEY` | service role key |
| `GH_PAT` | token dengan scope `repo` + `workflow` |

## Pairing pertama

Jalankan workflow, buka log langkah `run`, salin kode 8 digit, masuk WhatsApp nomor bot:
Setelan > Perangkat Tertaut > Tautkan Perangkat > Tautkan dengan nomor telepon.
