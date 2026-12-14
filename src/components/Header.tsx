import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { btn } from './ui'

const links = [
    { id: 'proyek', label: 'Proyek' },
    { id: 'keahlian', label: 'Keahlian' },
    { id: 'pengalaman', label: 'Pengalaman' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'kontak', label: 'Kontak' },
]

export function Header() {
    const [scrolled, setScrolled] = useState(false)
    const [open, setOpen] = useState(false)
    //"beranda" ikut diamati supaya tanda menu hilang saat kembali ke atas
    const active = useActiveSection(['beranda', ...links.map((l) => l.id)])

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8)
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    //menu hp bisa ditutup dengan tombol Esc
    useEffect(() => {
        if (!open) return
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setOpen(false)
        }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [open])

    //menu hp terbuka = latar padat, sudah discroll = latar agak tembus + blur
    const latar = open ? 'border-line bg-bg' : scrolled ? 'border-line bg-bg/70 backdrop-blur-xl' : 'border-transparent'

    return (
        <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 print:hidden ${latar}`}>
            <div className="wrap flex h-16 items-center justify-between gap-4">
                <a href="#beranda" className="flex items-center gap-3">
                    <Logo />
                    <span className="font-display text-xl">{profile.identity.name}</span>
                </a>

                <nav aria-label="Navigasi utama" className="hidden md:block">
                    <ul className="flex items-center gap-1">
                        {links.map((l) => (
                            <li key={l.id}>
                                <a
                                    href={`#${l.id}`}
                                    aria-current={active === l.id ? 'true' : undefined}
                                    className={`relative px-3.5 py-2 text-sm font-medium transition-colors ${
                                        active === l.id ? 'text-fg' : 'text-muted hover:text-fg'
                                    }`}
                                >
                                    {l.label}
                                    {active === l.id && (
                                        <span
                                            aria-hidden="true"
                                            className="absolute bottom-0 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent shadow-[0_0_8px_2px_rgb(var(--lamp)/0.7)]"
                                        />
                                    )}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-2">
                    <a href="#kontak" className={`${btn.small} max-sm:hidden`}>
                        Hubungi saya
                    </a>
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-controls="menu-hp"
                        className="grid size-10 place-items-center rounded-full border border-line-strong text-fg md:hidden"
                    >
                        <Icon name={open ? 'close' : 'menu'} />
                        <span className="sr-only">{open ? 'Tutup menu' : 'Buka menu'}</span>
                    </button>
                </div>
            </div>

            {open && (
                <nav id="menu-hp" aria-label="Menu" className="border-t border-line md:hidden">
                    <ul className="wrap flex flex-col py-3">
                        {links.map((l) => (
                            <li key={l.id}>
                                <a
                                    href={`#${l.id}`}
                                    onClick={() => setOpen(false)}
                                    className="font-display block rounded-xl px-3 py-2.5 text-3xl hover:text-accent"
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>
            )}
        </header>
    )
}
