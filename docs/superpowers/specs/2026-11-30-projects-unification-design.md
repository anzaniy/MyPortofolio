# Design: Satukan Work Project dan Individual Project

## Intent

Menampilkan seluruh project dalam satu bagian bernama **Projects** di Home, halaman `/projects`, dan dropdown sidebar. Pengunjung tidak perlu membedakan project berdasarkan kategori Work atau Individual.

## Scope

- Gabungkan tujuh project ke satu daftar di Home.
- Jadikan `/projects` sebagai halaman daftar semua project.
- Ubah dropdown sidebar menjadi satu menu **Projects**.
- Pastikan Visual Novel Geometri dan Riverbend berada di dua posisi terakhir, dengan Riverbend paling bawah.
- Pertahankan URL detail yang sudah ada, termasuk `/individual-project/riverbend`, agar bookmark dan link lama tetap berfungsi.

## Non-goals

- Tidak menghapus route `/individual-project` atau route detail individual.
- Tidak mengubah metadata project, isi dokumentasi, badge, atau desain kartu.
- Tidak menambahkan redirect atau dependensi baru.

## Approach

Menggunakan satu daftar gabungan yang mengambil semua entry collection, lalu mengurutkan project non-game berdasarkan kategori dan order yang sudah ada, diikuti game secara eksplisit: `game-geometri`, kemudian `riverbend`. Route detail tetap dipisah berdasarkan `kind` agar URL lama tidak rusak.

## Verification

- Build Astro berhasil.
- `/projects` menghasilkan tujuh kartu dengan urutan yang diharapkan.
- Home dan sidebar hanya menampilkan label Projects.
- URL detail work dan individual tetap menghasilkan halaman.
