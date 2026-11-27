# Rancangan Keputusan: Redesain Halaman Detail Produk

**Tanggal:** 2026-11-27  
**Status:** Disetujui

## Konteks
Halaman detail produk saat ini (`src/pages/katalog/[slug].astro`) memiliki tata letak yang sempit, gambar terlalu kecil, indikator perawatan polos, dan berlatar belakang hijau mint yang kurang kontras. Pengguna meminta desain ulang agar halaman terlihat jauh lebih bagus, modern, dan berlatar belakang putih (*clean white*).

## Keputusan Desain
1. **Latar Belakang Putih Fleksibel:**
   - Menambahkan prop `bodyClass?: string` pada `MainLayout.astro` dengan nilai default `"bg-mint-bg"`.
   - Halaman detail produk menggunakan `bodyClass="bg-white"`.
2. **Struktur Halaman Detail Produk:**
   - **Breadcrumbs:** Navigasi jejak `Beranda / Katalog / [Kategori] / [Nama Tanaman]`.
   - **Showcase 2-Kolom Hero:**
     - Kiri: Foto produk besar dengan rasio proporsional, sudut melengkung elegan (`rounded-3xl`), bayangan lembut, serta floating badge kategori & tingkat perawatan.
     - Kanan: Judul bergaya serif, ringkasan, kartu perawatan visual (ikon `lucide:sun`, `lucide:droplets`, `lucide:sparkles`), dan teks penjelasan lengkap.
     - **CTA WhatsApp:** Tombol hijau WhatsApp menonjol ("Tanya Stok & Konsultasi") lengkap dengan poin jaminan (garansi segar, pot & media tanam siap pajang).
   - **Section Rekomendasi:** "Tanaman Lainnya yang Mungkin Anda Suka" menampilkan hingga 4 produk terkait di bawah konten utama.
