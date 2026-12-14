import { useEffect, useRef } from 'react'
import { Icon } from './Icon'

type Props = {
    open: boolean
    onClose: () => void
    src: string
    alt: string
    width: number
    height: number
}

//tampilkan gambar besar di atas halaman. pakai <dialog> bawaan browser,
//jadi tombol Esc & fokus keyboard sudah diurus browser
export function Lightbox({ open, onClose, src, alt, width, height }: Props) {
    const ref = useRef<HTMLDialogElement>(null)

    useEffect(() => {
        const d = ref.current
        if (!d) return
        if (open && !d.open) d.showModal()
        if (!open && d.open) d.close()
    }, [open])

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            //klik di area gelap = tutup
            onClick={(e) => {
                if (e.target === e.currentTarget) onClose()
            }}
            aria-label={alt}
            className="m-auto max-w-[min(94vw,1380px)] overflow-visible bg-transparent p-0"
        >
            <img
                src={src}
                alt={alt}
                width={width}
                height={height}
                loading="lazy"
                className="max-h-[88vh] w-auto rounded-xl object-contain shadow-2xl"
            />
            <button
                type="button"
                onClick={onClose}
                autoFocus
                className="absolute -top-4 -right-3 grid size-10 place-items-center rounded-full border border-line bg-surface text-fg shadow-lg"
            >
                <Icon name="close" />
                <span className="sr-only">Tutup gambar</span>
            </button>
        </dialog>
    )
}
