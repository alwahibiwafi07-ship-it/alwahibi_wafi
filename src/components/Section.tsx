import type { ReactNode } from 'react'

type Props = {
    id: string
    nomor: string
    label: string
    judul: string
    deskripsi?: string
    children: ReactNode
}

//kerangka tiap bagian: label kecil, judul, deskripsi, lalu isi
export function Section({ id, nomor, label, judul, deskripsi, children }: Props) {
    return (
        <section id={id} aria-labelledby={`${id}-judul`} className="scroll-mt-16 py-16 sm:py-24">
            <div className="wrap">
                <div className="reveal max-w-2xl">
                    <p className="font-mono text-sm text-accent">
                        {nomor} <span className="text-muted">/ {label}</span>
                    </p>
                    <h2 id={`${id}-judul`} className="mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
                        {judul}
                    </h2>
                    {deskripsi && <p className="mt-4 text-lg leading-8 text-muted">{deskripsi}</p>}
                </div>
                <div className="mt-12">{children}</div>
            </div>
        </section>
    )
}
