# Portofolio Alwahibi Wafi

Website portofolio pribadi: profil, proyek unggulan, keahlian, pengalaman, dan kontak.
Satu halaman bertema biru dongker dengan huruf judul tebal (Anton), rapi di HP, dan bisa dicetak.
Pembukanya memakai foto tanpa latar di depan tulisan besar "FULLSTACK DEVELOPER".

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
| Warna tema | variabel di `:root` pada `src/index.css` |
| Judul tab & deskripsi Google | `index.html` (samakan dengan `seo` di profile.json) |
| Gambar | taruh file asli di `assets/`, lalu `npm run gambar` |
| Screenshot proyek | file `.jpg` di `assets/proyek/`, lalu daftarkan di `images` proyeknya di profile.json (isi `w` & `h` sesuai ukuran file `-lg.webp`) |
| Gambar pratinjau link | `scripts/og.html` (cara membuat ulang ada di dalam file) |
| Logo | monogram AW dari `assets/logo-asli.jpeg`, dibuat ulang sebagai vektor di `src/components/Logo.tsx`. Ikon tab memakai versi garis lebih tebal di `public/favicon.svg`; `favicon.ico` & `apple-touch-icon.png` adalah hasil render file itu |
| Latar belakang halaman (kisi + cahaya biru) | `src/components/Latar.tsx`, tampilannya di `src/index.css` (cari "latar") |
| Logo teknologi di Keahlian | `src/data/logoMerek.ts` (dari simple-icons, lisensi CC0) |

`npm run gambar` memakai **ffmpeg** untuk mengubah gambar di `assets/` menjadi WebP kecil
di `public/images/`. Screenshot proyek dibuat dua ukuran (`-sm` dan `-lg`); layar laptop
maksimal 1440 px, layar HP maksimal 560 px.

Foto tanpa latar (`assets/foto-potong.png`) dibuat di komputer sendiri dengan
[rembg](https://github.com/danielgatis/rembg) model `birefnet-portrait`, jadi foto tidak
dikirim ke layanan online mana pun.

## Animasi

Semua animasi ada di `src/index.css` dan hanya jalan kalau pengunjung tidak mengaktifkan
"kurangi gerakan" di HP/komputernya.

| Animasi | Cara kerja |
|---|---|
| Layar pembuka (nama + garis 0–100%, lalu kolom naik) | `Intro.tsx`. Hanya sekali per kunjungan (diatur skrip kecil di `index.html`) |
| Tulisan besar & foto bergerak pelan saat discroll | kelas `parallax-tulisan` / `parallax-foto` |
| Pita biru miring berjalan | `Marquee.tsx` |
| Elemen muncul saat discroll | beri atribut `data-reveal="up / left / fade / wipe / mask"`, `useScrollReveal` yang menandainya saat terlihat. Urutan muncul diatur `urut(i)` dari `ui.ts` |
| Kata di kutipan "Tentang" menyala satu per satu | kelas `kutipan` + `kata` |
| Cahaya latar melayang pelan | kelas `latar-cahaya-1/2/3` |

Catatan: elemen yang diberi `data-reveal` tidak boleh dipotong/diciutkan sendiri
(misalnya `clip-path` atau `scaleX(0)`), karena browser jadi menganggapnya tidak terlihat
dan animasinya tidak pernah jalan. Yang dipotong selalu isinya (lihat `wipe` dan `mask`).

## Satu proyek = satu layar

Setiap kartu proyek dibuat muat dalam satu layar: judul, galeri, penjelasan, dan tech stack.
Penjelasan dibagi jadi tab (Ringkasan, Cara kerja, Lapisan stack) yang ditumpuk di satu tempat,
jadi tinggi kartu mengikuti tab terpanjang dan tidak berubah saat pindah tab.
Di layar pendek (tinggi di bawah 800 px) galeri dan jaraknya dikecilkan (varian Tailwind `pendek:`).
Di HP kecil, isi tab yang tidak muat bisa digeser di dalam kotaknya (bagian bawahnya memudar
sebagai tanda masih ada lanjutan).

## Struktur folder

```
src/
  data/          profile.json (isi website) + tipe datanya
  components/    bagian-bagian halaman (hero/, projects/, Skills, ...)
  hooks/         useActiveSection (menu yang aktif), useScrollReveal (animasi muncul saat discroll)
  main.tsx       titik masuk di browser
  entry-server.tsx  dipakai saat prerender
scripts/         prerender, olah gambar, cetakan og.png
assets/          gambar asli (sumber)
public/images/   gambar hasil olahan yang dipakai website
```

## Sumber screenshot proyek

- Awak Punyo: foto layar asli aplikasi dengan data contoh (`E:\Awak Punyo\demo-klien\tampilan`).
  Gambar di `docs/mockup/` proyek itu buatan AI, jadi tidak dipakai.
- Routinely: halaman depan dari demo online, sisanya dipotong dari rekaman layar asli
  (30 Okt 2026). Layar pilih akun Google dan halaman Midtrans yang memuat data pribadi tidak dipakai.
