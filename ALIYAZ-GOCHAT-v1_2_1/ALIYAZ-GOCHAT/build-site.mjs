// Build untuk Vercel: menyalin file situs ke dist/ dan mengganti __SITE_URL__
// dengan alamat absolut situs, supaya og:image dan og:url valid untuk crawler
// WhatsApp/Facebook/Telegram (mereka menolak URL gambar relatif).
//
// Urutan sumber alamat:
//   1. SITE_URL (env, isi manual di Vercel bila pakai domain sendiri)
//   2. VERCEL_PROJECT_PRODUCTION_URL (otomatis dari Vercel, mis. aliyaz-gochat.vercel.app)
//   3. VERCEL_URL (alamat deployment)
import { mkdirSync, rmSync, copyFileSync, readFileSync, writeFileSync } from 'node:fs';

const raw = process.env.SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL || process.env.VERCEL_URL || '';
const site = raw ? (/^https?:\/\//.test(raw) ? raw : 'https://' + raw).replace(/\/+$/, '') : '';
if (!site) console.warn('PERINGATAN: alamat situs tidak diketahui. Isi env SITE_URL di Vercel, kalau tidak gambar pratinjau tidak akan muncul di media sosial.');

const files = ['index.html', 'manifest.webmanifest', 'icon.svg', 'logo.png', 'og-image.jpg',
  'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'favicon-32.png'];

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist');
for (const f of files) {
  if (f === 'index.html') {
    writeFileSync('dist/index.html', readFileSync(f, 'utf8').replaceAll('__SITE_URL__', site));
  } else copyFileSync(f, 'dist/' + f);
}
console.log('dist siap. Alamat situs:', site || '(kosong)');
