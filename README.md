# MATRIKA
Aplikasi web aljabar linear bergaya buku catatan digital, dibuat untuk membantu mahasiswa memeriksa hitungan langkah demi langkah.

**Teknologi:** HTML5, CSS3, JavaScript Vanilla (BigInt bawaan untuk pecahan eksak). Tanpa framework, backend, atau pustaka matematika.

**Fitur:** reduksi ke MEBT, determinan, invers beserta verifikasi, dan SPL (tunggal, tidak ada, parametrik). Hasil bisa ditampilkan sebagai pecahan atau desimal.

## Struktur
- `index.html`, `gaya.css`
- `js/pecahan.js`, `js/matriks.js`: hitungan dasar
- `js/reduksi.js`, `determinan.js`, `invers.js`, `spl.js`: satu file per fitur
- `js/halaman.js`: menu, input, tampilan
- `tes.js`: pengujian

## Menjalankan
Buka `index.html` di peramban. Untuk pengujian: `node tes.js`.

## Batasan
Matriks maksimal 8×8. SPL maksimal 4 persamaan dan 5 variabel. Input maksimal 30 karakter per sel. Tampilan desimal dibulatkan 8 angka penting, sedangkan perhitungannya tetap eksak.

## Deploy ke GitHub Pages
1. Buat repositori, lalu unggah isi folder `MATRIKA` ke cabang `main`.
2. Buka Settings, lalu Pages.
3. Pilih "Deploy from a branch", `main`, folder `/ (root)`, lalu Save.
4. Buka alamat yang ditampilkan GitHub.
