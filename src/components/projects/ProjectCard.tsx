import type { ReactNode } from 'react'
import type { Project } from '../../data/profile'
import { Icon } from '../Icon'
import { SkillLogo } from '../SkillLogo'
import { btn, dua, kecil, splitCode, tag } from '../ui'
import { Shots } from './Shots'

type Props = {
    project: Project
    index: number
}

function WithCode({ text }: { text: string }) {
    return (
        <>
            {splitCode(text).map(({ part, code }, i) => (code ? <code key={i}>{part}</code> : part))}
        </>
    )
}

function Point({ nomor, label, children }: { nomor: string; label: string; children: ReactNode }) {
    return (
        <div className="border-t-2 border-line-strong pt-5">
            <dt className={`${kecil} flex items-center gap-3`}>
                <span className="text-accent">{nomor}</span>
                {label}
            </dt>
            <dd className="mt-4 leading-7 text-fg/90">{children}</dd>
        </div>
    )
}

//status selalu pakai teks, bukan warna saja
function Status({ live }: { live: boolean }) {
    if (live) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-ok-soft px-2.5 py-0.5 font-sans text-xs font-semibold tracking-normal text-ok-ink normal-case">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                Online
            </span>
        )
    }
    return (
        <span className="inline-flex items-center rounded-md border border-line-strong px-2.5 py-0.5 font-sans text-xs font-semibold tracking-normal text-muted normal-case">
            Belum online
        </span>
    )
}

export function ProjectCard({ project: p, index }: Props) {
    const nomor = dua(index + 1)

    return (
        <article aria-labelledby={`${p.id}-judul`}>
            <div className="wrap reveal">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-8">
                    <p aria-hidden="true" className="font-display text-[5.5rem] leading-[0.8] text-accent-strong sm:text-[8.5rem]">
                        {nomor}
                    </p>
                    <div className="sm:pb-1">
                        <p className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs tracking-[0.16em] text-faint uppercase">
                            <span>{p.period}</span>
                            {p.context && (
                                <>
                                    <span aria-hidden="true" className="max-sm:hidden">
                                        ·
                                    </span>
                                    <span>{p.context}</span>
                                </>
                            )}
                            <Status live={p.live} />
                        </p>
                        <h3 id={`${p.id}-judul`} className="font-display mt-3 text-4xl leading-none sm:text-5xl">
                            {p.title}
                        </h3>
                        <p className="mt-2.5 text-lg text-muted">{p.description}.</p>
                    </div>
                </div>
            </div>

            <div className="reveal mt-10">
                <Shots project={p} />
            </div>

            <div className="wrap">
                <dl className="reveal mt-12 grid gap-8 lg:grid-cols-[1fr_1.35fr_1fr] lg:gap-10">
                    <Point nomor="01" label="Masalah">
                        {p.problem}
                    </Point>
                    <Point nomor="02" label="Solusi">
                        {p.solution}
                        {p.solutionPoints.length > 0 && (
                            <ul className="mt-4 space-y-2.5">
                                {p.solutionPoints.map((s) => (
                                    <li key={s} className="flex gap-3 text-[15px] leading-6 text-muted">
                                        <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-sm bg-accent" />
                                        <span>
                                            <WithCode text={s} />
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </Point>
                    <Point nomor="03" label="Hasil">
                        {p.result}
                    </Point>
                </dl>

                <div className="reveal mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                    <div>
                        <p className={kecil}>Tech stack</p>
                        <ul className="mt-3 flex max-w-3xl flex-wrap gap-2">
                            {p.tech.map((t) => (
                                <li key={t} className={`${tag} flex items-center gap-2 pl-2`}>
                                    <SkillLogo name={t} />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {(p.links.demo || p.links.github) && (
                        <div className="flex shrink-0 flex-wrap gap-3 print:hidden">
                            {p.links.demo && (
                                <a href={p.links.demo} target="_blank" rel="noopener noreferrer" className={btn.primary}>
                                    Buka aplikasi
                                    <Icon name="arrowUpRight" className="size-4" />
                                    <span className="sr-only">(membuka tab baru)</span>
                                </a>
                            )}
                            {p.links.github && (
                                <a href={p.links.github} target="_blank" rel="noopener noreferrer" className={btn.secondary}>
                                    <Icon name="github" className="size-4" />
                                    Kode di GitHub
                                    <span className="sr-only">(membuka tab baru)</span>
                                </a>
                            )}
                        </div>
                    )}
                </div>

                <details className="mt-8 rounded-xl border border-line bg-surface/60">
                    <summary className="flex cursor-pointer items-center gap-3 px-5 py-4 text-sm font-semibold text-muted transition-colors hover:text-fg sm:px-6">
                        <Icon name="layers" className="size-4 text-accent" />
                        Lihat lapisan stack
                        <Icon name="chevronDown" className="chev ml-auto size-4 transition-transform" />
                    </summary>
                    <dl className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
                        {p.layers.map((l, i) => (
                            <div key={l.name} className="bg-surface p-5">
                                <dt className={kecil}>
                                    {dua(i + 1)} · {l.name}
                                </dt>
                                <dd className="mt-3 text-sm leading-6 font-medium">{l.text}</dd>
                                {l.detail && <dd className="mt-1 text-sm leading-6 text-muted">{l.detail}</dd>}
                            </div>
                        ))}
                    </dl>
                </details>
            </div>
        </article>
    )
}
