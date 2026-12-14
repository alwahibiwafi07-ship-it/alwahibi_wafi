import { useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import type { Project } from '../../data/profile'
import { splitCode } from '../ui'

function WithCode({ text }: { text: string }) {
    return (
        <>
            {splitCode(text).map(({ part, code }, i) => (code ? <code key={i}>{part}</code> : part))}
        </>
    )
}

type Tab = { id: string; label: string; isi: ReactNode }

//daftar "label | isi": label kecil di kiri. di hp labelnya menempel di awal kalimat supaya hemat tempat
function Baris({ items }: { items: { label: string; isi: ReactNode }[] }) {
    return (
        <dl className="space-y-2 sm:grid sm:grid-cols-[6rem_minmax(0,1fr)] sm:gap-x-4 sm:gap-y-2.5 sm:space-y-0">
            {items.map((it) => (
                <div key={it.label} className="sm:contents">
                    <dt className="mr-2 inline font-mono text-[10px] tracking-[0.16em] text-accent uppercase sm:mr-0 sm:block sm:pt-[3px] sm:text-[11px]">
                        {it.label}
                    </dt>
                    <dd className="inline sm:block">{it.isi}</dd>
                </div>
            ))}
        </dl>
    )
}

//penjelasan proyek dibagi jadi tab supaya satu proyek muat dalam satu layar.
//isi tiap tab dibuat kira-kira sama panjang, jadi tidak ada ruang kosong besar.
//semua isi tab tetap ada di html (hanya disembunyikan), jadi tetap terbaca Google & saat dicetak
export function ProjectTabs({ project: p }: { project: Project }) {
    const [aktif, setAktif] = useState(0)
    const tombol = useRef<(HTMLButtonElement | null)[]>([])

    const tabs: Tab[] = [
        {
            id: 'ringkasan',
            label: 'Ringkasan',
            isi: (
                <Baris
                    items={[
                        { label: 'Masalah', isi: p.problem },
                        { label: 'Solusi', isi: p.solution },
                        { label: 'Hasil', isi: p.result },
                    ]}
                />
            ),
        },
        ...(p.solutionPoints.length > 0
            ? [
                  {
                      id: 'cara-kerja',
                      label: 'Cara kerja',
                      isi: (
                          <ul className="space-y-1.5">
                              {p.solutionPoints.map((s) => (
                                  <li key={s} className="flex gap-2.5">
                                      <span
                                          aria-hidden="true"
                                          className="mt-[calc(0.5lh-3px)] size-1.5 shrink-0 rounded-sm bg-accent"
                                      />
                                      <span>
                                          <WithCode text={s} />
                                      </span>
                                  </li>
                              ))}
                          </ul>
                      ),
                  },
              ]
            : []),
        {
            id: 'lapisan',
            label: 'Lapisan stack',
            isi: (
                <Baris
                    items={p.layers.map((l) => ({
                        label: l.name,
                        isi: (
                            <>
                                {l.text}
                                {l.detail && <span className="text-muted"> · {l.detail}</span>}
                            </>
                        ),
                    }))}
                />
            ),
        },
    ]

    //panah kiri/kanan pindah tab, Home/End ke tab pertama/terakhir
    function onKeyDown(e: KeyboardEvent) {
        const akhir = tabs.length - 1
        const tujuan =
            e.key === 'ArrowRight'
                ? aktif === akhir
                    ? 0
                    : aktif + 1
                : e.key === 'ArrowLeft'
                  ? aktif === 0
                      ? akhir
                      : aktif - 1
                  : e.key === 'Home'
                    ? 0
                    : e.key === 'End'
                      ? akhir
                      : null
        if (tujuan === null) return
        e.preventDefault()
        setAktif(tujuan)
        tombol.current[tujuan]?.focus()
    }

    return (
        <div className="flex min-h-0 flex-1 flex-col">
            <div
                role="tablist"
                aria-label={`Penjelasan ${p.title}`}
                onKeyDown={onKeyDown}
                className="flex shrink-0 gap-1 overflow-x-auto border-b border-line [scrollbar-width:none]"
            >
                {tabs.map((t, i) => {
                    const pilih = i === aktif
                    return (
                        <button
                            key={t.id}
                            ref={(el) => {
                                tombol.current[i] = el
                            }}
                            type="button"
                            role="tab"
                            id={`${p.id}-tab-${t.id}`}
                            aria-selected={pilih}
                            aria-controls={`${p.id}-panel-${t.id}`}
                            tabIndex={pilih ? 0 : -1}
                            onClick={() => setAktif(i)}
                            className={`relative shrink-0 px-3 py-2 text-sm font-semibold whitespace-nowrap transition-colors ${
                                pilih ? 'text-fg' : 'text-faint hover:text-fg'
                            }`}
                        >
                            {t.label}
                            {pilih && (
                                <span aria-hidden="true" className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-accent" />
                            )}
                        </button>
                    )
                })}
            </div>

            {/* semua isi tab ditumpuk di satu tempat, jadi tingginya mengikuti tab terpanjang
                dan kartu tidak berubah ukuran saat pindah tab */}
            <div className="panel-tumpuk grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)]">
                {tabs.map((t, i) => {
                    const pilih = i === aktif
                    return (
                        <div
                            key={t.id}
                            role="tabpanel"
                            id={`${p.id}-panel-${t.id}`}
                            aria-labelledby={`${p.id}-tab-${t.id}`}
                            inert={!pilih}
                            tabIndex={pilih ? 0 : -1}
                            className={`panel-geser col-start-1 row-start-1 min-h-0 overflow-y-auto pt-3 pr-1 text-fg/90 ${
                                pilih ? '' : 'invisible'
                            }`}
                        >
                            {/* key berganti = animasi masuk diputar ulang tiap pindah tab */}
                            <div key={pilih ? 'aktif' : 'diam'} className={pilih ? 'panel-masuk' : undefined}>
                                {t.isi}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
