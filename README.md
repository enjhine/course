# Enjhine E-Course

Platform kursus Enjhine berbasis React, Vite, dan Tailwind CSS.

## Menjalankan lokal

```sh
npm ci
npm run dev
```

Jalankan `npm run build` untuk membuat versi statis di `dist/`.

## Demo GitHub Pages

Push ke branch `main` akan menjalankan workflow GitHub Pages. Setelah selesai, situs tersedia di:

<https://pawarta.github.io/course/>

Build GitHub Pages adalah demo statis: akun, materi, dan pembayaran hanya disimpan di `localStorage` browser, bukan pada database/server. Jangan gunakan data pribadi atau pembayaran sungguhan. Backend Cloudflare Pages Functions dan D1 belum dikonfigurasi untuk produksi.
