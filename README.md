# Portofolio Alwahibi Wafi

Website portofolio pribadi: profil, proyek unggulan, keahlian, pengalaman, dan kontak.
Satu halaman, ada tema terang & gelap, rapi di HP, dan bisa dicetak.

Dibangun dengan **React 19, TypeScript, Vite, dan Tailwind CSS 4**.

## Menjalankan di komputer

```bash
npm install
npm run dev
```

Lalu buka alamat yang muncul di terminal (biasanya http://localhost:5173).

## Build untuk online

```bash
npm run build
npm run preview   # cek hasil build
```

`npm run build` menjalankan 3 langkah:

1. `tsc` mengecek tipe TypeScript.
2. `vite build` membuat file website di folder `dist/`.
3. `scripts/prerender.mjs` mengisi `dist/index.html` dengan HTML halaman yang sudah jadi.
   Jadi isi halaman langsung terbaca Google dan tampil sebelum JavaScript selesai dimuat.

### Alamat website (untuk pratinjau link)

LinkedIn dan WhatsApp butuh alamat lengkap untuk gambar pratinjau (`og.png`).
Isi variabel `SITE_URL` saat build, contoh:

```bash
SITE_URL=https://namadomain.com npm run build
```

Di **Vercel** tidak perlu diisi, karena alamatnya diambil otomatis.

## Mengubah isi

Semua teks ada di satu file: [`src/data/profile.json`](src/data/profile.json).
Ubah di sana, komponen akan ikut berubah.

| Yang diubah | Tempatnya |
|---|---|
| Teks, proyek, skill, pendidikan | `src/data/profile.json` |
| Warna tema terang/gelap | variabel di `src/index.css` |
| Judul tab & deskripsi Google | `index.html` (samakan dengan `seo` di profile.json) |
| Gambar | taruh file asli di `assets/`, lalu `npm run gambar` |
| Gambar pratinjau link | `scripts/og.html` (cara membuat ulang ada di dalam file) |

`npm run gambar` memakai **ffmpeg** untuk mengubah gambar di `assets/` menjadi WebP kecil
di `public/images/`.

## Struktur folder

```
src/
  data/          profile.json (isi website) + tipe datanya
  components/    bagian-bagian halaman (Hero, Projects, Skills, ...)
  hooks/         useActiveSection (menandai menu yang aktif)
  main.tsx       titik masuk di browser
  entry-server.tsx  dipakai saat prerender
scripts/         prerender, olah gambar, cetakan og.png
assets/          gambar asli (sumber)
public/images/   gambar hasil olahan yang dipakai website
```

## Kredit foto

Foto tempat di Sumatera Barat diambil dari Wikimedia Commons. Nama fotografer dan
lisensinya tercantum di bawah tiap foto di website, dan lengkapnya ada di
[`assets/sumbar/SUMBER-FOTO.md`](assets/sumbar/SUMBER-FOTO.md).
