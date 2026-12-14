#!/usr/bin/env bash
#ubah gambar asli di assets/ jadi webp kecil di public/images/
#jalankan lagi kalau ada gambar yang diganti: npm run gambar
set -e
cd "$(dirname "$0")/.."

out=public/images
mkdir -p "$out/proyek" "$out/sumbar"

webp() {
    #$1 = file asli, $2 = lebar, $3 = file hasil
    ffmpeg -hide_banner -loglevel error -y -i "$1" -vf "scale=$2:-2:flags=lanczos" -c:v libwebp -quality 82 -compression_level 6 "$3"
}

#foto profil, dua ukuran untuk srcset
webp assets/foto-profil.jpg 480 "$out/foto-profil-480.webp"
webp assets/foto-profil.jpg 880 "$out/foto-profil-880.webp"

#screenshot proyek
for f in assets/proyek/*.jpg; do
    n=$(basename "$f" .jpg)
    webp "$f" 640 "$out/proyek/$n-640.webp"
    webp "$f" 1280 "$out/proyek/$n-1280.webp"
done

#foto tempat di sumatera barat
for f in assets/sumbar/*.jpg; do
    n=$(basename "$f" .jpg)
    webp "$f" 800 "$out/sumbar/$n.webp"
done

#sertifikat: gambar kecil + ukuran penuh
webp assets/sertifikat/sertifikat-bootcamp-dumbways.jpg 600 "$out/sertifikat-600.webp"
webp assets/sertifikat/sertifikat-bootcamp-dumbways.jpg 1380 "$out/sertifikat-1380.webp"

echo "gambar selesai dibuat di $out"
