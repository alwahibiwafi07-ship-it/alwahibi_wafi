import { useEffect } from 'react'

//animasi muncul saat discroll: elemen ber-atribut data-reveal diberi data-in
//begitu terlihat di layar. cukup sekali, setelah itu tidak diamati lagi.
//tampilannya diatur di index.css (cari "data-reveal")
export function useScrollReveal() {
    useEffect(() => {
        const root = document.documentElement
        const els = document.querySelectorAll<HTMLElement>('[data-reveal]')

        const tampilkan = (el: Element) => el.setAttribute('data-in', '')

        //browser lama tanpa IntersectionObserver: langsung tampilkan semua
        if (!('IntersectionObserver' in window)) {
            els.forEach(tampilkan)
            root.setAttribute('data-ready', '')
            return
        }

        const obs = new IntersectionObserver(
            (entries) => {
                for (const e of entries) {
                    //yang sudah terlewat di atas layar (mis. lompat lewat menu) juga langsung ditampilkan
                    const terlewat = e.boundingClientRect.bottom < 0
                    if (!e.isIntersecting && !terlewat) continue
                    tampilkan(e.target)
                    obs.unobserve(e.target)
                }
            },
            //mulai sedikit sebelum elemen benar-benar naik ke tengah layar
            { rootMargin: '0px 0px -10% 0px', threshold: 0.12 },
        )
        els.forEach((el) => obs.observe(el))
        //tanda untuk css bahwa pengamat sudah jalan (mematikan pengaman 3 detik)
        root.setAttribute('data-ready', '')

        return () => obs.disconnect()
    }, [])
}
