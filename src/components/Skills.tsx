import { profile } from '../data/profile'
import { Section } from './Section'
import { dua, kecil, tag } from './ui'

//kelompok dengan isi paling banyak dibuat dua kolom di layar lebar
const lebar = new Set(['frontend', 'backend'])

export function Skills() {
    const { mostUsed, groups } = profile.skills

    return (
        <Section
            id="keahlian"
            nomor="02"
            label="Keahlian"
            judul="Keahlian &"
            aksen="tech stack"
            deskripsi="Teknologi yang saya kuasai, dikelompokkan per bidang. Yang paling sering saya pakai ada di paling atas."
        >
            <div className="reveal">
                <p className={kecil}>Paling sering dipakai</p>
                <ul className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
                    {mostUsed.map((s, i) => (
                        <li key={s} className="flex items-center gap-5">
                            <span className="font-display text-3xl leading-tight sm:text-5xl">{s}</span>
                            {i < mostUsed.length - 1 && (
                                <span aria-hidden="true" className="size-1.5 rounded-full bg-accent shadow-[0_0_10px_rgb(var(--lamp))]" />
                            )}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="reveal mt-16 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
                {groups.map((g, i) => (
                    <div
                        key={g.id}
                        className={`group relative bg-bg p-6 transition-colors duration-500 hover:bg-surface sm:p-7 sm:last:col-span-2 lg:last:col-span-1 ${
                            lebar.has(g.id) ? 'lg:col-span-2' : ''
                        }`}
                    >
                        <span
                            aria-hidden="true"
                            className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                        />
                        <h3 className={`${kecil} flex items-center gap-3`}>
                            <span className="text-accent">{dua(i + 1)}</span>
                            {g.label}
                        </h3>
                        <ul className="mt-5 flex flex-wrap gap-2">
                            {g.items.map((it) => (
                                <li key={it} className={tag}>
                                    {it}
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </Section>
    )
}
