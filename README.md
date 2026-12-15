# Enjhine E-Course

Platform kursus Enjhine berbasis React, Vite, dan Tailwind CSS.

## Menjalankan lokal

```sh
npm ci
npm run dev
```

Jalankan `npm run build` untuk membuat versi statis di `dist/`.

## Kurikulum kursus

Kurikulum 30 kategori (10 modul per kategori) dibuat dari `scripts/generate_curricula.py` dan disimpan pada `src/lib/generated-curricula.json`; nama kursus untuk katalog disimpan di `src/lib/generated-programs.json`.

```sh
python scripts/generate_curricula.py
python scripts/generate_curricula.py --check
```

Setiap modul memiliki tujuan belajar, pokok bahasan, prasyarat, latihan praktik, kriteria penilaian, luaran, dan durasi. Daftar kurikulum tampil di halaman Modul Kursus dan programnya tersedia pada formulir pendaftaran.

## Demo GitHub Pages

Push ke branch `main` akan menjalankan workflow GitHub Pages. Setelah selesai, situs tersedia di:

<https://course.enjhine.xyz/>

Build GitHub Pages adalah demo statis: akun, materi, dan pembayaran hanya disimpan di `localStorage` browser, bukan pada database/server. Jangan gunakan data pribadi atau pembayaran sungguhan.

Konfigurasi `wrangler.toml` menyediakan binding Cloudflare Pages untuk D1 (`DB`) dan KV (`KV`). GitHub Pages tidak menjalankan Pages Functions; untuk backend lintas perangkat, deploy project ini ke Cloudflare Pages dan pastikan binding tersebut aktif pada environment project.
