//monogram "AW", bentuknya sama dengan public/favicon.svg
export function Logo({ className = 'size-8' }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
            <rect width="32" height="32" rx="8" fill="#141214" stroke="#3a2c20" />
            <g fill="none" stroke="#f0a456" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5.5 23 10 9l4.5 14M7.4 18h5.2" />
                <path d="m16.5 9 2.5 14 2.75-8.5L24.5 23 27 9" />
            </g>
        </svg>
    )
}
