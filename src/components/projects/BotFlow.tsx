import type { FlowStep } from '../../data/profile'
import { Icon } from '../Icon'
import { kecil } from '../ui'

//proyek tanpa screenshot (bot whatsapp) diganti diagram alur pesan
export function BotFlow({ steps }: { steps: FlowStep[] }) {
    return (
        <div className="lg:sticky lg:top-24">
            <figure className="rounded-2xl border border-line bg-surface p-6 shadow-xl shadow-stone-900/5 sm:p-8">
                <figcaption className={kecil}>Alur pesan</figcaption>
                <ol className="mt-6">
                    {steps.map((s, i) => {
                        const akhir = i === steps.length - 1
                        return (
                            <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0">
                                {!akhir && (
                                    <span aria-hidden="true" className="absolute top-12 bottom-1 left-5 w-px bg-line" />
                                )}
                                <span
                                    className={`relative grid size-10 shrink-0 place-items-center rounded-xl border ${
                                        akhir
                                            ? 'border-transparent bg-accent text-accent-fg'
                                            : 'border-line bg-surface-2 text-accent'
                                    }`}
                                >
                                    <Icon name={s.icon} className="size-[18px]" />
                                </span>
                                <div className="pt-1.5">
                                    <p className="font-semibold">{s.title}</p>
                                    <p className="mt-1 text-[15px] leading-6 text-muted">{s.text}</p>
                                </div>
                            </li>
                        )
                    })}
                </ol>
            </figure>
        </div>
    )
}
