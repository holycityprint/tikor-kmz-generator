# Tikor Foto ke KMZ

Generator KML/KMZ dari foto lapangan bertanda (Timemark, GPS Map Camera, dan sejenisnya).
Koordinat dibaca dari metadata GPS (EXIF) dan dari teks watermark dengan OCR (Tesseract.js),
lalu disusun menjadi KMZ berisi foto untuk Google Earth. Bisa juga ekspor KML (tanpa foto) dan CSV.

Semua proses berjalan di browser. Foto tidak dikirim ke server mana pun.

## Fitur
- Upload banyak foto sekaligus, satu folder, atau seret folder ke halaman.
- Koordinat dari EXIF, lalu OCR watermark (beberapa kali baca + voting).
- Perbaikan otomatis tanda minus dan titik desimal yang hilang, validasi wilayah Indonesia.
- Tabel yang bisa diedit (nama titik, lintang, bujur, tanggal, jam, alamat).
- Plot sebaran titik untuk melihat titik yang meleset.
- Ekspor: KMZ + foto, KML, CSV.

## Isi folder
- `index.html` — aplikasinya (satu file).
- `tess/` — Tesseract.js 5.1.1, inti WebAssembly, model bahasa Inggris (best_int, disimpan base64),
  JSZip 3.10.1 dan exifr 7.1.3. Tidak ada yang diambil dari CDN, kecuali font Google (opsional).
- `.nojekyll` — supaya GitHub Pages menyajikan file apa adanya.

## Cara hosting

### GitHub Pages
1. Buat repo baru, upload semua isi folder ini (termasuk folder `tess/` dan `.nojekyll`).
2. Settings › Pages › Build and deployment › *Deploy from a branch* › `main` / `(root)` › Save.
3. Buka `https://<username>.github.io/<nama-repo>/`.

### Vercel
1. Push folder ini ke GitHub, lalu di Vercel pilih *Add New › Project* dan import repo-nya.
2. Framework Preset: **Other**. Build command dan output directory dikosongkan.
3. Deploy.

Atau dengan CLI: `npx vercel` di dalam folder ini.

### Coba di komputer sendiri
Halaman ini harus dibuka lewat server (bukan klik ganda `index.html`), karena mesin OCR berjalan di Web Worker:

```
python -m http.server 8000
```

lalu buka `http://localhost:8000`.

## Catatan
- Pemuatan pertama mengunduh sekitar 12 MB (mesin OCR + model). Setelah itu tiap foto butuh sekitar 5–8 detik.
- Alamat hasil OCR bisa tidak lengkap bila latar foto ramai; kolomnya bisa diedit sebelum ekspor.
- Format koordinat yang dikenali: desimal (`-2.837939°, 104.223016°`), dengan huruf N/S/E/W atau LU/LS/BT/BB,
  dan derajat-menit-detik (`2°50'16.6"S 104°13'22.9"E`).

## Lisensi pihak ketiga
Tesseract.js dan tesseract.js-core (Apache-2.0), JSZip (MIT atau GPLv3), exifr (MIT).
