import { profile } from '../data/profile'
import { Icon } from './Icon'
import { btn, delay } from './ui'

export function Hero() {
    const { identity, contacts, highlights } = profile
    const email = contacts.find((c) => c.id === 'email')!
    const sosial = contacts.filter((c) => c.id !== 'email')
    const { photo } = identity

    return (
        <section id="beranda" aria-labelledby="judul-utama" className="relative isolate overflow-hidden pt-28 sm:pt-36">
            <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 -z-10" />

            <div className="wrap">
                <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
                    <div>
                        <p
                            className="rise inline-flex items-center gap-2.5 rounded-2xl border border-line bg-surface px-3.5 py-1.5 text-sm leading-snug font-medium text-muted sm:rounded-full"
                            style={delay(0)}
                        >
                            <span className="relative flex size-2" aria-hidden="true">
                                <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:hidden" />
                                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                            </span>
                            {identity.openToShort}
                        </p>

                        <h1
                            id="judul-utama"
                            className="rise mt-7 text-[2.75rem] leading-[1.05] font-semibold tracking-tight sm:text-6xl"
                            style={delay(80)}
                        >
                            {identity.name}
                            <span className="block text-muted">{identity.role}.</span>
                        </h1>

                        <p className="rise mt-7 max-w-xl text-lg leading-8 text-muted" style={delay(160)}>
                            <span className="text-fg">{identity.headline}</span> {identity.summary}{' '}
                            {identity.summaryExample}
                        </p>

                        <div className="rise mt-9 flex flex-wrap gap-3" style={delay(240)}>
                            <a href="#proyek" className={btn.primary}>
                                Lihat proyek
                                <Icon name="arrowRight" className="size-4" />
                            </a>
                            <a href={email.href} className={btn.secondary}>
                                <Icon name="mail" className="size-4" />
                                Kirim email
                            </a>
                        </div>

                        <div
                            className="rise mt-9 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted"
                            style={delay(320)}
                        >
                            <span className="font-mono">{identity.coreStack.join(' · ')}</span>
                            <span aria-hidden="true" className="hidden h-4 w-px bg-line sm:block" />
                            <ul className="flex items-center gap-2">
                                {sosial.map((c) => (
                                    <li key={c.id}>
                                        <a
                                            href={c.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="grid size-9 place-items-center rounded-full border border-line text-muted transition-colors hover:bg-surface-2 hover:text-fg"
                                        >
                                            <Icon name={c.id === 'github' ? 'github' : 'linkedin'} className="size-4" />
                                            <span className="sr-only">{c.label} (membuka tab baru)</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    <div className="rise relative mx-auto w-full max-w-[22rem] lg:max-w-none" style={delay(200)}>
                        <div aria-hidden="true" className="glow absolute -inset-16 -z-10" />
                        <div className="overflow-hidden rounded-4xl border border-line bg-surface-2 shadow-2xl shadow-stone-900/10">
                            <img
                                src={photo.large}
                                srcSet={`${photo.small} 480w, ${photo.large} 880w`}
                                sizes="(min-width: 1024px) 26rem, 22rem"
                                width={photo.width}
                                height={photo.height}
                                alt={photo.alt}
                                fetchPriority="high"
                                className="aspect-5/6 w-full object-cover"
                            />
                        </div>

                        <p className="absolute -top-4 -right-2 flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-medium shadow-lg shadow-stone-900/5 sm:-right-4">
                            <Icon name="pin" className="size-4 text-accent" />
                            Depok · asal Solok
                        </p>
                        <p className="absolute -bottom-5 -left-2 flex items-center gap-3 rounded-2xl border border-line bg-surface py-3 pr-5 pl-3 shadow-lg shadow-stone-900/5 sm:-left-8">
                            <span className="grid size-10 place-items-center rounded-xl bg-accent-soft text-accent-ink">
                                <Icon name="award" className="size-5" />
                            </span>
                            <span className="text-sm leading-snug">
                                <span className="block font-semibold">Lulus Bootcamp Fullstack</span>
                                <span className="text-muted">Dumbways · Batch 69</span>
                            </span>
                        </p>
                    </div>
                </div>

                <dl
                    className="rise mt-24 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4"
                    style={delay(400)}
                >
                    {highlights.map((h) => (
                        <div key={h.label} className="bg-surface p-5">
                            <dt className="font-mono text-xs tracking-[0.12em] text-muted uppercase">{h.label}</dt>
                            <dd className="mt-2 font-medium">{h.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
