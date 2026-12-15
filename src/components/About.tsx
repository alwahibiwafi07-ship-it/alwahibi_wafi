import type { CSSProperties } from 'react'
import { profile } from '../data/profile'
import { Section } from './Section'
import { kecil, urut } from './ui'

//kutipan dipecah per kata. tiap kata dapat posisi --w (0 = kata pertama, 1 = kata terakhir)
//supaya menyala bergantian saat discroll (lihat .kutipan .kata di index.css)
function KataMenyala({ teks }: { teks: string }) {
    const kata = teks.split(' ')
    const akhir = Math.max(kata.length - 1, 1)
    return (
        <>
            {kata.map((k, i) => (
                <span key={i} className="kata" style={{ '--w': i / akhir } as CSSProperties}>
                    {k}
                    {i < kata.length - 1 ? ' ' : ''}
                </span>
            ))}
        </>
    )
}

export function About() {
    const { about, identity, origin, highlights } = profile
    const bahasa = identity.languages.map((l) => `${l.name} (${l.level})`).join(', ')
    const pendidikan = highlights.find((h) => h.label === 'Pendidikan')

    const facts = [
        { label: 'Domisili', value: identity.location },
        { label: 'Asal', value: identity.origin },
        { label: 'Bahasa', value: bahasa },
        ...(pendidikan ? [{ label: pendidikan.label, value: pendidikan.value }] : []),
    ]

    return (
        <Section id="tentang" nomor="04" label="Tentang" judul="Tentang" aksen="saya">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                {/* kutipan besar seperti teks film, katanya menyala satu per satu saat discroll */}
                <figure className="relative">
                    <div data-reveal="mask" className="absolute -top-6 -left-1">
                        <span aria-hidden="true" className="font-display block text-[7rem] leading-none text-accent-strong">
                            “
                        </span>
                    </div>
                    <blockquote className="kutipan relative pt-14 text-2xl leading-snug font-semibold tracking-tight text-fg sm:text-[2rem] sm:leading-[1.3]">
                        <KataMenyala teks={origin.text} />
                    </blockquote>
                    <figcaption data-reveal="fade" className={`${kecil} mt-8 flex items-center gap-3`}>
                        <span aria-hidden="true" className="garis-tumbuh h-0.5 w-10 bg-accent" style={urut(2)} />
                        {origin.title}
                    </figcaption>
                </figure>

                <div>
                    <div className="space-y-5 text-lg leading-8 text-muted">
                        {about.map((p, i) => (
                            <p key={i} data-reveal="up" style={urut(i)} className={i === 0 ? 'text-fg' : undefined}>
                                {p}
                            </p>
                        ))}
                    </div>
                    <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
                        {facts.map((f, i) => (
                            <div key={f.label} data-reveal="up" style={urut(i)}>
                                <dt className={kecil}>{f.label}</dt>
                                <dd className="mt-2 text-fg/90">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>
        </Section>
    )
}
