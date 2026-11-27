# Floating CTA WhatsApp & Scroll-to-Top Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Menambahkan tombol mengambang (floating action buttons) WhatsApp CTA dan Scroll to Top yang aktif di seluruh halaman website Flora.

**Architecture:** Mengkonfigurasi nomor WhatsApp di konfigurasi situs, membuat komponen baru `FloatingActions.astro` yang mengelola tombol WA dan tombol Scroll-to-top (dengan state visibility scroll & smooth scrolling), serta menyematkannya ke dalam `MainLayout.astro` sehingga tersedia secara global.

**Tech Stack:** Astro 5, Tailwind CSS v4, TypeScript, Astro Icon (Lucide).

**Spec:** [docs/decisions/2026-11-27-floating-cta-scroll-to-top.md](file:///d:/Application/flora-app/docs/decisions/2026-11-27-floating-cta-scroll-to-top.md)

## Global Constraints

- Menggunakan standar nomor internasional format angka (6285862843947) tanpa spasi atau tanda hubung.
- Desain konsisten dengan tema Flora (warna mint-accent, dark-text, rounded shape, focus ring).
- Mendukung aksesibilitas (aria-label, keyboard accessibility, prefers-reduced-motion).
- Tidak merusak build Astro (`npm run check` dan `npm run build` harus lulus).

## Review Focus

1. Tombol Scroll to Top tidak boleh terlihat saat posisi halaman masih di paling atas (`scrollY < 300`).
2. Klik tombol Scroll to Top harus mengembalikan posisi scroll ke titik 0 dengan animasi halus.
3. Tombol WhatsApp harus membuka tautan WhatsApp dengan parameter nomor dan pesan pembuka yang benar di tab baru.
4. Tampilan responsif pada perangkat mobile tanpa menutupi konten utama secara mengganggu.
5. `npm run build` dan `npm run check` sukses tanpa error TypeScript maupun Astro.

---

### Task 1: Update WhatsApp Business Number in Site Config

**Files:**

- Modify: `src/lib/site.ts:6-12`

**Steps:**

- [ ] Edit `src/lib/site.ts` untuk mengisi `whatsappNumber: "6285862843947"`.
- [ ] Jalankan verifikasi tipe `npm run check` untuk memastikan tidak ada kesalahan tipe.

---

### Task 2: Create FloatingActions Component

**Files:**

- Create: `src/components/ui/FloatingActions.astro`

**Steps:**

- [ ] Buat file `src/components/ui/FloatingActions.astro`.
- [ ] Implementasikan tombol WhatsApp:
  - Gunakan `whatsappHref(site.whatsappMessage)` dari `src/utils/whatsapp.ts`.
  - Gunakan ikon WhatsApp (atau `lucide:message-circle`), styling tombol bulat atau pil hijau dengan bayangan elegan.
  - Tautan dilengkapi `target="_blank"`, `rel="noopener noreferrer"`, dan `aria-label="Hubungi kami di WhatsApp"`.
- [ ] Implementasikan tombol Scroll to Top:
  - Tombol dengan ikon `lucide:arrow-up`.
  - State awal tersembunyi (`opacity-0 translate-y-2 pointer-events-none`).
  - Tambahkan script client-side untuk mendengarkan event `scroll` (dengan throttle / passive listener): saat `window.scrollY > 300`, tombol menjadi tampak (`opacity-100 translate-y-0 pointer-events-auto`).
  - Tambahkan event listener `click` untuk melakukan `window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' })`.
- [ ] Jalankan `npm run check` untuk memverifikasi sintaks dan tipe.

---

### Task 3: Integrate FloatingActions Globally in MainLayout

**Files:**

- Modify: `src/layouts/MainLayout.astro`

**Steps:**

- [ ] Import `FloatingActions` di `src/layouts/MainLayout.astro`.
- [ ] Letakkan `<FloatingActions />` tepat sebelum penutup tag `</body>`.
- [ ] Jalankan `npm run build` dan `npm run check` untuk memastikan build produksi berhasil.
- [ ] Lakukan verifikasi fungsionalitas dan tampilan.
