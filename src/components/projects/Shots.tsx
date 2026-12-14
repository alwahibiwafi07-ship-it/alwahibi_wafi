import { useCallback, useState, type CSSProperties } from 'react'
import type { Project, Shot } from '../../data/profile'
import { Icon } from '../Icon'
import { Lightbox } from '../Lightbox'
import { dua } from '../ui'
import { Strip } from './Strip'

const src = (s: Shot, ukuran: 'sm' | 'lg') => `/images/proyek/${s.name}-${ukuran}.webp`

//lebar kartu mengikuti bentuk gambar, tingginya sama semua (var --strip-h)
const lebar = (rasio: number) => ({ width: `calc(var(--strip-h) * ${rasio})` }) as CSSProperties

type Props = {
    project: Project
}

//galeri screenshot proyek: digeser ke samping, klik untuk memperbesar
export function Shots({ project: p }: Props) {
    const [buka, setBuka] = useState<number | null>(null)
    const n = p.images.length
    const aktif = buka === null ? null : p.images[buka]

    const sebelum = useCallback(() => setBuka((i) => (i === null ? i : (i - 1 + n) % n)), [n])
    const sesudah = useCallback(() => setBuka((i) => (i === null ? i : (i + 1) % n)), [n])

    return (
        <>
            <Strip label={`Galeri · ${n} layar`} ariaLabel={`Galeri screenshot ${p.title}, geser ke samping`}>
                {p.images.map((s, i) => {
                    const tegak = s.h > s.w
                    return (
                        <li key={s.name} className="shrink-0 snap-start" style={lebar(s.w / s.h)}>
                            <figure>
                                <button
                                    type="button"
                                    onClick={() => setBuka(i)}
                                    className="group relative block h-(--strip-h) w-full cursor-zoom-in overflow-hidden rounded-lg border border-line bg-surface-2 transition-colors duration-300 hover:border-accent"
                                >
                                    <img
                                        src={src(s, 'lg')}
                                        srcSet={`${src(s, 'sm')} ${tegak ? 280 : 720}w, ${src(s, 'lg')} ${s.w}w`}
                                        sizes={tegak ? '(min-width: 640px) 150px, 90px' : '(min-width: 640px) 430px, 260px'}
                                        width={s.w}
                                        height={s.h}
                                        alt={s.alt}
                                        loading="lazy"
                                        decoding="async"
                                        className="size-full object-cover object-top"
                                    />
                                    <span className="absolute right-2 bottom-2 grid size-8 place-items-center rounded-md bg-bg/85 text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                                        <Icon name="expand" className="size-4" />
                                        <span className="sr-only">Perbesar</span>
                                    </span>
                                </button>
                                <figcaption className="mt-2.5 flex items-baseline gap-2 text-xs leading-5">
                                    <span className="font-mono font-medium text-accent">{dua(i + 1)}</span>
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
