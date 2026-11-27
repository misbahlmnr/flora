# Flora

Company profile statis untuk bisnis tanaman hias. Belum ada desain halaman.

## Perintah

```sh
npm run dev
npm run build
npm run preview
npm run check
npm run lint
npm run format
```

## Rute

| URL               | File                             |
| ----------------- | -------------------------------- |
| `/`               | `src/pages/index.astro`          |
| `/katalog`        | `src/pages/katalog/index.astro`  |
| `/katalog/[slug]` | `src/pages/katalog/[slug].astro` |
| `/tentang`        | `src/pages/tentang.astro`        |
| `/kontak`         | `src/pages/kontak.astro`         |

## Produk

Satu file `.md` atau `.mdx` per produk di `src/content/products/`. Nama file menjadi slug. Gambar ditaruh di `src/content/products/` (sejajar dengan file produk) atau di `src/assets/images/`, lalu path-nya relatif terhadap file produk. Astro mengoptimasi gambar itu lewat `astro:assets` (Sharp).

```md
---
title: Monstera Deliciosa
description: Tanaman hias daun lebar.
image: ../../assets/images/monstera.jpg
imageAlt: Monstera deliciosa dalam pot.
light: Indirect Light
water: 1 Minggu Sekali
care: Mudah
order: 6
---

Deskripsi produk.
```

`order` mengatur urutan. Lima urutan pertama tampil di panggung halaman depan. `category` dan `price` boleh dikosongkan. Harga dalam rupiah, tanpa format.

Nomor WhatsApp diisi di `src/lib/site.ts` (`whatsappNumber`, digit saja, termasuk kode negara). Tautan CTA dibuat lewat `whatsappHref()` di `src/utils/whatsapp.ts`.
