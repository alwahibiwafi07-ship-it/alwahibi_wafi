import { useEffect, useState } from 'react'
import { profile, type Contact as ContactItem } from '../data/profile'
import { Icon, type IconName } from './Icon'
import { btn } from './ui'

const icons: Record<ContactItem['id'], IconName> = {
    email: 'mail',
    linkedin: 'linkedin',
    github: 'github',
}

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
        <section id="kontak" aria-labelledby="kontak-judul" className="scroll-mt-16 py-20 sm:py-28">
            <div className="wrap">
                <div className="reveal relative isolate overflow-hidden rounded-4xl border border-line bg-surface px-6 py-12 sm:px-12 sm:py-16">
                    <div aria-hidden="true" className="glow absolute -top-48 -right-40 -z-10 size-144" />

                    <p className="font-mono text-sm text-accent">
                        05 <span className="text-muted">/ Kontak</span>
                    </p>
                    <h2 id="kontak-judul" className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                        Mari bekerja sama
                    </h2>
                    <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
                        {identity.openTo} Cara tercepat menghubungi saya adalah lewat email.
                    </p>

                    <div className="mt-9 flex flex-wrap gap-3 print:hidden">
                        <a href={email.href} className={btn.primary}>
                            <Icon name="mail" className="size-4" />
                            Kirim email
                        </a>
                        <CopyEmail email={email.text} />
                    </div>

                    {/* satu baris per kontak, supaya alamat panjang tetap terbaca utuh */}
                    <ul className="mt-12 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-bg">
                        {contacts.map((c) => {
                            const luar = c.id !== 'email'
                            return (
                                <li key={c.id}>
                                    <a
                                        href={c.href}
                                        target={luar ? '_blank' : undefined}
                                        rel={luar ? 'noopener noreferrer' : undefined}
                                        className="group flex items-center gap-4 p-4 transition-colors hover:bg-surface-2 sm:px-6"
                                    >
                                        <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-line bg-surface">
                                            <Icon name={icons[c.id]} className="size-5" />
                                        </span>
                                        <span className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:gap-6">
                                            <span className="text-sm text-muted sm:w-20">{c.label}</span>
                                            <span className="font-medium wrap-anywhere">{c.text}</span>
                                        </span>
                                        <Icon
                                            name="arrowUpRight"
                                            className="ml-auto size-4 shrink-0 text-muted transition-colors group-hover:text-accent"
                                        />
                                        {luar && <span className="sr-only">(membuka tab baru)</span>}
                                    </a>
                                </li>
                            )
                        })}
                    </ul>

                    <p className="mt-8 flex items-center gap-2 text-muted">
                        <Icon name="pin" className="size-4" />
                        Domisili: {identity.location}
                    </p>
                </div>
            </div>
        </section>
    )
}
