import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Icon } from '../Icon'

type Props = {
    //nama untuk pembaca layar
    ariaLabel: string
    children: ReactNode
}

const panah =
    'absolute top-[calc(var(--strip-h)/2)] z-10 hidden size-9 -translate-y-1/2 place-items-center rounded-lg border border-line-strong bg-bg/85 text-fg backdrop-blur-md transition duration-200 hover:border-accent sm:grid disabled:pointer-events-none disabled:opacity-0'

//deretan gambar yang digeser ke samping (seperti rol film),
//tombol panah di kedua ujung dan garis posisi tipis di bawahnya
export function Strip({ ariaLabel, children }: Props) {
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
        <div className="relative shrink-0">
            <button type="button" onClick={() => geser(-1)} disabled={ujung.awal} className={`${panah} left-2`}>
                <Icon name="arrowLeft" className="size-4" />
                <span className="sr-only">Geser ke kiri</span>
            </button>
            <button type="button" onClick={() => geser(1)} disabled={ujung.akhir} className={`${panah} right-2`}>
                <Icon name="arrowRight" className="size-4" />
                <span className="sr-only">Geser ke kanan</span>
            </button>

            <ul
                ref={rol}
                tabIndex={0}
                aria-label={ariaLabel}
                className="strip flex snap-x snap-mandatory gap-2.5 overflow-x-auto overscroll-x-contain sm:gap-3"
            >
                {children}
            </ul>

            <div aria-hidden="true" className="relative mt-2.5 h-px overflow-hidden bg-line">
                <span
                    ref={jempol}
                    className="absolute inset-y-0 left-0 w-1/4 bg-accent transition-transform duration-150"
                />
            </div>
        </div>
    )
}
