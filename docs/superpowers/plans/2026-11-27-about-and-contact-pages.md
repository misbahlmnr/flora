# About & Contact Pages Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Merancang ulang halaman Tentang Kami dan Kontak menjadi kaya konten, estetik, berlatar belakang putih bersih, dan fungsional dengan tautan WhatsApp terintegrasi.

**Architecture:** Memanfaatkan `MainLayout.astro` dengan `bodyClass="bg-white"`, menggunakan komponen Image Astro untuk optimasi gambar banner, Icon Lucide untuk visual indikator, dan WhatsApp helper untuk template pesan otomatis.

**Tech Stack:** Astro 5, Tailwind CSS v4, TypeScript, Astro Icon (Lucide).

**Spec:** [docs/decisions/2026-11-27-about-and-contact-pages.md](file:///d:/Application/flora-app/docs/decisions/2026-11-27-about-and-contact-pages.md)

## Global Constraints
- Kedua halaman harus berlatar belakang putih bersih (`bg-white`).
- Menggunakan nomor WhatsApp resmi `6285862843947`.
- Responsif di mobile, tablet, dan desktop.
- `npm run check` dan `npm run build` harus lulus tanpa error.

## Review Focus
1. Halaman `/tentang` menampilkan cerita filosofi, showcase gambar, nilai utama, dan tautan katalog.
2. Halaman `/kontak` menampilkan kartu WhatsApp aktif, informasi jam kerja & pengiriman, dan tombol topik cepat.
3. Semua link eksternal WhatsApp memiliki `target="_blank"` dan `rel="noopener noreferrer"`.
4. Build statis dan pemeriksaan tipe lulus 100%.

---

### Task 1: Redesign About Page (`src/pages/tentang.astro`)
- [ ] Update `src/pages/tentang.astro` dengan `bodyClass="bg-white"`.
- [ ] Buat hero filosofi botani, showcase foto tanaman, dan 3 kartu nilai utama Flora.
- [ ] Tambahkan CTA penjelajahan katalog.

---

### Task 2: Redesign Contact Page (`src/pages/kontak.astro`)
- [ ] Update `src/pages/kontak.astro` dengan `bodyClass="bg-white"`.
- [ ] Buat kartu WhatsApp utama, jam operasional, dan info pengiriman.
- [ ] Tambahkan kartu topik cepat WhatsApp (Pemula, Kado, Stok) dan mini FAQ.

---

### Task 3: Verification & Build Check
- [ ] Format file dengan Prettier.
- [ ] Jalankan `npm run check` dan `npm run build`.
