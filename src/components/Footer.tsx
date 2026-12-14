import { profile } from '../data/profile'
import { Icon } from './Icon'
import { Logo } from './Logo'

export function Footer() {
    return (
        <footer className="overflow-hidden border-t border-line pt-10">
            <div className="wrap flex flex-col gap-4 text-sm text-faint sm:flex-row sm:items-center sm:justify-between">
                <p className="flex items-center gap-3">
                    <Logo className="size-7 shrink-0" />
                    <span>
                        © 2026 <span className="text-muted">{profile.identity.name}</span>. Dibangun dengan React,
                        TypeScript, dan Tailwind CSS.
                    </span>
                </p>
                <a
                    href="#beranda"
                    className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.2em] uppercase transition-colors hover:text-accent print:hidden"
                >
                    Kembali ke atas
                    <Icon name="arrowUp" className="size-4" />
                </a>
            </div>

            {/* nama raksasa di paling bawah, naik dari tepi layar saat halaman habis discroll.
                hanya hiasan, nama sudah ada di atas jadi disembunyikan dari pembaca layar */}
            <div aria-hidden="true" data-reveal="mask" className="mt-8 select-none sm:mt-12 print:hidden">
                <span className="nama-raksasa block">{profile.identity.name}</span>
            </div>
        </footer>
    )
}
