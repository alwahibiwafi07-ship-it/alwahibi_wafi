import type { FlowStep } from '../../data/profile'
import { Icon } from '../Icon'
import { dua } from '../ui'
import { Strip } from './Strip'

//proyek tanpa screenshot (bot whatsapp) diganti alur pesan, tampil sebagai deretan kartu
export function BotFlow({ title, steps }: { title: string; steps: FlowStep[] }) {
    return (
        <Strip label={`Alur pesan · ${steps.length} langkah`} ariaLabel={`Alur pesan ${title}, geser ke samping`}>
            {steps.map((s, i) => {
                const akhir = i === steps.length - 1
                return (
                    <li key={s.title} className="w-[15.5rem] shrink-0 snap-start sm:w-[19rem]">
                        <div
                            className={`relative flex min-h-[15rem] flex-col overflow-hidden rounded-xl border p-5 sm:h-(--strip-h) sm:p-6 ${
                                akhir ? 'border-accent/40 bg-accent-soft' : 'border-line bg-surface'
                            }`}
                        >
                            <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_at_50%_0%,rgb(var(--lamp)/0.14),transparent_70%)]" />
                            <div className="relative flex items-center justify-between">
                                <span
                                    className={`grid size-11 place-items-center rounded-full border ${
                                        akhir
                                            ? 'border-transparent bg-accent text-accent-fg'
                                            : 'border-accent/30 bg-bg text-accent'
                                    }`}
                                >
                                    <Icon name={s.icon} className="size-5" />
                                </span>
                                {!akhir && (
                                    <Icon name="arrowRight" className="size-4 text-faint" />
                                )}
                            </div>
                            <p className="relative mt-auto pt-8 font-mono text-[11px] tracking-[0.18em] text-accent uppercase">
                                Langkah {dua(i + 1)}
                            </p>
                            <p className="font-display relative mt-2 text-3xl leading-tight">{s.title}</p>
                            <p className="relative mt-3 text-[15px] leading-6 text-muted">{s.text}</p>
                        </div>
                    </li>
                )
            })}
        </Strip>
    )
}
