# Materi Persidangan HMI

Website presentasi dan pembelajaran persidangan organisasi Himpunan Mahasiswa Islam.
Tanpa login, database, maupun backend — seluruh materi tersimpan statis di `src/data/materials.ts`.

## Menjalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3100. Mode presentasi ada di `/presentasi`.

## Kontrol presentasi

| Tombol | Fungsi |
| --- | --- |
| → / PageDown / Spasi | Tampilkan langkah berikutnya, lalu pindah slide (clicker presentasi juga bisa) |
| ← / PageUp | Mundur satu langkah / slide sebelumnya |
| B | Nyalakan/matikan mode tampil bertahap |
| Home / End | Slide pertama / terakhir |
| F | Layar penuh |
| G | Loncat ke nomor slide (ketik angka, lalu Enter) |
| Esc | Tutup daftar isi |

Fitur interaktif di slide: dialog simulasi, langkah, dan alur tampil bertahap; definisi istilah dan kolom
"Lakukan" dibuka dengan klik; kartu interupsi membuka slide jenisnya; slide voting punya mode **hitung langsung**;
bar atas punya **timer bicara** dan **ketuk palu** (1×/2×/3× dengan suara).

Tautan langsung: `/presentasi?bab=bab-06` membuka BAB 06, `/presentasi?slide=30` membuka slide ke-30.

## Struktur

```
src/
├── app/                  # page.tsx (beranda), presentasi/page.tsx, globals.css
├── components/
│   ├── landing/          # bagian-bagian beranda
│   ├── presentation/     # SlideContainer, SlideNavigation, SlideProgress, TableOfContents, FullscreenButton
│   ├── materials/        # tampilan per jenis slide + SlideRenderer
│   └── ui/               # ikon dan ilustrasi
├── data/materials.ts     # isi 10 BAB
└── types/presentation.ts # tipe data slide
```

## Mengubah materi

Setiap BAB adalah objek di `chapters` (`src/data/materials.ts`), dan setiap slide punya `type`
(misalnya `points`, `twoColumn`, `timeline`, `terms`, `interruption`, `dialog`). Ubah teksnya, tambah
atau hapus objek slide — nomor slide, progress bar, dan daftar isi menyesuaikan otomatis.
