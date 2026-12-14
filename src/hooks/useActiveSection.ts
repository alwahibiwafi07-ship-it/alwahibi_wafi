import { useEffect, useState } from 'react'

//cari bagian mana yang sedang ada di tengah layar, untuk menandai menu yang aktif
export function useActiveSection(ids: string[]) {
    const [active, setActive] = useState('')
    const key = ids.join(',')

    useEffect(() => {
        const els = key
            .split(',')
            .map((id) => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null)

        //garis pengamatnya tipis di tengah layar
        const obs = new IntersectionObserver(
            (entries) => {
                for (const e of entries) if (e.isIntersecting) setActive(e.target.id)
            },
            { rootMargin: '-45% 0px -50% 0px' },
        )
        els.forEach((el) => obs.observe(el))
        return () => obs.disconnect()
    }, [key])

    return active
}
