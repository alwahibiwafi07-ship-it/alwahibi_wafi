import { logoMerek } from '../data/logoMerek'
import { Icon, type IconName } from './Icon'

//keahlian tanpa logo merek pakai ikon garis biasa
const cadangan: Record<string, IconName> = {
    Zustand: 'box',
    'REST API': 'braces',
    bcrypt: 'lock',
    'Midtrans QRIS': 'qr',
    'Desain UI': 'layout',
    'Desain presentasi': 'presentation',
    Canva: 'pen',
}

//nama di daftar tech stack proyek yang ditulis sedikit beda dari nama logonya
const samaDengan: Record<string, string> = {
    'Next.js 16': 'Next.js',
    'PostgreSQL (Neon)': 'PostgreSQL',
    Midtrans: 'Midtrans QRIS',
}

//logo teknologi sesuai namanya, warnanya mengikuti warna merek
export function SkillLogo({ name: asli, className = 'size-4' }: { name: string; className?: string }) {
    const name = samaDengan[asli] ?? asli
    const merek = logoMerek[name]
    if (merek) {
        return (
            <svg viewBox="0 0 24 24" aria-hidden="true" className={`shrink-0 ${className}`} fill={merek.warna}>
                <path d={merek.path} />
            </svg>
        )
    }
    return <Icon name={cadangan[name] ?? 'layers'} className={`shrink-0 text-accent-ink ${className}`} />
}
