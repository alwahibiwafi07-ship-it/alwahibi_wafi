import { profile } from '../data/profile'
import { Section } from './Section'
import { SkillLogo } from './SkillLogo'
import { dua, kecil, urut } from './ui'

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
            <div>
                <p data-reveal="fade" className={kecil}>
                    Paling sering dipakai
                </p>
                {/* kotak muncul bergantian dari kiri ke kanan */}
                <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                    {mostUsed.map((s, i) => (
                        <li
                            key={s}
                            data-reveal="up"
                            style={urut(i)}
                            className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3.5 lg:flex-col lg:items-start lg:gap-4 lg:py-4"
                        >
                            <SkillLogo name={s} className="size-6 lg:size-7" />
                            <span className="text-sm leading-5 font-semibold">{s}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {groups.map((g, i) => (
                    <div
                        key={g.id}
                        data-reveal="up"
                        style={urut(i % 3)}
                        className={`rounded-xl border border-line bg-surface/50 p-5 sm:p-6 sm:last:col-span-2 lg:last:col-span-1 ${
                            lebar.has(g.id) ? 'lg:col-span-2' : ''
                        }`}
                    >
                        <h3 className="flex items-center gap-3 text-sm font-semibold">
                            <span className="font-mono text-xs text-accent">{dua(i + 1)}</span>
                            {g.label}
                        </h3>
                        <ul className="mt-4 flex flex-wrap gap-2">
                            {g.items.map((it) => (
                                <li
                                    key={it}
                                    className="flex items-center gap-2 rounded-md border border-line bg-bg/60 py-1.5 pr-3 pl-2 text-sm text-fg/90"
                                >
                                    <SkillLogo name={it} />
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
