import type { CSSProperties } from 'react'

//posisi bara ditulis tetap (bukan acak) supaya hasil prerender sama dengan di browser
//[kiri %, ukuran px, lama detik, jeda detik, geser samping px]
const bara: [number, number, number, number, number][] = [
    [6, 2, 11, 0, 30],
    [14, 3, 9, 3.5, -20],
    [22, 2, 13, 6, 40],
    [31, 2, 10, 1.5, -35],
    [38, 3, 12, 8, 25],
    [47, 2, 9, 4.5, -15],
    [55, 2, 14, 2, 45],
    [61, 3, 10, 7, -30],
    [68, 2, 12, 0.8, 20],
    [74, 2, 9, 5.5, -40],
    [81, 3, 13, 3, 35],
    [88, 2, 11, 9, -25],
    [93, 2, 10, 6.5, 15],
    [43, 2, 15, 10, 30],
]

//latar panggung pembuka: kabut hangat, cahaya dari atas, dan bara yang naik pelan
export function Backdrop() {
    return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            {/* kabut */}
            <div
                className="fog absolute top-[10%] right-[-15%] h-[70%] w-[75%]"
                style={{ '--t': '24s' } as CSSProperties}
            />
            <div
                className="fog absolute bottom-[-20%] left-[-20%] h-[60%] w-[70%] opacity-60"
                style={{ '--t': '30s' } as CSSProperties}
            />

            {/* bara */}
            <div className="absolute inset-x-0 bottom-0 h-1/2">
                {bara.map(([kiri, ukuran, lama, jeda, geser], i) => (
                    <span
                        key={i}
                        className="ember"
                        style={
                            {
                                left: `${kiri}%`,
                                bottom: `${(i * 7) % 30}%`,
                                width: ukuran,
                                height: ukuran,
                                '--t': `${lama}s`,
                                '--d': `${jeda}s`,
                                '--x': `${geser}px`,
                            } as CSSProperties
                        }
                    />
                ))}
            </div>

            {/* sudut gelap di tepi layar & gradasi ke bagian berikutnya */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgb(0_0_0/0.55))]" />
            <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-b from-transparent to-bg" />
        </div>
    )
}
