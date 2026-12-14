import { profile } from '../data/profile'
import { Icon } from './Icon'
import { Section } from './Section'
import { kecil, tag } from './ui'

export function Skills() {
    const { mostUsed, groups } = profile.skills

    return (
        <Section
            id="keahlian"
            nomor="02"
            label="Keahlian"
            judul="Keahlian & tech stack"
            deskripsi="Teknologi yang saya kuasai, dikelompokkan per bidang. Yang paling sering saya pakai ada di paling atas."
        >
            <div className="reveal rounded-3xl border border-line bg-surface p-6 sm:p-8">
                <h3 className="flex items-center gap-2 font-semibold">
                    <Icon name="sparkles" className="size-4 text-accent" />
                    Paling sering dipakai
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2">
                    {mostUsed.map((s) => (
                        <li key={s} className="rounded-full bg-accent-soft px-4 py-2 font-medium text-accent-ink">
                            {s}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {groups.map((g) => (
                    <div key={g.id} className="reveal rounded-3xl border border-line bg-surface p-6">
                        <h3 className={kecil}>{g.label}</h3>
                        <ul className="mt-4 flex flex-wrap gap-1.5">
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
