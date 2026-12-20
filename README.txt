LETSGO V3.0 — PREMIUM HOMEPAGE / FLAT — Digital Technology & Business Solutions
==================================================
Website statis multipage untuk letsgo.co.id. Tidak memerlukan npm, database, atau server backend untuk fitur utama.

CARA PREVIEW
1. Ekstrak ZIP. Buka file index.html di folder hasil ekstrak.
2. Untuk menguji melalui server lokal: python -m http.server 8000 (jalankan dari folder website), lalu buka http://localhost:8000.

CARA DEPLOY GITHUB PAGES
1. Simpan cadangan repository lama.
2. Upload seluruh file hasil ekstrak ZIP secara langsung ke root branch main repository letsgo-website. Tidak ada subfolder.
3. Pastikan seluruh file (termasuk CNAME, sitemap.xml, robots.txt dan .nojekyll) berada di root. URL halaman berubah dari /services/ menjadi /services.html, dan seterusnya. Cadangkan versi lama; jika mengganti situs lama, bersihkan direktori lama agar tidak ada halaman ganda. Jangan hapus konfigurasi atau file lain yang tidak terkait tanpa memeriksanya.
4. Settings > Pages: gunakan branch main / root. Custom domain letsgo.co.id; pertahankan konfigurasi DNS yang telah terverifikasi. Periksa HTTPS.
5. Setelah deployment, uji setiap halaman dan WhatsApp pada desktop dan HP.

STRUKTUR
- index.html: homepage premium, identitas bisnis, preview 5 kategori interaktif, kartu solusi dan alur konsultasi
- style.css: seluruh design system, responsive layout, animasi CSS dan dukungan reduced motion
- script.js: navigasi, filter, pencarian, estimator, brief, tab preview (keyboard arrows/Home/End), dan animasi scroll
- catalog.js: 74 data produk/layanan (15+12+17+12+7+11)
- catalog-*.html: 74 halaman detail fisik
- services.html, services-*.html: katalog dan kategori
- products.html: kategori produk digital dan roadmap
- portfolio.html: 25 proyek terencana, dengan status yang transparan
- pricing.html: paket dan estimator
- about.html: identitas, metode kerja, SOP ringkas
- contact.html: brief yang dirangkai menjadi pesan WhatsApp
- File font .ttf, lisensi OFL, favicon.svg: font Inter/Manrope (SIL OFL) dan favicon
- privacy.html, terms.html: draf informasi privasi dan ketentuan sebelum review resmi

KONTAK
Nomor tunggal: +6281277842635.
Semua formulir meneruskan pesan yang dirangkai lokal ke WhatsApp. Tidak ada penyimpanan database, CRM, atau transmisi email otomatis. Pengguna harus menekan kirim dalam WhatsApp. CRM/Supabase, analytics, dan demo live belum diaktifkan.
Harga adalah estimasi perencanaan awal sesuai lingkup, bukan quotation final. Produk roadmap tidak ditampilkan sebagai produk tersedia. Visual dashboard dan portofolio merupakan ilustrasi/data simulasi, bukan hasil klien. Periksa status legal, kebijakan privasi, syarat layanan, spesifikasi layanan non-website, serta kemampuan produksi sebelum peluncuran komersial.
