import { profile } from '../data/profile'
import { Section } from './Section'
import { kecil } from './ui'

//hiasan kecil bentuk atap gonjong rumah gadang
function Gonjong() {
    return (
        <svg viewBox="0 0 48 24" aria-hidden="true" className="h-5 w-10 text-accent">
            <path
                d="M2 20q8-1 10-16 3 10 12 10t12-10q2 15 10 16M8 23h32"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    )
}

export function About() {
    const { about, identity, origin } = profile
    const bahasa = identity.languages.map((l) => `${l.name} (${l.level})`).join(', ')

    const facts = [
        { label: 'Domisili', value: identity.location },
        { label: 'Asal', value: identity.origin },
        { label: 'Bahasa', value: bahasa },
    ]

    return (
        <Section id="tentang" nomor="04" label="Tentang" judul="Tentang saya">
            <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
                <div className="reveal">
                    <div className="space-y-5 text-lg leading-8 text-muted">
                        {about.map((p, i) => (
                            <p key={i} className={i === 0 ? 'text-fg' : undefined}>
                                {p}
                            </p>
                        ))}
                    </div>
                    <dl className="mt-10 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
                        {facts.map((f, i) => (
                            <div key={f.label} className={`bg-surface p-4 ${i === 2 ? 'sm:col-span-2' : ''}`}>
                                <dt className={kecil}>{f.label}</dt>
                                <dd className="mt-1.5 font-medium">{f.value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>

                <div className="reveal">
                    <h3 className="flex items-center gap-3 text-xl font-semibold tracking-tight">
                        <Gonjong />
                        {origin.title}
                    </h3>
                    <p className="mt-3 leading-7 text-muted">{origin.text}</p>

                    <ul className="mt-7 grid grid-cols-2 gap-x-3 gap-y-4">
                        {origin.places.map((pl, i) => (
                            <li key={pl.id} className={i === 0 ? 'col-span-2' : undefined}>
                                <figure>
                                    <div className="relative overflow-hidden rounded-2xl border border-line">
                                        <img
                                            src={`/images/sumbar/${pl.id}.webp`}
                                            width={800}
                                            height={600}
                                            alt={`${pl.name}, ${pl.area}.`}
                                            loading="lazy"
                                            decoding="async"
                                            className={`w-full object-cover ${i === 0 ? 'aspect-2/1' : 'aspect-4/3'}`}
                                        />
                                        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-stone-950/80 to-transparent p-3 pt-12 text-white">
                                            <p className="text-sm font-semibold">{pl.name}</p>
                                            <p className="text-xs text-white/85">{pl.area}</p>
                                        </div>
                                    </div>
                                    <figcaption className="mt-1.5 text-xs text-muted">
                                        Foto:{' '}
                                        <a
                                            href={pl.url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="underline decoration-line underline-offset-2 hover:text-fg"
                                        >
                                            {pl.author}
                                            <span className="sr-only"> (membuka tab baru)</span>
                                        </a>
                                        , {pl.license}
                                    </figcaption>
                                </figure>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </Section>
    )
}
