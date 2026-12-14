import type { CSSProperties } from 'react'

//lama satu putaran, dibaca css lewat var(--t)
const lama = (t: string) => ({ '--t': t }) as CSSProperties

//cincin orbit tipis di belakang foto. garisnya diam (diterangi lampu dari kiri),
//yang berputar hanya titik-titik cahaya & garis putus-putus
export function Rings({ className = '' }: { className?: string }) {
    return (
        <svg viewBox="-200 -200 400 400" aria-hidden="true" className={className}>
            <defs>
                <linearGradient id="cincin" x1="-200" y1="-200" x2="200" y2="200" gradientUnits="userSpaceOnUse">
                    <stop offset="0" stopColor="rgb(255 214 160)" stopOpacity="0.75" />
                    <stop offset="0.45" stopColor="rgb(240 164 86)" stopOpacity="0.28" />
                    <stop offset="1" stopColor="rgb(240 164 86)" stopOpacity="0.05" />
                </linearGradient>
                <radialGradient id="bola">
                    <stop offset="0" stopColor="#fff4e2" />
                    <stop offset="0.35" stopColor="rgb(255 200 130)" />
                    <stop offset="1" stopColor="rgb(240 164 86)" stopOpacity="0" />
                </radialGradient>
            </defs>

            <g fill="none" stroke="url(#cincin)">
                <circle r="192" strokeWidth="0.6" />
                <circle r="150" strokeWidth="0.9" />
                <circle r="108" strokeWidth="0.6" />
            </g>

            <g className="ring spin" style={lama('46s')}>
                <circle cx="192" cy="0" r="9" fill="url(#bola)" />
                <circle cx="-192" cy="0" r="4" fill="url(#bola)" />
            </g>
            <g className="ring spin-rev" style={lama('64s')}>
                <circle r="150" fill="none" stroke="rgb(255 214 160 / 0.35)" strokeWidth="1.4" strokeDasharray="1 14" />
                <circle cx="0" cy="-150" r="7" fill="url(#bola)" />
            </g>
            <g className="ring spin" style={lama('30s')}>
                <circle cx="-108" cy="0" r="6" fill="url(#bola)" />
            </g>
        </svg>
    )
}
