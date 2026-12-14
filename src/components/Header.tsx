import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { useActiveSection } from '../hooks/useActiveSection'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { ThemeToggle } from './ThemeToggle'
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
    const latar = open ? 'border-line bg-bg' : scrolled ? 'border-line bg-bg/85 backdrop-blur-md' : 'border-transparent'

    return (
        <header className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300 print:hidden ${latar}`}>
            <div className="wrap flex h-16 items-center justify-between gap-4">
                <a href="#beranda" className="flex items-center gap-2.5 font-semibold tracking-tight">
                    <Logo />
                    <span>{profile.identity.name}</span>
                </a>

                <nav aria-label="Navigasi utama" className="hidden md:block">
                    <ul className="flex items-center gap-1">
                        {links.map((l) => (
                            <li key={l.id}>
                                <a
                                    href={`#${l.id}`}
                                    aria-current={active === l.id ? 'true' : undefined}
                                    className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors ${
                                        active === l.id ? 'bg-surface-2 text-fg' : 'text-muted hover:text-fg'
                                    }`}
                                >
                                    {l.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-2">
                    <ThemeToggle />
                    <a href="#kontak" className={`${btn.small} max-sm:hidden`}>
                        Hubungi saya
                    </a>
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-expanded={open}
                        aria-controls="menu-hp"
                        className="grid size-10 place-items-center rounded-full border border-line text-fg md:hidden"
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
                                    className="block rounded-xl px-3 py-3 text-base font-medium hover:bg-surface-2"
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
