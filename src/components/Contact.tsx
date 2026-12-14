import { useEffect, useState } from 'react'
import { profile } from '../data/profile'
import { Icon } from './Icon'
import { ikonKontak } from './kontak'
import { btn, kecil } from './ui'

//salin email ke clipboard, kalau gagal beri tahu (jangan diam saja)
function CopyEmail({ email }: { email: string }) {
    const [status, setStatus] = useState<'diam' | 'tersalin' | 'gagal'>('diam')

    useEffect(() => {
        if (status === 'diam') return
        const t = setTimeout(() => setStatus('diam'), 2500)
        return () => clearTimeout(t)
    }, [status])

    async function salin() {
        try {
            await navigator.clipboard.writeText(email)
            setStatus('tersalin')
        } catch {
            setStatus('gagal')
        }
    }

    const teks = status === 'tersalin' ? 'Email tersalin' : status === 'gagal' ? 'Gagal menyalin' : 'Salin email'

    return (
        <button type="button" onClick={salin} className={btn.secondary}>
            <Icon name={status === 'tersalin' ? 'check' : 'copy'} className="size-4" />
            <span aria-live="polite">{teks}</span>
        </button>
    )
}

export function Contact() {
    const { identity, contacts } = profile
    const email = contacts.find((c) => c.id === 'email')!

    return (
        <section id="kontak" aria-labelledby="kontak-judul" className="relative isolate scroll-mt-16 overflow-hidden pt-24 pb-20 sm:pt-36 sm:pb-28">
            {/* cahaya biru lembut di belakang judul */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_50%_40%_at_50%_22%,rgb(var(--glow)/0.2),transparent_70%)]"
            />

            <div className="wrap">
                <div className="reveal mx-auto max-w-3xl text-center">
                    <p className="flex items-center justify-center gap-3 font-mono text-xs font-medium tracking-[0.22em] text-faint uppercase">
                        <span className="text-accent">05</span>
                        <span aria-hidden="true" className="h-px w-10 bg-accent/60" />
                        Kontak
                    </p>
                    <h2 id="kontak-judul" className="font-display mt-5 text-6xl leading-[0.92] sm:text-8xl">
                        Mari <span className="text-accent">bekerja sama.</span>
                    </h2>
                    <p className="mx-auto mt-7 max-w-xl text-lg leading-8 text-muted">
                        {identity.openTo} Cara tercepat menghubungi saya adalah lewat email.
                    </p>
                    <div className="mt-10 flex flex-wrap justify-center gap-3 print:hidden">
                        <a href={email.href} className={btn.primary}>
                            <Icon name="mail" className="size-4" />
                            Kirim email
                        </a>
                        <CopyEmail email={email.text} />
                    </div>
                </div>

                {/* satu baris per kontak, supaya alamat panjang tetap terbaca utuh */}
                <ul className="reveal mx-auto mt-16 max-w-4xl border-t border-line">
                    {contacts.map((c) => {
                        const luar = c.id !== 'email'
                        return (
                            <li key={c.id} className="border-b border-line">
                                <a
                                    href={c.href}
                                    target={luar ? '_blank' : undefined}
                                    rel={luar ? 'noopener noreferrer' : undefined}
                                    className="group flex items-center gap-4 py-4 transition-colors hover:bg-surface/60 sm:gap-6 sm:px-3"
                                >
                                    <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-muted transition duration-300 group-hover:border-accent group-hover:text-fg">
                                        <Icon name={ikonKontak[c.id]} className="size-[18px]" />
                                    </span>
                                    <span className="flex min-w-0 flex-col sm:flex-row sm:items-baseline sm:gap-6">
                                        <span className={`${kecil} sm:w-28`}>{c.label}</span>
                                        <span className="text-lg font-semibold wrap-anywhere transition-colors duration-300 group-hover:text-accent-ink sm:text-xl">
                                            {c.text}
                                        </span>
                                    </span>
                                    <Icon
                                        name="arrowUpRight"
                                        className="ml-auto size-5 shrink-0 text-faint transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                                    />
                                    {luar && <span className="sr-only">(membuka tab baru)</span>}
                                </a>
                            </li>
                        )
                    })}
                </ul>

                <p className="mt-10 flex items-center justify-center gap-2 text-muted">
                    <Icon name="pin" className="size-4 text-accent" />
                    Domisili: {identity.location}
                </p>
            </div>
        </section>
    )
}
