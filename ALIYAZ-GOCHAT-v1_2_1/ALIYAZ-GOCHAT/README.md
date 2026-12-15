# ALIYAZ GOCHAT — Chat Freely, Connect Easily.

Aplikasi chat bergaya WhatsApp: frontend statis (`index.html`) di Vercel, backend Supabase (auth, database, realtime, storage). Tidak ada mode demo; semua pengguna memakai database yang sama.

## Deploy ke Vercel (vercel.app)
1. **Supabase**: Authentication → Providers → Email → matikan **Confirm email**.
2. **Supabase → SQL Editor**: tempel seluruh `schema.sql`, jalankan. (Kalau proyek sudah berisi tabel `profiles`/`messages` dari versi lama, cadangkan atau pakai proyek Supabase baru dulu.)
3. Unggah folder ini ke GitHub, lalu di vercel.com: **Add New → Project → Import** repo itu. Framework: *Other*. Pengaturan build sudah ada di `vercel.json` (`node build-site.mjs` → folder `dist`), jangan diubah.
   Alternatif tanpa GitHub: `npx vercel --prod` di dalam folder ini.
4. Setelah deploy, buka URL `*.vercel.app` (otomatis HTTPS, wajib untuk mikrofon, kamera, dan panggilan).
5. `CONFIG.SUPABASE_URL` dan `CONFIG.SUPABASE_ANON_KEY` di `index.html` sudah terisi untuk proyek AliyazzChat. Kunci anon memang publik dan dijaga RLS; jangan pernah menaruh kunci `service_role` di sini.
6. Daftarkan segera username `aliyazgochat.id` agar menjadi akun admin (ID `ALYGOAT`, centang biru, pemilik grup Global).

## Pratinjau link (WhatsApp, Facebook, Telegram, X)
Tag Open Graph dan Twitter Card sudah dipasang di `<head>`: logo (`og-image.jpg`, 1200x630), nama ALIYAZ GOCHAT, dan deskripsi "Chat Freely, Connect Easily.". Crawler hanya menerima URL gambar absolut, jadi `build-site.mjs` mengisi alamat situs otomatis dari Vercel saat build. Kalau pakai domain sendiri, isi environment variable `SITE_URL` (mis. `https://gochat.contoh.com`) di Vercel → Settings → Environment Variables, lalu Redeploy.
- WhatsApp, Facebook, dan Telegram menyimpan cache pratinjau. Kalau link sudah pernah dibagikan sebelum tag ada, segarkan dulu: Facebook di https://developers.facebook.com/tools/debug/ (Scrape Again), Telegram lewat bot `@WebpageBot`. WhatsApp biasanya ikut segar dalam beberapa jam; link baru langsung benar.
- Ganti logo: timpa `og-image.jpg` (1200x630, di bawah 300 KB) dan ikon PNG, lalu deploy ulang.

## Panggilan suara/video
WebRTC dengan signaling lewat Supabase Realtime dan STUN Google. Di jaringan seluler/kantor yang ketat panggilan bisa gagal tersambung tanpa server TURN: isi `CONFIG.TURN` (coturn atau layanan TURN).

## Versi
Sumber tunggal: `APP.version` di `index.html`. `.github/workflows/bump-version.yml` menaikkan patch tiap push ke `main`.

## Status pengujian
- `schema.sql` dijalankan di PostgreSQL 16 dengan stub Supabase: tabel, trigger, dan fungsi terbentuk. Uji RLS lolos: pesan tidak bisa dipalsukan pengirimnya, non-anggota tidak melihat pesan grup, non-admin tidak bisa kick atau ubah pengaturan grup.
- Sintaks JavaScript lolos. Logika penyimpanan demo diuji lewat Node.
- **Belum diuji di Supabase asli maupun end-to-end di browser**, dan panggilan WebRTC belum diuji sama sekali.

## Fitur tambahan
- **Kunci chat**: tombol 🔒 di header chat atau klik kanan di daftar chat. PIN 4-6 angka dibuat saat pertama dipakai; chat terkunci menyembunyikan pratinjau dan butuh PIN saat dibuka. Ini kunci tampilan: isi pesan di database tidak dienkripsi.
- **Sematkan**: tombol 📌, maksimal 5 chat atau grup.
- **WhatsApp**: nomor opsional di Profil, kode negara otomatis. Nomor hanya tampil ke orang lain jika dicentang "Tampilkan ke semua orang" (ditegakkan RLS di tabel `wa_numbers`).

## Batasan
- Pemulihan akun tidak ada (tanpa email perlu Edge Function).
- Privasi online/terakhir dilihat/foto hanya diterapkan di tampilan; privasi pesan dan status ditegakkan RLS.
- Auto-Bot `@admin_gochat` berjalan di klien (kartu tidak tersimpan). GIF lewat URL. Stiker favorit per-browser. Link WhatsApp memakai `wa.me/?text=` tanpa nomor.


## Fitur v1.1 (di dalam chat)

- Header chat hanya berisi telepon, video call, dan tombol setelan (⋮).
- Menu ⋮: Info, Cari chat, Media/tautan/dok, Pesan sementara (24 jam, 7 hari, 90 hari), Senyapkan notifikasi, Tema obrolan (dibagi ke semua orang di chat itu), Ganti wallpaper (pribadi; semua chat atau satu chat), Sematkan chat, Kunci chat, Tambah ke daftar, Tambah pintasan, Ekspor obrolan, Bersihkan obrolan, Laporkan ke WhatsApp 08984813883, Blokir pengguna.
- Tekan lama pesan: Info (siapa yang sudah melihat, lengkap dengan waktu), Edit chat, Salin teks, Bagikan ke chat atau grup lain, Sematkan, Hapus untuk saya, Hapus untuk semua, Balas, dan reaksi.
- Foto, video, dan dokumen punya layar pratinjau dengan kolom keterangan sebelum dikirim.
- Tahan tombol kirim untuk menjadwalkan pesan. Pengiriman dijalankan oleh aplikasi yang sedang terbuka (tidak ada server yang mengirim saat aplikasi tertutup).
- Tombol mikrofon muncul saat kolom ketik kosong: tahan untuk merekam, geser ke kiri untuk membatalkan, lepas untuk mengirim.
- Migrasi: jalankan ulang `schema.sql` (aman diulang) untuk tabel baru `chat_settings`, `message_reads`, `hidden_msgs`, `scheduled`, kolom `messages.expires_at` / `edited`, dan fungsi `edit_message`, `purge_expired`.

Status pengujian v1.1: aturan RLS dan fungsi tabel baru diuji di PostgreSQL lokal dan di mesin Node. Tampilan dan interaksi di browser (tekan lama, geser untuk batal, rekam suara) belum diuji di perangkat sungguhan.
