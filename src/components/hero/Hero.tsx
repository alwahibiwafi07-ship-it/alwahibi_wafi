import { profile } from '../../data/profile'
import { Icon } from '../Icon'
import { ikonKontak } from '../kontak'
import { btn, delay, kecil } from '../ui'
import { Backdrop } from './Backdrop'
import { Rings } from './Rings'

function Portrait() {
    const { photo } = profile.identity

    return (
        <div className="rise relative mx-auto w-full max-w-[21rem] sm:max-w-[26rem] lg:max-w-[30rem]" style={delay(0)}>
            {/* lampu sorot dari atas ke arah foto */}
            <div aria-hidden="true" className="beam absolute -top-52 left-1/2 -z-10 h-[52rem] w-[64rem] -translate-x-1/2" />
            <div
                aria-hidden="true"
                className="fog glow-pulse absolute top-[34%] left-1/2 -z-10 aspect-square w-[115%] -translate-x-1/2 -translate-y-1/2"
            />
            <Rings className="absolute top-[33%] left-1/2 -z-10 w-[132%] max-w-none -translate-x-1/2 -translate-y-1/2" />

            <img
                src={photo.large}
                srcSet={`${photo.small} 480w, ${photo.large} 880w`}
                sizes="(min-width: 1024px) 30rem, (min-width: 640px) 26rem, 21rem"
                width={photo.width}
                height={photo.height}
                alt={photo.alt}
                fetchPriority="high"
                className="portrait relative w-full"
            />

            <p className="absolute top-[14%] -right-2 hidden items-center gap-2 rounded-full border border-line-strong bg-bg/60 px-3.5 py-2 text-sm backdrop-blur-md sm:flex lg:-right-6">
                <Icon name="pin" className="size-4 text-accent" />
                Depok · asal Solok
            </p>
            <p className="absolute bottom-[22%] -left-4 hidden items-center gap-3 rounded-2xl border border-line-strong bg-bg/60 py-2.5 pr-4 pl-2.5 backdrop-blur-md sm:flex lg:-left-10">
                <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent">
                    <Icon name="award" className="size-[18px]" />
                </span>
                <span className="text-sm leading-snug">
                    <span className="block font-semibold">Lulus Bootcamp Fullstack</span>
                    <span className="text-muted">Dumbways · Batch 69</span>
                </span>
            </p>
        </div>
    )
}

export function Hero() {
    const { identity, contacts, highlights } = profile
    const email = contacts.find((c) => c.id === 'email')!
    const sosial = contacts.filter((c) => c.id !== 'email')
    const [depan, ...belakang] = identity.name.split(' ')

    return (
        <section
            id="beranda"
            aria-labelledby="judul-utama"
            className="relative isolate flex min-h-svh flex-col overflow-hidden pt-24 sm:pt-28"
        >
            <Backdrop />

            <div className="wrap grid flex-1 items-center gap-y-4 lg:grid-cols-[1.05fr_0.95fr] lg:gap-x-10">
                <div className="relative z-10 order-2 -mt-28 sm:-mt-24 lg:order-1 lg:mt-0">
                    <p
                        className="rise inline-flex items-center gap-2.5 rounded-2xl border border-line-strong bg-bg/50 px-3.5 py-1.5 text-sm leading-snug text-muted backdrop-blur-md sm:rounded-full"
                        style={delay(150)}
                    >
                        <span className="relative flex size-2" aria-hidden="true">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                        </span>
                        {identity.openToShort}
                    </p>

                    <h1 id="judul-utama" className="rise mt-6" style={delay(250)}>
                        <span className="font-display block text-[clamp(4rem,15vw,8.75rem)] leading-[0.86]">
                            {depan}
                            <em className="molten block pr-3">{belakang.join(' ')}</em>
                        </span>
                        <span className="sr-only">, </span>
                        <span className="mt-6 flex items-center gap-4 text-sm font-medium tracking-[0.32em] text-fg/85 uppercase">
                            <span aria-hidden="true" className="h-px w-10 bg-accent" />
                            {identity.role}
                        </span>
                    </h1>

                    <p className="rise mt-7 max-w-xl text-lg leading-8 text-muted" style={delay(350)}>
                        <span className="text-fg">{identity.headline}</span> {identity.summary}{' '}
                        {identity.summaryExample}
                    </p>

                    <div className="rise mt-9 flex flex-wrap gap-3" style={delay(450)}>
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
                        style={delay(550)}
                    >
                        <span className="font-mono text-[13px]">{identity.coreStack.join(' · ')}</span>
                        <span aria-hidden="true" className="hidden h-4 w-px bg-line-strong sm:block" />
                        <ul className="flex items-center gap-2">
                            {sosial.map((c) => (
                                <li key={c.id}>
                                    <a
                                        href={c.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="grid size-10 place-items-center rounded-full border border-line-strong text-muted transition duration-300 hover:border-accent/60 hover:text-accent"
                                    >
                                        <Icon name={ikonKontak[c.id]} className="size-4" />
                                        <span className="sr-only">{c.label} (membuka tab baru)</span>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="order-1 lg:order-2">
                    <Portrait />
                </div>
            </div>

            <div className="wrap rise mt-14 pb-10" style={delay(650)}>
                <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-line pt-6 lg:grid-cols-4">
                    {highlights.map((h, i) => (
                        <div key={h.label} className={i > 0 ? 'lg:border-l lg:border-line lg:pl-6' : undefined}>
                            <dt className={kecil}>{h.label}</dt>
                            <dd className="mt-2 text-[15px] leading-6 text-fg/90">{h.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    )
}
