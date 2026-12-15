import { profile } from '../data/profile'

//monogram AW dari logo milik pengguna (garis tipis, semua miringnya sama).
//dibuat ulang sebagai vektor supaya tajam di semua ukuran.
//versi tebal untuk ikon tab ada di public/favicon.svg
const JALUR =
    'M322 33L543 475L759.5 42L824.5 42L543 605L322 163L101 605L36 605Z' +
    'M555 42L771.5 475L988 42L1053 42L771.5 605L490 42Z' +
    'M146.1 384.8L378 384.8L398.1 442L117.5 442Z'

//hanya monogramnya, warnanya ikut warna teks (currentColor)
export function Logo({ className = 'h-6 w-auto' }: { className?: string }) {
    return (
        <svg viewBox="36 33 1017 572" width="1017" height="572" aria-hidden="true" fill="currentColor" className={className}>
            <path d={JALUR} />
        </svg>
    )
}

//monogram + nama + peran, seperti logo aslinya.
//"samping" untuk menu atas, "tumpuk" (monogram di atas nama) untuk kaki halaman
export function Merek({ susunan = 'samping' }: { susunan?: 'samping' | 'tumpuk' }) {
    const { name, role } = profile.identity

    if (susunan === 'tumpuk') {
        return (
            <span className="inline-flex flex-col items-start">
                <Logo className="h-11 w-auto text-fg" />
                <span className="mt-4 text-lg leading-none font-semibold tracking-[0.12em] text-fg uppercase">{name}</span>
                <span className="mt-2 text-[11px] leading-none tracking-[0.3em] text-muted uppercase">{role}</span>
            </span>
        )
    }

    return (
        <span className="inline-flex items-center gap-3">
            <Logo className="h-[22px] w-auto text-fg" />
            <span className="flex flex-col">
                <span className="text-[15px] leading-none font-semibold tracking-[0.12em] text-fg uppercase">{name}</span>
                <span className="mt-1.5 text-[9px] leading-none font-medium tracking-[0.3em] text-muted uppercase">
                    {role}
                </span>
            </span>
        </span>
    )
}
