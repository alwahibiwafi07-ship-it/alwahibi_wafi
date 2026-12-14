import type { CSSProperties } from 'react'

//gaya tombol & label yang dipakai berulang
const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition duration-200 whitespace-nowrap'

export const btn = {
    primary: `${base} bg-accent-strong px-6 py-3 text-[15px] text-accent-fg shadow-[0_8px_24px_-10px_rgb(var(--glow)/0.9)] hover:bg-accent-hover`,
    secondary: `${base} border border-line-strong bg-bg/50 px-6 py-3 text-[15px] text-fg backdrop-blur-sm hover:border-accent hover:bg-surface`,
    small: `${base} bg-accent-strong px-4 py-2 text-sm text-accent-fg hover:bg-accent-hover`,
}

export const tag = 'rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-fg/90'

//label kecil huruf kapital
export const kecil = 'font-mono text-[11px] uppercase tracking-[0.2em] text-faint'

//jeda animasi masuk, dibaca css lewat var(--d)
export function delay(ms: number) {
    return { '--d': `${ms}ms` } as CSSProperties
}

//urutan elemen yang muncul bergantian saat discroll, dibaca css lewat var(--i)
export function urut(i: number) {
    return { '--i': i } as CSSProperties
}

//ubah `kode` di teks jadi <code>, hasilnya potongan teks & kode bergantian
export function splitCode(text: string) {
    return text.split(/`([^`]+)`/).map((part, i) => ({ part, code: i % 2 === 1 }))
}

//nomor dua digit: 1 -> "01"
export function dua(n: number) {
    return String(n).padStart(2, '0')
}
