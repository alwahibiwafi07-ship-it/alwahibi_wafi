#!/usr/bin/env bash
#ubah gambar asli di assets/ jadi webp kecil di public/images/
#jalankan lagi kalau ada gambar yang diganti: npm run gambar
set -e
cd "$(dirname "$0")/.."

out=public/images
mkdir -p "$out/proyek"

webp() {
    #$1 = file asli, $2 = lebar, $3 = file hasil
    ffmpeg -hide_banner -loglevel error -y -i "$1" -vf "scale=$2:-2:flags=lanczos" -c:v libwebp -quality 82 -compression_level 6 "$3"
}

#versi transparan (latar transparan) untuk foto tanpa latar di pembuka
webp_alpha() {
    ffmpeg -hide_banner -loglevel error -y -i "$1" -vf "scale=$2:-2:flags=lanczos" -c:v libwebp -pix_fmt yuva420p -quality 85 -compression_level 6 "$3"
}

#foto profil, dua ukuran untuk srcset
webp assets/foto-profil.jpg 480 "$out/foto-profil-480.webp"
webp assets/foto-profil.jpg 880 "$out/foto-profil-880.webp"

#foto profil yang latarnya sudah dihapus (dibuat di komputer sendiri dengan rembg)
webp_alpha assets/foto-potong.png 520 "$out/foto-potong-520.webp"
webp_alpha assets/foto-potong.png 1000 "$out/foto-potong-1000.webp"

#screenshot proyek: layar lebar (laptop) & layar tegak (hp) beda ukuran
#tiap gambar dapat versi kecil (-sm) dan besar (-lg)
for f in assets/proyek/*.jpg; do
    n=$(basename "$f" .jpg)
    w=$(ffprobe -v error -select_streams v -show_entries stream=width -of csv=p=0 "$f")
    h=$(ffprobe -v error -select_streams v -show_entries stream=height -of csv=p=0 "$f")
    if [ "$w" -gt "$h" ]; then
        besar=$((w < 1440 ? w : 1440))
        webp "$f" 720 "$out/proyek/$n-sm.webp"
        webp "$f" "$besar" "$out/proyek/$n-lg.webp"
    else
        besar=$((w < 560 ? w : 560))
        webp "$f" 280 "$out/proyek/$n-sm.webp"
        webp "$f" "$besar" "$out/proyek/$n-lg.webp"
    fi
done

#sertifikat: gambar kecil + ukuran penuh
webp assets/sertifikat/sertifikat-bootcamp-dumbways.jpg 600 "$out/sertifikat-600.webp"
webp assets/sertifikat/sertifikat-bootcamp-dumbways.jpg 1380 "$out/sertifikat-1380.webp"

echo "gambar selesai dibuat di $out"
