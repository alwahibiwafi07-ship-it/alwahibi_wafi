import { profile } from '../data/profile'

//pita biru miring berisi teks yang terus berjalan, pemisah antara pembuka dan proyek.
//hanya hiasan (isinya sudah ada di bagian Keahlian), jadi disembunyikan dari pembaca layar
export function Marquee() {
    const kata = [profile.identity.role, ...profile.skills.mostUsed]

    return (
        <div aria-hidden="true" className="pita relative z-10 -mt-6 overflow-hidden py-8 select-none sm:-mt-10">
            <div className="-mx-[5%] -rotate-2 border-y border-white/10 bg-accent-strong py-3 shadow-[0_20px_50px_-20px_rgb(var(--glow)/0.8)] sm:py-4">
                <div className="pita-jalan">
                    {/* isi ditulis dua kali supaya putarannya tidak terlihat putus */}
                    {[0, 1].map((salinan) => (
                        <ul key={salinan} className="flex shrink-0 items-center">
                            {kata.map((k) => (
                                <li
                                    key={k}
                                    className="font-display flex items-center gap-6 pr-6 text-2xl leading-none text-white sm:gap-8 sm:pr-8 sm:text-4xl"
                                >
                                    {k}
                                    <svg viewBox="0 0 24 24" className="size-4 text-white/70 sm:size-5" fill="currentColor">
                                        <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" />
                                    </svg>
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
        </div>
    )
}
