import { useEffect, useRef } from 'react'
import { Icon } from './Icon'

type Props = {
    open: boolean
    onClose: () => void
    src: string
    alt: string
    width: number
    height: number
    //keterangan di bawah gambar, misalnya "02 / 10 · Kasir"
    caption?: string
    //kalau diisi, muncul tombol & tombol panah keyboard untuk pindah gambar
    onPrev?: () => void
    onNext?: () => void
}

const tombol =
    'grid size-11 place-items-center rounded-full border border-line-strong bg-surface/80 text-fg backdrop-blur transition hover:border-accent/60 hover:text-accent'

//tampilkan gambar besar di atas halaman. pakai <dialog> bawaan browser,
//jadi tombol Esc & fokus keyboard sudah diurus browser
export function Lightbox({ open, onClose, src, alt, width, height, caption, onPrev, onNext }: Props) {
    const ref = useRef<HTMLDialogElement>(null)
    const tutup = useRef<HTMLButtonElement>(null)

    useEffect(() => {
        const d = ref.current
        if (!d) return
        if (open && !d.open) {
            d.showModal()
            //fokus langsung ke tombol tutup, bukan tombol panah
            tutup.current?.focus()
        }
        if (!open && d.open) d.close()
    }, [open])

    //panah kiri/kanan untuk pindah gambar
    useEffect(() => {
        if (!open || (!onPrev && !onNext)) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'ArrowLeft') onPrev?.()
            if (e.key === 'ArrowRight') onNext?.()
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open, onPrev, onNext])

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            //klik di area gelap = tutup
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
            aria-label={alt}
            className="m-auto max-w-[min(94vw,1440px)] overflow-visible bg-transparent p-0 text-fg"
        >
            <figure>
                <img
                    src={src}
                    alt={alt}
                    width={width}
                    height={height}
                    className="max-h-[72vh] w-auto rounded-xl object-contain shadow-[0_0_80px_-20px_rgb(var(--lamp)/0.45)]"
                />
                {caption && (
                    <figcaption className="mt-4 text-center font-mono text-xs tracking-[0.2em] text-muted uppercase">
                        {caption}
                    </figcaption>
                )}
            </figure>

            {(onPrev || onNext) && (
                <div className="mt-4 flex justify-center gap-3">
                    <button type="button" onClick={onPrev} className={tombol}>
                        <Icon name="arrowLeft" className="size-4" />
                        <span className="sr-only">Gambar sebelumnya</span>
                    </button>
                    <button type="button" onClick={onNext} className={tombol}>
                        <Icon name="arrowRight" className="size-4" />
                        <span className="sr-only">Gambar berikutnya</span>
                    </button>
                </div>
            )}

            <button type="button" ref={tutup} onClick={onClose} className={`absolute -top-5 -right-3 ${tombol}`}>
                <Icon name="close" />
                <span className="sr-only">Tutup gambar</span>
            </button>
        </dialog>
    )
}
