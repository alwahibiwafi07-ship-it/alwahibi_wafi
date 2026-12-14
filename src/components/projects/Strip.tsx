import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../Icon'
import { kecil } from '../ui'

type Props = {
    //teks kecil di kiri atas, misalnya "Galeri · 10 layar"
    label: string
    //nama untuk pembaca layar
    ariaLabel: string
    children: ReactNode
}

const panah =
    'grid size-10 place-items-center rounded-full border border-line-strong text-fg transition duration-300 hover:border-accent/60 hover:text-accent disabled:pointer-events-none disabled:opacity-30'

//deretan kartu yang digeser ke samping (seperti rol film),
//lengkap dengan tombol panah dan garis posisi di bawahnya
export function Strip({ label, ariaLabel, children }: Props) {
    const rol = useRef<HTMLUListElement>(null)
    const jempol = useRef<HTMLSpanElement>(null)
    const [ujung, setUjung] = useState({ awal: true, akhir: false })

    useEffect(() => {
        const el = rol.current
        if (!el) return

        //garis posisi diubah langsung lewat style, supaya tidak render ulang tiap scroll
        const perbarui = () => {
            const maks = el.scrollWidth - el.clientWidth
            const lebar = el.scrollWidth > 0 ? el.clientWidth / el.scrollWidth : 1
            if (jempol.current) {
                jempol.current.style.width = `${lebar * 100}%`
                jempol.current.style.transform = `translateX(${(el.scrollLeft / el.clientWidth) * 100}%)`
            }
            const awal = el.scrollLeft < 4
            const akhir = el.scrollLeft > maks - 4
            setUjung((u) => (u.awal === awal && u.akhir === akhir ? u : { awal, akhir }))
        }

        perbarui()
        el.addEventListener('scroll', perbarui, { passive: true })
        const ro = new ResizeObserver(perbarui)
        ro.observe(el)
        return () => {
            el.removeEventListener('scroll', perbarui)
            ro.disconnect()
        }
    }, [])

    function geser(arah: 1 | -1) {
        const el = rol.current
        if (!el) return
        const pelan = !matchMedia('(prefers-reduced-motion: reduce)').matches
        el.scrollBy({ left: arah * el.clientWidth * 0.7, behavior: pelan ? 'smooth' : 'auto' })
    }

    return (
        <div>
            <div className="wrap flex items-center justify-between gap-4">
                <p className={kecil}>{label}</p>
                <div className="flex items-center gap-4">
                    <p className={`${kecil} flex items-center gap-2`} aria-hidden="true">
                        <span className="sm:hidden">Geser</span>
                        <span className="hidden sm:inline">Geser untuk melihat</span>
                        <Icon name="arrowRight" className="size-3.5" />
                    </p>
                    <div className="hidden gap-2 sm:flex">
                        <button type="button" onClick={() => geser(-1)} disabled={ujung.awal} className={panah}>
                            <Icon name="arrowLeft" className="size-4" />
                            <span className="sr-only">Geser ke kiri</span>
                        </button>
                        <button type="button" onClick={() => geser(1)} disabled={ujung.akhir} className={panah}>
                            <Icon name="arrowRight" className="size-4" />
                            <span className="sr-only">Geser ke kanan</span>
                        </button>
                    </div>
                </div>
            </div>

            <ul
                ref={rol}
                tabIndex={0}
                aria-label={ariaLabel}
                className="strip mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pt-1 pb-3 sm:gap-6"
            >
                {children}
            </ul>

            <div className="wrap mt-5">
                <div aria-hidden="true" className="relative h-px overflow-hidden bg-line">
                    <span
                        ref={jempol}
                        className="absolute inset-y-0 left-0 w-1/4 bg-linear-to-r from-accent/40 via-accent to-accent/40 transition-transform duration-150"
                    />
                </div>
            </div>
        </div>
    )
}
