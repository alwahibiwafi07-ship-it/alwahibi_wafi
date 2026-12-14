import type { Project } from '../../data/profile'
import { Icon } from '../Icon'
import { SkillLogo } from '../SkillLogo'
import { dua, kecil, urut } from '../ui'
import { ProjectTabs } from './ProjectTabs'
import { Shots } from './Shots'

type Props = {
    project: Project
    index: number
}

//status selalu pakai teks, bukan warna saja
function Status({ live }: { live: boolean }) {
    if (live) {
        return (
            <span className="inline-flex items-center gap-1.5 rounded-md bg-ok-soft px-2 py-0.5 font-sans text-[11px] font-semibold tracking-normal text-ok-ink normal-case">
                <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                Online
            </span>
        )
    }
    return (
        <span className="inline-flex items-center rounded-md border border-line-strong px-2 py-0.5 font-sans text-[11px] font-semibold tracking-normal text-muted normal-case">
            Belum online
        </span>
    )
}

const tautan =
    'inline-flex h-8 items-center justify-center gap-1.5 rounded-md px-2.5 text-xs font-semibold whitespace-nowrap transition-colors duration-200 max-sm:w-8 max-sm:px-0'

function Links({ p }: { p: Project }) {
    if (!p.links.demo && !p.links.github) return null
    return (
        <div className="flex shrink-0 gap-2 print:hidden">
            {p.links.demo && (
                <a
                    href={p.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${tautan} bg-accent-strong text-accent-fg hover:bg-accent-hover`}
                >
                    <Icon name="arrowUpRight" className="size-4" />
                    <span className="max-sm:sr-only">Buka aplikasi</span>
                    <span className="sr-only"> {p.title} (membuka tab baru)</span>
                </a>
            )}
            {p.links.github && (
                <a
                    href={p.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${tautan} border border-line-strong text-fg hover:border-accent`}
                >
                    <Icon name="github" className="size-4" />
                    <span className="max-sm:sr-only">Kode</span>
                    <span className="sr-only"> {p.title} di GitHub (membuka tab baru)</span>
                </a>
            )}
        </div>
    )
}

//satu proyek = satu kartu setinggi layar: judul, galeri, penjelasan (tab), dan tech stack
//semuanya terlihat tanpa perlu scroll. di layar yang cukup tinggi kartunya menempel
//di atas, lalu kartu proyek berikutnya naik menumpuk di atasnya (lihat .proj-kartu di index.css)
export function ProjectCard({ project: p, index }: Props) {
    const nomor = dua(index + 1)

    return (
        <article
            aria-labelledby={`${p.id}-judul`}
            data-reveal="up"
            className="proj-kartu flex flex-col overflow-hidden rounded-2xl border border-line bg-surface p-(--kartu-pad) shadow-[0_-24px_60px_-28px_rgb(0_0_0/0.85)]"
        >
            <div className="flex min-h-0 flex-1 flex-col gap-3 sm:gap-4">
                <header className="flex shrink-0 items-start gap-3 sm:gap-5">
                    <div data-reveal="mask" className="shrink-0">
                        <p
                            aria-hidden="true"
                            className="font-display text-[3.25rem] leading-[0.82] text-accent-strong sm:text-7xl sm:pendek:text-6xl"
                        >
                            {nomor}
                        </p>
                    </div>
                    <div className="min-w-0 flex-1">
                        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] tracking-[0.14em] text-faint uppercase">
                            <span>{p.period}</span>
                            {p.context && (
                                <span className="max-md:hidden">
                                    <span aria-hidden="true">· </span>
                                    {p.context}
                                </span>
                            )}
                            <Status live={p.live} />
                        </p>
                        <h3 id={`${p.id}-judul`} data-reveal="mask" className="mt-1.5">
                            <span
                                className="font-display block text-3xl leading-none sm:text-4xl lg:text-[2.75rem] lg:pendek:text-[2.25rem]"
                                style={urut(1)}
                            >
                                {p.title}
                            </span>
                        </h3>
                        <p className="mt-1.5 text-sm text-muted sm:text-base">{p.description}.</p>
                    </div>
                    <Links p={p} />
                </header>

                <Shots project={p} />

                <div className="flex min-h-0 flex-1 flex-col gap-3 lg:grid lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-8">
                    <ProjectTabs project={p} />

                    <div className="shrink-0 lg:border-l lg:border-line lg:pl-8">
                        <p className={kecil}>Tech stack</p>
                        {/* di hp cukup satu baris yang bisa digeser, di layar lebar boleh beberapa baris */}
                        <ul className="mt-2 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] lg:flex-wrap lg:overflow-visible">
                            {p.tech.map((t) => (
                                <li
                                    key={t}
                                    className="flex shrink-0 items-center gap-1.5 rounded-md border border-line bg-bg/60 py-1 pr-2.5 pl-1.5 text-xs whitespace-nowrap text-fg/90"
                                >
                                    <SkillLogo name={t} className="size-3.5" />
                                    {t}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </article>
    )
}
