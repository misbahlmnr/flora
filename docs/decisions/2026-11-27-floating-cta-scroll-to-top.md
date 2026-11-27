# Rancangan Keputusan: Tombol Floating WhatsApp & Scroll to Top

**Tanggal:** 2026-11-27  
**Status:** Disetujui

## Konteks

Pengguna ingin menambahkan tombol Scroll to Top dan tombol CTA WhatsApp di halaman landing. Dalam diskusi, disepakati bahwa kedua tombol akan ditampilkan sebagai aksi mengambang (Floating Action Buttons) di pojok kanan bawah dan aktif di seluruh halaman (global) melalui `MainLayout.astro`. Nomor WhatsApp yang digunakan adalah `6285862843947`.

## Keputusan Desain

1. **Konfigurasi WhatsApp:**
   - Memperbarui `site.whatsappNumber` di `src/lib/site.ts` menjadi `"6285862843947"`.
2. **Komponen `FloatingActions.astro`:**
   - Dibuat di `src/components/ui/FloatingActions.astro`.
   - Wadah tetap di sudut kanan bawah (`fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3`).
   - Tombol WhatsApp selalu dapat diakses, dengan gaya visual hijau khas/aksen, ikon chat, dan tooltip/label yang mudah dibaca.
   - Tombol Scroll to Top diletakkan di atas tombol WhatsApp, otomatis muncul saat scroll > 300px, dan melakukan scroll ke atas secara halus (`smooth`) saat diklik.
   - Mendukung aksesibilitas (aria-label, keyboard navigation, prefers-reduced-motion).
3. **Integrasi Global:**
   - Diimpor dan dirender di `src/layouts/MainLayout.astro`.
