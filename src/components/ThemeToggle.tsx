import { useEffect, useState } from 'react'
import { Icon } from './Icon'

//tombol ganti tema terang/gelap, pilihan disimpan di localStorage
export function ThemeToggle() {
    //null = belum tahu (saat html dibuat di server)
    const [gelap, setGelap] = useState<boolean | null>(null)

    useEffect(() => {
        setGelap(document.documentElement.classList.contains('dark'))
    }, [])

    function ganti() {
        const next = !document.documentElement.classList.contains('dark')
        document.documentElement.classList.toggle('dark', next)
        try {
            localStorage.setItem('tema', next ? 'gelap' : 'terang')
        } catch {
            //mode privat bisa menolak localStorage, tema tetap berganti
        }
        setGelap(next)
    }

    const label = gelap === null ? 'Ganti tema' : gelap ? 'Pakai tema terang' : 'Pakai tema gelap'

    return (
        <button
            type="button"
            onClick={ganti}
            aria-label={label}
            title={label}
            className="grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:bg-surface-2 hover:text-fg print:hidden"
        >
            {/* ikon dipilih lewat css, jadi langsung benar sebelum js jalan */}
            <Icon name="moon" className="size-[18px] dark:hidden" />
            <Icon name="sun" className="hidden size-[18px] dark:block" />
        </button>
    )
}
