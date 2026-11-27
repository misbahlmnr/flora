# Product Detail Page Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merancang ulang halaman detail produk Flora menjadi modern, estetik, berlatar belakang putih bersih, dengan showcase foto yang besar, kartu panduan rawat berikon, CTA WhatsApp yang menonjol, dan rekomendasi produk terkait.

**Architecture:** Memperbarui `MainLayout.astro` untuk mendukung kelas background dinamis, lalu merombak total `src/pages/katalog/[slug].astro` dengan komponen breadcrumbs, visual hero 2-kolom, care spec cards, CTA WhatsApp trust box, dan section rekomendasi tanaman lainnya.

**Tech Stack:** Astro 5, Tailwind CSS v4, TypeScript, Astro Icon (Lucide).

**Spec:** [docs/decisions/2026-11-27-product-detail-redesign.md](file:///d:/Application/flora-app/docs/decisions/2026-11-27-product-detail-redesign.md)

## Global Constraints
- Latar belakang halaman detail produk harus berwarna putih bersih (`bg-white`).
- Tidak merusak halaman lain yang menggunakan `MainLayout.astro` (halaman lain tetap menggunakan `bg-mint-bg` secara default).
- Mendukung aksesibilitas (alt text pada semua gambar, kontras teks yang jelas).
- Build static Astro dan type check harus lulus (`npm run check`, `npm run build`).

## Review Focus
1. Halaman detail produk memiliki latar belakang putih yang rapi.
2. Foto produk berukuran besar, proporsional, dan tidak pecah.
3. Kartu indikator perawatan (Cahaya, Siram, Perawatan) menampilkan ikon Lucide dan informasi yang akurat.
4. Tombol WhatsApp menghasilkan tautan chat dengan pesan yang spesifik untuk produk tersebut.
5. Rekomendasi tanaman lain di bagian bawah menampilkan produk lain selain produk yang sedang dibuka.
6. `npm run check` dan `npm run build` berhasil tanpa error.

---

### Task 1: Add Custom `bodyClass` Support to MainLayout

**Files:**
- Modify: `src/layouts/MainLayout.astro`

**Steps:**
- [ ] Tambahkan prop opsional `bodyClass?: string` pada `Props` di `src/layouts/MainLayout.astro` (default: `"bg-mint-bg"`).
- [ ] Gunakan `bodyClass` di atribut `class` tag `<body>`.
- [ ] Verifikasi halaman lain tetap normal dan `npm run check` lulus.

---

### Task 2: Redesign Product Detail Page (`src/pages/katalog/[slug].astro`)

**Files:**
- Modify: `src/pages/katalog/[slug].astro`

**Steps:**
- [ ] Update props layout menjadi `<MainLayout ... bodyClass="bg-white">`.
- [ ] Ambil produk lain untuk rekomendasi (`relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4)`).
- [ ] Buat navigasi Breadcrumb modern (`Beranda / Katalog / [Kategori] / [Judul]`).
- [ ] Rancang Hero 2 Kolom:
  - Kolom kiri: Card foto produk besar beresolusi tinggi dengan bingkai halus dan badge kategori/perawatan.
  - Kolom kanan: Header judul serif, deskripsi singkat, 3 kartu spesifikasi perawatan berikon (`lucide:sun`, `lucide:droplets`, `lucide:sparkles`), dan konten detail artikel.
- [ ] Tambahkan CTA Box WhatsApp dengan ikon WhatsApp dan info layanan (garansi tiba segar, pot siap pajang).
- [ ] Tambahkan section "Tanaman Pilihan Lainnya" di bagian bawah dengan grid kartu produk.
- [ ] Format kode dengan Prettier dan lakukan verifikasi sintaks.

---

### Task 3: Verification & Build Check

**Files:**
- Test across whole project

**Steps:**
- [ ] Jalankan `npm run check` untuk memastikan tidak ada kesalahan TypeScript.
- [ ] Jalankan `npm run build` untuk memastikan seluruh rute statis ter-generate sempurna.
