import type { ReactNode } from 'react'

type Props = {
    id: string
    nomor: string
    label: string
    //judul dibagi dua: bagian biasa + bagian miring berwarna emas
    judul: string
    aksen: string
    deskripsi?: string
    //true = isi boleh selebar layar (dipakai galeri geser)
    penuh?: boolean
    children: ReactNode
}

//kerangka tiap bagian: sorot lampu, label kecil, judul besar, deskripsi, lalu isi
export function Section({ id, nomor, label, judul, aksen, deskripsi, penuh, children }: Props) {
    return (
        <section id={id} aria-labelledby={`${id}-judul`} className="relative isolate scroll-mt-16 py-20 sm:py-32">
            <div aria-hidden="true" className="spotlight pointer-events-none absolute inset-x-0 top-0 -z-10 h-[36rem]" />
            <div className="wrap">
                <div className="reveal max-w-3xl">
                    <p className="flex items-center gap-4 font-mono text-xs tracking-[0.24em] text-faint uppercase">
                        <span className="text-accent">{nomor}</span>
                        <span aria-hidden="true" className="h-px w-12 bg-linear-to-r from-accent/70 to-transparent" />
                        {label}
                    </p>
                    <h2
                        id={`${id}-judul`}
                        className="font-display mt-6 text-5xl leading-[0.95] text-balance sm:text-7xl"
                    >
                        {judul} <em className="molten pr-1">{aksen}</em>
                    </h2>
                    {deskripsi && <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{deskripsi}</p>}
                </div>
            </div>
            <div className={`mt-14 sm:mt-20 ${penuh ? '' : 'wrap'}`}>{children}</div>
        </section>
    )
}
