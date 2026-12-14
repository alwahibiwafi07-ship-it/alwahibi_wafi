import type { ReactNode } from 'react'
import type { Project } from '../../data/profile'
import { Icon } from '../Icon'
import { btn, kecil, splitCode, tag } from '../ui'
import { BotFlow } from './BotFlow'
import { Gallery } from './Gallery'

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

function Point({ label, children }: { label: string; children: ReactNode }) {
    return (
        <div>
            <dt className={kecil}>{label}</dt>
            <dd className="mt-1.5 leading-7">{children}</dd>
        </div>
    )
}

//status selalu pakai teks, bukan warna saja
function Status({ live }: { live: boolean }) {
    if (live) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-ok-soft px-2.5 py-0.5 font-sans text-xs font-semibold text-ok-ink">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                Online
            </span>
        )
    }
    return (
        <span className="inline-flex items-center rounded-full border border-line bg-surface-2 px-2.5 py-0.5 font-sans text-xs font-semibold text-muted">
            Belum online
        </span>
    )
}

export function ProjectCard({ project: p, index }: Props) {
    //kartu ganjil: gambar di kanan, supaya tidak monoton
    const flip = index % 2 === 1
    const nomor = String(index + 1).padStart(2, '0')

    return (
        <article aria-labelledby={`${p.id}-judul`} className="reveal overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="grid lg:grid-cols-2">
                <div
                    className={`border-b border-line bg-surface-2 p-4 sm:p-6 lg:border-b-0 lg:p-8 ${
                        flip ? 'lg:order-2 lg:border-l' : 'lg:border-r'
                    }`}
                >
                    {p.images.length > 0 ? <Gallery title={p.title} images={p.images} /> : <BotFlow steps={p.flow} />}
                </div>

                <div className="flex flex-col p-6 sm:p-8 lg:p-10">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm text-muted">
                        <span className="text-accent">{nomor}</span>
                        <span aria-hidden="true">/</span>
                        <span>{p.period}</span>
                        <Status live={p.live} />
                    </div>

                    <h3 id={`${p.id}-judul`} className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                        {p.title}
                    </h3>
                    <p className="mt-2 text-lg leading-7 text-muted">
                        {p.description}.{p.context && ` ${p.context}.`}
                    </p>

                    <dl className="mt-7 space-y-5">
                        <Point label="Masalah">{p.problem}</Point>
                        <Point label="Solusi">
                            {p.solution}
                            {p.solutionPoints.length > 0 && (
                                <ul className="mt-3 space-y-2">
                                    {p.solutionPoints.map((s) => (
                                        <li key={s} className="flex gap-3 text-[15px] leading-6">
                                            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                                            <span>
                                                <WithCode text={s} />
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </Point>
                        <Point label="Hasil">{p.result}</Point>
                    </dl>

                    <div className="mt-7">
                        <p className={kecil}>Tech stack</p>
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                            {p.tech.map((t) => (
                                <li key={t} className={tag}>
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>

                    {(p.links.demo || p.links.github) && (
                        <div className="mt-8 flex flex-wrap gap-3 pt-1 print:hidden">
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
            </div>

            <details className="border-t border-line">
                <summary className="flex cursor-pointer items-center gap-2.5 px-6 py-4 text-sm font-semibold text-muted transition-colors hover:text-fg sm:px-8 lg:px-10">
                    <Icon name="layers" className="size-4 text-accent" />
                    Lihat lapisan stack
                    <Icon name="chevronDown" className="chev ml-auto size-4 transition-transform" />
                </summary>
                <div className="px-6 pb-6 sm:px-8 lg:px-10 lg:pb-8">
                    <dl className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-5">
                        {p.layers.map((l, i) => (
                            <div key={l.name} className="bg-surface-2 p-4">
                                <dt className={kecil}>
                                    {i + 1}. {l.name}
                                </dt>
                                <dd className="mt-2 text-sm leading-6 font-medium">{l.text}</dd>
                                {l.detail && <dd className="mt-1 text-sm leading-6 text-muted">{l.detail}</dd>}
                            </div>
                        ))}
                    </dl>
                </div>
            </details>
        </article>
    )
}
