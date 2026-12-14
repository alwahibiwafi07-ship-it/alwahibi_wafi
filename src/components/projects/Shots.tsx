import { useCallback, useState, type CSSProperties } from 'react'
import type { Project, Shot } from '../../data/profile'
import { Icon } from '../Icon'
import { Lightbox } from '../Lightbox'
import { dua } from '../ui'
import { Strip } from './Strip'

const src = (s: Shot, ukuran: 'sm' | 'lg') => `/images/proyek/${s.name}-${ukuran}.webp`

//lebar kartu mengikuti bentuk gambar, tingginya sama semua (var --strip-h)
const lebar = (rasio: number) => ({ width: `calc(var(--strip-h) * ${rasio})` }) as CSSProperties

//kartu pembuka galeri: nama proyek ditulis berdiri
function TitleCard({ nomor, title, period }: { nomor: string; title: string; period: string }) {
    return (
        <li aria-hidden="true" className="shrink-0 snap-start" style={lebar(0.6)}>
            <div className="relative flex h-(--strip-h) flex-col justify-between overflow-hidden rounded-xl border border-line bg-surface p-4 sm:p-5">
                <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(ellipse_at_50%_100%,rgb(var(--lamp)/0.28),transparent_70%)]" />
                <p className="relative font-mono text-[10px] tracking-[0.2em] text-faint uppercase">Proyek {nomor}</p>
                <p className="vertical font-display molten relative self-end text-4xl leading-none sm:text-6xl">{title}</p>
                <p className="relative font-mono text-[10px] tracking-[0.2em] text-muted uppercase">{period}</p>
            </div>
        </li>
    )
}

type Props = {
    project: Project
    nomor: string
}

//galeri screenshot proyek: digeser ke samping, klik untuk memperbesar
export function Shots({ project: p, nomor }: Props) {
    const [buka, setBuka] = useState<number | null>(null)
    const n = p.images.length
    const aktif = buka === null ? null : p.images[buka]

    const sebelum = useCallback(() => setBuka((i) => (i === null ? i : (i - 1 + n) % n)), [n])
    const sesudah = useCallback(() => setBuka((i) => (i === null ? i : (i + 1) % n)), [n])

    return (
        <>
            <Strip label={`Galeri · ${n} layar`} ariaLabel={`Galeri screenshot ${p.title}, geser ke samping`}>
                <TitleCard nomor={nomor} title={p.title} period={p.period} />
                {p.images.map((s, i) => {
                    const tegak = s.h > s.w
                    return (
                        <li key={s.name} className="shrink-0 snap-start" style={lebar(s.w / s.h)}>
                            <figure>
                                <button
                                    type="button"
                                    onClick={() => setBuka(i)}
                                    className="group relative block h-(--strip-h) w-full cursor-zoom-in overflow-hidden rounded-xl border border-line bg-surface-2 transition duration-500 hover:border-accent/50"
                                >
                                    <img
                                        src={src(s, 'lg')}
                                        srcSet={`${src(s, 'sm')} ${tegak ? 280 : 720}w, ${src(s, 'lg')} ${s.w}w`}
                                        sizes={tegak ? '(min-width: 640px) 240px, 130px' : '(min-width: 640px) 700px, 360px'}
                                        width={s.w}
                                        height={s.h}
                                        alt={s.alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="size-full object-cover object-top transition duration-700 group-hover:scale-[1.03]"
                                    />
                                    <span className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                                    <span className="absolute right-3 bottom-3 grid size-9 place-items-center rounded-full bg-black/70 text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                                        <Icon name="expand" className="size-4" />
                                        <span className="sr-only">Perbesar</span>
                                    </span>
                                </button>
                                <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5 font-mono text-[10px] tracking-[0.18em] uppercase sm:text-[11px]">
                                    <span className="text-accent">No. {dua(i + 1)}</span>
                                    <span className="text-muted">{s.label}</span>
                                </figcaption>
                            </figure>
                        </li>
                    )
                })}
            </Strip>

            {aktif && buka !== null && (
                <Lightbox
                    open
                    onClose={() => setBuka(null)}
                    src={src(aktif, 'lg')}
                    alt={aktif.alt}
                    width={aktif.w}
                    height={aktif.h}
                    caption={`${dua(buka + 1)} / ${dua(n)} · ${aktif.label}`}
                    onPrev={n > 1 ? sebelum : undefined}
                    onNext={n > 1 ? sesudah : undefined}
                />
            )}
        </>
    )
}
