import { profile } from '../data/profile'
import { Icon } from './Icon'
import { ikonKontak } from './kontak'
import { Merek } from './Logo'
import { menu } from './menu'

const judulKolom = 'text-sm font-semibold text-fg'
const tautan = 'text-sm text-muted transition-colors duration-200 hover:text-fg'

//kaki halaman: identitas singkat, menu, dan kontak, lalu baris hak cipta
export function Footer() {
    const { identity, contacts } = profile

    return (
        <footer className="relative isolate overflow-hidden border-t border-line bg-surface/40">
            {/* garis cahaya di tepi atas & sinar lembut di belakang isi */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgb(var(--glow)/0.8),transparent)]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_80%_at_50%_0%,rgb(var(--glow)/0.12),transparent_70%)]"
            />

            <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 sm:py-16 lg:grid-cols-[1.5fr_1fr_1.2fr] lg:gap-16">
                <div className="col-span-2 lg:col-span-1">
                    <a href="#beranda" aria-label={`${identity.name}, kembali ke atas`} className="inline-block">
                        <Merek susunan="tumpuk" />
                    </a>
                    <p className="mt-6 max-w-sm text-sm leading-6 text-muted">{identity.summary}</p>
                    <p className="mt-4 flex items-center gap-2 text-sm text-muted">
                        <Icon name="pin" className="size-4 text-accent" />
                        {identity.location}
                    </p>
                </div>

                <nav aria-label="Menu kaki halaman">
                    <p className={judulKolom}>Menu</p>
                    <ul className="mt-5 space-y-3">
                        {menu.map((m) => (
                            <li key={m.id}>
                                <a href={`#${m.id}`} className={tautan}>
                                    {m.label}
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div>
                    <p className={judulKolom}>Terhubung</p>
                    <ul className="mt-5 space-y-3">
                        {contacts.map((c) => {
                            const luar = c.id !== 'email'
                            return (
                                <li key={c.id}>
                                    <a
                                        href={c.href}
                                        target={luar ? '_blank' : undefined}
                                        rel={luar ? 'noopener noreferrer' : undefined}
                                        className={`group inline-flex items-center gap-3 ${tautan}`}
                                    >
                                        <span className="grid size-8 shrink-0 place-items-center rounded-lg border border-line-strong bg-bg/60 transition-colors duration-200 group-hover:border-accent group-hover:text-accent">
                                            <Icon name={ikonKontak[c.id]} className="size-4" />
                                        </span>
                                        {c.label}
                                        {luar && <span className="sr-only">(membuka tab baru)</span>}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>
                </div>
            </div>

            <div className="border-t border-line">
                <div className="wrap flex flex-col gap-3 py-6 text-xs text-faint sm:flex-row sm:items-center sm:justify-between">
                    <p>
                        © 2026 {identity.name}. Dibangun dengan React, TypeScript, dan Tailwind CSS.
                    </p>
                    <a
                        href="#beranda"
                        className="inline-flex items-center gap-1.5 font-medium whitespace-nowrap transition-colors hover:text-accent print:hidden"
                    >
                        Kembali ke atas
                        <Icon name="arrowUp" className="size-3.5" />
                    </a>
                </div>
            </div>
        </footer>
    )
}
