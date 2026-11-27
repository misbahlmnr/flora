# Rancangan Keputusan: Redesain Halaman Tentang Kami & Kontak

**Tanggal:** 2026-11-27  
**Status:** Disetujui

## Konteks
Halaman Tentang Kami (`src/pages/tentang.astro`) dan Kontak (`src/pages/kontak.astro`) saat ini masih sangat sederhana dan menggunakan latar belakang mint default. Pengguna meminta keduanya dibuat lebih lengkap, estetik, berlatar belakang putih bersih, serta serasi dengan halaman Katalog dan Detail Produk.

## Keputusan Desain
1. **Latar Belakang Putih:**
   - Kedua halaman menggunakan `bodyClass="bg-white"` pada `MainLayout.astro`.
2. **Halaman Tentang Kami (`src/pages/tentang.astro`):**
   - Hero filosofi botani yang hangat dan elegan dengan tipografi serif Flora.
   - Showcase visual foto kurasi tanaman menggunakan aset banner berkualitas.
   - Kartu 3 Nilai Inti Flora (*Seleksi Tanaman Tangguh*, *Pot & Media Tanam Berkelanjutan*, *Konsultasi Ramah Seumur Hidup*).
   - Ajakan bertindak (CTA) ke halaman katalog.
3. **Halaman Kontak (`src/pages/kontak.astro`):**
   - Hero ramah untuk terhubung dengan tim Flora.
   - Kartu kontak WhatsApp utama dengan tautan langsung ke nomor `6285862843947`.
   - Informasi jam layanan dan jaminan keamanan pengiriman.
   - Pilihan topik konsultasi cepat (Pilihan untuk Pemula, Kado Custom, Tanya Stok) dengan pesan WhatsApp otomatis.
   - Ringkasan FAQ pengiriman dan perawatan.
