# Facebook PWA Redirector (React + Vite)

Proyek PWA sederhana menggunakan React dan Vite yang dirancang agar bisa di-install ke Home Screen Android (termasuk Android lama dengan dukungan `@vitejs/plugin-legacy`) dan langsung membuka versi web Facebook ringan.

## Cara Menjalankan & Build

1. Install dependensi:
   ```bash
   npm install
   ```
2. Jalankan di lokal:
   ```bash
   npm run dev
   ```
3. Build untuk produksi (upload ke Vercel / Netlify / GitHub Pages):
   ```bash
   npm run build
   ```
   Hasil build akan ada di folder `dist/`.

## Kustomisasi
- **Ganti ke versi super ringan**: Buka `src/App.jsx`, lalu ubah `TARGET_URL` menjadi `'https://mbasic.facebook.com'`.
- **Ganti ikon**: Ganti file `public/fb-icon-192.png` (192x192 px) dan `public/fb-icon-512.png` (512x512 px) dengan ikon yang kamu inginkan.
- **Catatan HTTPS**: PWA **wajib** di-hosting menggunakan **HTTPS** (misalnya Vercel, Netlify, atau Cloudflare Pages) agar tombol **Install App / Tambahkan ke Layar Utama** muncul di Chrome Android.
