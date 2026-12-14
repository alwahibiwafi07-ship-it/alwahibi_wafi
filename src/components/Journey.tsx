import { useState } from 'react'
import { profile } from '../data/profile'
import { Icon } from './Icon'
import { Lightbox } from './Lightbox'
import { Section } from './Section'
import { kecil, urut } from './ui'

function Certificate() {
    const [besar, setBesar] = useState(false)
    const c = profile.certificates[0]
    if (!c) return null

    return (
        <div data-reveal="up" className="rounded-xl border border-line bg-surface p-5 sm:p-6">
            <p className={kecil}>Sertifikat</p>
            <button
                type="button"
                onClick={() => setBesar(true)}
                className="group mt-5 flex w-full cursor-zoom-in flex-col gap-5 text-left sm:flex-row sm:items-center"
            >
                <img
                    src={c.thumb}
                    width={600}
                    height={426}
                    alt={c.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-md border border-line object-cover transition-colors duration-300 group-hover:border-accent sm:w-48"
                />
                <span>
                    <span className="block font-semibold">{c.title}</span>
                    <span className="mt-1 block text-muted">{c.issuer}</span>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent">
                        <Icon name="expand" className="size-3.5" />
                        Lihat sertifikat
                    </span>
                </span>
            </button>
            <Lightbox
                open={besar}
                onClose={() => setBesar(false)}
                src={c.full}
                alt={c.alt}
                width={c.width}
                height={c.height}
                caption={c.title}
            />
        </div>
    )
}

export function Journey() {
    const { experience, education, selfTaught } = profile

    return (
        <Section id="pengalaman" nomor="03" label="Pengalaman" judul="Pengalaman &" aksen="pendidikan">
            <div className="grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
                <div className="flex flex-col gap-6">
                    {experience.map((e) => (
                        <article
                            key={e.id}
                            data-reveal="up"
                            className="relative overflow-hidden rounded-xl border border-line bg-surface p-6 sm:p-8"
                        >
                            {/* garis biru di atas kartu memanjang saat kartu muncul */}
                            <div
                                aria-hidden="true"
                                className="garis-tumbuh absolute inset-x-0 top-0 h-1 bg-accent-strong"
                                style={urut(3)}
                            />
                            <p className={`${kecil} relative flex items-center gap-3`}>
                                <Icon name="briefcase" className="size-4 text-accent" />
                                Pengalaman kerja
                            </p>
                            <p className="relative mt-6 font-mono text-sm text-accent-ink">{e.period}</p>
                            <h3 className="font-display relative mt-2 text-3xl leading-tight sm:text-4xl">{e.role}</h3>
                            <p className="relative mt-2 text-muted">
                                {e.org} · {e.place}
                            </p>
                            <ul className="relative mt-7 space-y-3 border-t border-line pt-6">
                                {e.points.map((pt) => (
                                    <li key={pt} className="flex gap-3 leading-7 text-fg/90">
                                        <span aria-hidden="true" className="mt-3 size-1 shrink-0 rounded-full bg-accent" />
                                        {pt}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                    <Certificate />
                </div>

                <div>
                    <h3 data-reveal="fade" className={`${kecil} flex items-center gap-3`}>
                        <Icon name="cap" className="size-4 text-accent" />
                        Pendidikan
                    </h3>
                    <ol className="mt-8">
                        {education.map((ed, i) => {
                            const terbaru = i === 0
                            return (
                                <li
                                    key={ed.id}
                                    data-reveal="left"
                                    style={urut(i)}
                                    className="relative pb-10 pl-9 last:pb-0"
                                >
                                    {i < education.length - 1 && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute top-4 bottom-0 left-[5px] w-px bg-line-strong"
                                        />
                                    )}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute top-1.5 left-0 size-[11px] rounded-full ${
                                            terbaru
                                                ? 'bg-accent ring-4 ring-accent/20'
                                                : 'border border-line-strong bg-bg'
                                        }`}
                                    />
                                    {ed.period && <p className="font-mono text-sm text-faint">{ed.period}</p>}
                                    <h4 className={`font-display text-2xl leading-tight sm:text-[1.7rem] ${ed.period ? 'mt-1.5' : ''}`}>
                                        {ed.name}
                                    </h4>
                                    <p className="mt-1 text-muted">{[ed.org, ed.place].filter(Boolean).join(' · ')}</p>
                                    {ed.detail && <p className="mt-2 leading-7 text-fg/90">{ed.detail}</p>}
                                </li>
                            )
                        })}
                    </ol>
                    <p data-reveal="up" className="mt-10 border-l-2 border-accent/60 pl-5 text-muted italic">
                        {selfTaught}
                    </p>
                </div>
            </div>
        </Section>
    )
}
