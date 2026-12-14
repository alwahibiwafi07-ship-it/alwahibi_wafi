import type { CSSProperties } from 'react'

//gaya tombol & label yang dipakai berulang
const base =
    'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300 whitespace-nowrap'

export const btn = {
    //tombol utama menyala seperti lampu
    primary: `${base} bg-accent px-6 py-3 text-[15px] text-accent-fg shadow-[0_0_32px_-6px_rgb(var(--lamp)/0.7)] hover:bg-accent-hover hover:shadow-[0_0_44px_-4px_rgb(var(--lamp)/0.85)]`,
    secondary: `${base} border border-line-strong bg-white/[0.03] px-6 py-3 text-[15px] text-fg backdrop-blur-sm hover:border-accent/60 hover:text-accent-ink`,
    small: `${base} border border-accent/40 px-4 py-2 text-sm text-accent-ink hover:bg-accent hover:text-accent-fg`,
}

export const tag = 'rounded-full border border-line bg-white/[0.02] px-3 py-1 text-sm text-fg/90'

//label kecil huruf kapital, seperti teks keterangan film
export const kecil = 'font-mono text-[11px] uppercase tracking-[0.2em] text-faint'

//jeda animasi masuk, dibaca css lewat var(--d)
export function delay(ms: number) {
    return { '--d': `${ms}ms` } as CSSProperties
}

//ubah `kode` di teks jadi <code>, hasilnya potongan teks & kode bergantian
export function splitCode(text: string) {
    return text.split(/`([^`]+)`/).map((part, i) => ({ part, code: i % 2 === 1 }))
}

//nomor dua digit: 1 -> "01"
export function dua(n: number) {
    return String(n).padStart(2, '0')
}
