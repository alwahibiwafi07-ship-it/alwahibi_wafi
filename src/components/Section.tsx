import type { ReactNode } from 'react'
import { urut } from './ui'

type Props = {
    id: string
    nomor: string
    label: string
    //judul dibagi dua: bagian putih + bagian biru
    judul: string
    aksen: string
    deskripsi?: string
    children: ReactNode
}

//kerangka tiap bagian: label kecil, judul besar, deskripsi, lalu isi
export function Section({ id, nomor, label, judul, aksen, deskripsi, children }: Props) {
    return (
        <section id={id} aria-labelledby={`${id}-judul`} className="relative isolate scroll-mt-16 py-20 sm:py-28">
            <div aria-hidden="true" className="spotlight pointer-events-none absolute inset-x-0 top-0 -z-10 h-[32rem]" />
            <div className="wrap">
                <div className="max-w-3xl">
                    <p
                        data-reveal="fade"
                        className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.22em] text-faint uppercase"
                    >
                        <span className="text-accent">{nomor}</span>
                        <span aria-hidden="true" className="garis-tumbuh h-px w-10 bg-accent/60" style={urut(2)} />
                        {label}
                    </p>
                    {/* judul naik dari balik tirai */}
                    <h2
                        id={`${id}-judul`}
                        data-reveal="mask"
                        className="font-display mt-5 text-5xl leading-[0.95] text-balance sm:text-6xl lg:text-7xl"
                    >
                        <span className="block" style={urut(1)}>
                            {judul} <span className="text-accent">{aksen}</span>
                        </span>
                    </h2>
                    {deskripsi && (
                        <p data-reveal="up" className="mt-5 max-w-2xl text-lg leading-8 text-muted" style={urut(3)}>
                            {deskripsi}
                        </p>
                    )}
                </div>
            </div>
            <div className="wrap mt-12 sm:mt-16">{children}</div>
        </section>
    )
}
