import { useState, type ReactNode } from 'react'
import { profile } from '../data/profile'
import { Icon, type IconName } from './Icon'
import { Lightbox } from './Lightbox'
import { Section } from './Section'

function Card({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
    return (
        <div className="reveal rounded-3xl border border-line bg-surface p-6 sm:p-8">
            <h3 className="flex items-center gap-3 text-lg font-semibold">
                <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                    <Icon name={icon} className="size-5" />
                </span>
                {title}
            </h3>
            <div className="mt-7">{children}</div>
        </div>
    )
}

function Certificate() {
    const [besar, setBesar] = useState(false)
    const c = profile.certificates[0]
    if (!c) return null

    return (
        <Card icon="award" title="Sertifikat">
            <button
                type="button"
                onClick={() => setBesar(true)}
                className="group flex w-full cursor-zoom-in flex-col gap-4 text-left sm:flex-row sm:items-center"
            >
                <img
                    src={c.thumb}
                    width={600}
                    height={426}
                    alt={c.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full rounded-xl border border-line object-cover transition-transform group-hover:scale-[1.02] sm:w-44"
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
            />
        </Card>
    )
}

export function Journey() {
    const { experience, education, selfTaught } = profile

    return (
        <Section id="pengalaman" nomor="03" label="Pengalaman" judul="Pengalaman & pendidikan">
            <div className="grid items-start gap-6 lg:grid-cols-2">
                <div className="flex flex-col gap-6">
                    <Card icon="briefcase" title="Pengalaman">
                        {experience.map((e) => (
                            <div key={e.id}>
                                <p className="font-mono text-sm text-muted">{e.period}</p>
                                <h4 className="mt-2 text-xl font-semibold tracking-tight">{e.role}</h4>
                                <p className="mt-1 text-muted">
                                    {e.org} · {e.place}
                                </p>
                                <ul className="mt-5 space-y-3">
                                    {e.points.map((pt) => (
                                        <li key={pt} className="flex gap-3 leading-7">
                                            <span aria-hidden="true" className="mt-3 size-1.5 shrink-0 rounded-full bg-accent" />
                                            {pt}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </Card>
                    <Certificate />
                </div>

                <Card icon="cap" title="Pendidikan">
                    <ol>
                        {education.map((ed, i) => {
                            const terbaru = i === 0
                            return (
                                <li key={ed.id} className="relative pb-8 pl-8 last:pb-0">
                                    {i < education.length - 1 && (
                                        <span aria-hidden="true" className="absolute top-5 bottom-0 left-[5px] w-px bg-line" />
                                    )}
                                    <span
                                        aria-hidden="true"
                                        className={`absolute top-1.5 left-0 size-[11px] rounded-full border-2 ${
                                            terbaru ? 'border-accent bg-accent' : 'border-line bg-surface'
                                        }`}
                                    />
                                    {ed.period && <p className="font-mono text-sm text-muted">{ed.period}</p>}
                                    <h4 className={`text-lg font-semibold tracking-tight ${ed.period ? 'mt-1.5' : ''}`}>
                                        {ed.name}
                                    </h4>
                                    <p className="mt-0.5 text-muted">{[ed.org, ed.place].filter(Boolean).join(' · ')}</p>
                                    {ed.detail && <p className="mt-2 leading-7">{ed.detail}</p>}
                                </li>
                            )
                        })}
                    </ol>
                    <p className="mt-8 rounded-2xl bg-surface-2 px-5 py-4 text-muted">{selfTaught}</p>
                </Card>
            </div>
        </Section>
    )
}
