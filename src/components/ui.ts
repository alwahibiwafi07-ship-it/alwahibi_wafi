import type { CSSProperties } from 'react'

//gaya tombol & label yang dipakai berulang
const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 whitespace-nowrap'

export const btn = {
    primary: `${base} bg-accent px-5 py-3 text-[15px] text-accent-fg hover:bg-accent-hover`,
    secondary: `${base} border border-line bg-surface px-5 py-3 text-[15px] text-fg hover:bg-surface-2`,
    small: `${base} bg-accent px-4 py-2 text-sm text-accent-fg hover:bg-accent-hover`,
}

export const tag = 'rounded-lg border border-line bg-surface-2 px-2.5 py-1 text-sm text-fg'

export const kecil = 'font-mono text-xs uppercase tracking-[0.12em] text-muted'

//jeda animasi masuk, dibaca css lewat var(--d)
export function delay(ms: number) {
    return { '--d': `${ms}ms` } as CSSProperties
}

//ubah `kode` di teks jadi <code>, hasilnya potongan teks & kode bergantian
export function splitCode(text: string) {
    return text.split(/`([^`]+)`/).map((part, i) => ({ part, code: i % 2 === 1 }))
}
