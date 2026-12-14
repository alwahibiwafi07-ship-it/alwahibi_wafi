import type { ReactNode } from 'react'

type Props = {
    id: string
    nomor: string
    label: string
    //judul dibagi dua: bagian putih + bagian biru
    judul: string
    aksen: string
    deskripsi?: string
    //true = isi boleh selebar layar (dipakai galeri geser)
    penuh?: boolean
    children: ReactNode
}

//kerangka tiap bagian: label kecil, judul besar, deskripsi, lalu isi
export function Section({ id, nomor, label, judul, aksen, deskripsi, penuh, children }: Props) {
    return (
        <section id={id} aria-labelledby={`${id}-judul`} className="relative isolate scroll-mt-16 py-20 sm:py-28">
            <div aria-hidden="true" className="spotlight pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem]" />
            <div className="wrap">
                <div className="reveal max-w-3xl">
                    <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.22em] text-faint uppercase">
                        <span className="text-accent">{nomor}</span>
                        <span aria-hidden="true" className="h-px w-10 bg-accent/60" />
                        {label}
                    </p>
                    <h2
                        id={`${id}-judul`}
                        className="font-display mt-5 text-5xl leading-[0.95] text-balance sm:text-6xl lg:text-7xl"
                    >
                        {judul} <span className="text-accent">{aksen}</span>
                    </h2>
                    {deskripsi && <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">{deskripsi}</p>}
                </div>
            </div>
            <div className={`mt-12 sm:mt-16 ${penuh ? '' : 'wrap'}`}>{children}</div>
        </section>
    )
}
