import { profile } from '../../data/profile'
import { Icon } from '../Icon'
import { ikonKontak } from '../kontak'
import { btn, delay, kecil } from '../ui'

//foto tanpa latar, berdiri di depan tulisan besar.
//pembungkusnya bergerak pelan saat discroll (parallax), fotonya sendiri punya animasi masuk
function Portrait() {
    const { cutout } = profile.identity.photo

    return (
        <div className="parallax-foto pointer-events-none absolute inset-0 -z-10">
            <img
                src={cutout.large}
                srcSet={`${cutout.small} 520w, ${cutout.large} 1000w`}
                sizes="(min-width: 1280px) 42vw, 125vw"
                width={cutout.width}
                height={cutout.height}
                alt={cutout.alt}
                fetchPriority="high"
                className="cutout rise absolute bottom-0 left-1/2 h-[84%] w-auto max-w-none -translate-x-1/2 xl:h-[min(90%,54vw)]"
                style={delay(250)}
            />
        </div>
    )
}

export function Hero() {
    const { identity, contacts, highlights } = profile
    const email = contacts.find((c) => c.id === 'email')!
    const sosial = contacts.filter((c) => c.id !== 'email')
    //domisili sudah ada di bagian Tentang & Kontak, di pembuka cukup tiga
    const ringkas = highlights.filter((h) => h.label !== 'Domisili')
    const [depan, ...belakang] = identity.name.split(' ')

    return (
        <section
            id="beranda"
            aria-labelledby="judul-utama"
            className="relative isolate overflow-hidden xl:flex xl:min-h-svh xl:flex-col"
        >
            {/* cahaya biru lembut di belakang foto */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_42%_50%_at_50%_52%,rgb(var(--glow)/0.26),transparent_72%)]"
            />

            {/* panggung: tulisan besar di belakang, foto di depannya.
                di layar lebar panggung "dilebur" (contents) supaya tulisan besar ikut alur halaman
                dan isi di bawahnya tidak pernah menimpa tulisan */}
            <div className="relative isolate h-[clamp(24rem,62svh,38rem)] sm:h-[clamp(30rem,70svh,44rem)] xl:contents">
                <p
                    aria-hidden="true"
                    className="backword parallax-tulisan pointer-events-none relative -z-20 pt-[4.75rem] text-center text-[min(22vw,30svh)] select-none xl:pt-[5.25rem] xl:text-[min(19.5vw,22svh)]"
                >
                    <span>
                        <span className="naik-tirai" style={delay(0)}>
                            Fullstack
                        </span>
                    </span>
                    <span>
                        <span className="naik-tirai" style={delay(120)}>
                            Developer
                        </span>
                    </span>
                </p>
                <Portrait />
            </div>

            {/* isi: kiri = nama & ajakan, kanan = ringkasan & sosial media */}
            <div className="wrap relative pb-16 xl:mt-auto xl:flex xl:items-end xl:justify-between xl:gap-10 xl:pt-4 xl:pb-10">
                <div className="xl:max-w-[21rem]">
                    <p className="font-script rise text-3xl text-accent-ink sm:text-4xl" style={delay(380)}>
                        Halo, saya
                    </p>
                    <h1 id="judul-utama" className="rise mt-1" style={delay(440)}>
                        <span className="font-display block text-[clamp(3.75rem,13vw,5.5rem)] leading-[0.95] xl:text-[min(5.5rem,8.5svh)]">
                            <span className="block">{depan}</span>
                            <span className="block">
                                {belakang.join(' ')}
                                <span className="text-accent">.</span>
                            </span>
                        </span>
                        <span className="sr-only">, {identity.role}</span>
                    </h1>
                    <p
                        className="rise mt-4 text-sm font-bold tracking-[0.22em] text-accent uppercase"
                        style={delay(500)}
                    >
                        {identity.coreStack.join(' · ')}
                    </p>

                    <p className="rise mt-5 max-w-md text-[15px] leading-7 text-muted" style={delay(560)}>
                        {identity.summary}
                    </p>

                    <div className="rise mt-7 flex flex-wrap gap-3" style={delay(620)}>
                        <a href="#proyek" className={btn.primary}>
                            Lihat proyek
                            <Icon name="arrowRight" className="size-4" />
                        </a>
                        <a href={email.href} className={btn.secondary}>
                            <Icon name="mail" className="size-4" />
                            Kirim email
                        </a>
                    </div>
                </div>

                <div className="rise mt-14 xl:mt-0 xl:w-[20rem]" style={delay(700)}>
                    <p className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-bg/70 px-3 py-1 text-[11px] font-medium whitespace-nowrap text-muted backdrop-blur-md sm:text-xs xl:text-[11px]">
                        <span className="relative flex size-2" aria-hidden="true">
                            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:hidden" />
                            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
                        </span>
                        {identity.openToShort}
                    </p>
                    <dl className="mt-6 grid gap-x-6 gap-y-5 border-t border-line-strong pt-5 sm:grid-cols-3 xl:mt-5 xl:grid-cols-1 xl:gap-y-0 xl:border-t-0 xl:pt-0">
                        {ringkas.map((h) => (
                            <div key={h.label} className="xl:border-b xl:border-line xl:py-3 xl:first:pt-0">
                                <dt className={kecil}>{h.label}</dt>
                                <dd className="mt-1.5 text-sm leading-6 font-medium text-fg/90">{h.value}</dd>
                            </div>
                        ))}
                    </dl>
                    <ul className="mt-6 flex items-center gap-2" aria-label="Sosial media">
                        {sosial.map((c) => (
                            <li key={c.id}>
                                <a
                                    href={c.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="grid size-10 place-items-center rounded-full border border-line-strong bg-bg/60 text-muted backdrop-blur-md transition duration-300 hover:border-accent hover:text-fg"
                                >
                                    <Icon name={ikonKontak[c.id]} className="size-4" />
                                    <span className="sr-only">{c.label} (membuka tab baru)</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    )
}
