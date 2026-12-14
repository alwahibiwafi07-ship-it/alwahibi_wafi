import { useId } from 'react'

//setengah atap rumah gadang: satu gonjong (tanduk atap) melengkung tajam ke atas,
//di bawahnya badan rumah yang melebar ke atas. bentuknya sama dengan public/favicon.svg
export function Logo({ className = 'size-9' }: { className?: string }) {
    //id gradasi harus unik kalau logo dipakai lebih dari sekali di halaman
    const id = useId()

    return (
        <svg viewBox="0 0 64 64" aria-hidden="true" className={className}>
            <defs>
                <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0" stopColor="#1d4ed8" />
                    <stop offset="1" stopColor="#60a5fa" />
                </linearGradient>
            </defs>
            <rect x="0.5" y="0.5" width="63" height="63" rx="14" fill="#0b1628" stroke="#22324d" />
            <path d="M9 29C31 29 47 22 56 5C51 26 34 39 9 39Z" fill={`url(#${id})`} />
            <path d="M12 43H44L41 57H12Z" fill="#e2e8f0" />
        </svg>
    )
}
