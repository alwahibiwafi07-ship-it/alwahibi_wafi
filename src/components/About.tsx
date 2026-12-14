import { profile } from '../data/profile'
import { Section } from './Section'
import { kecil } from './ui'

export function About() {
    const { about, identity, origin, highlights } = profile
    const bahasa = identity.languages.map((l) => `${l.name} (${l.level})`).join(', ')
    const siap = highlights.find((h) => h.label === 'Siap bekerja')

    const facts = [
        { label: 'Domisili', value: identity.location },
        { label: 'Asal', value: identity.origin },
        { label: 'Bahasa', value: bahasa },
        ...(siap ? [{ label: siap.label, value: siap.value }] : []),
    ]

    return (
        <Section id="tentang" nomor="04" label="Tentang" judul="Tentang" aksen="saya">
            <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
                {/* kutipan besar seperti teks film */}
                <figure className="reveal relative">
                    <span aria-hidden="true" className="font-display absolute -top-6 -left-1 text-[7rem] leading-none text-accent-strong">
                        “
                    </span>
                    <blockquote className="relative pt-14 text-2xl leading-snug font-semibold tracking-tight text-fg sm:text-[2rem] sm:leading-[1.3]">
                        {origin.text}
                    </blockquote>
                    <figcaption className={`${kecil} mt-8 flex items-center gap-3`}>
                        <span aria-hidden="true" className="h-0.5 w-10 bg-accent" />
                        {origin.title}
                    </figcaption>
                </figure>

                <div className="reveal">
                    <div className="space-y-5 text-lg leading-8 text-muted">
                        {about.map((p, i) => (
                            <p key={i} className={i === 0 ? 'text-fg' : undefined}>
                                {p}
                            </p>
                        ))}
                    </div>
                    <dl className="mt-12 grid gap-x-8 gap-y-6 border-t border-line pt-8 sm:grid-cols-2">
                        {facts.map((f) => (
                            <div key={f.label}>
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
