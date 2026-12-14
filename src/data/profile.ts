import data from './profile.json'

//bentuk data di profile.json, dipakai komponen supaya nama field tidak salah ketik
export type Contact = {
    id: 'email' | 'linkedin' | 'github' | 'instagram' | 'tiktok'
    label: string
    text: string
    href: string
}

export type Layer = {
    name: string
    text: string
    detail: string | null
}

//screenshot proyek. w & h = ukuran file besar (-lg), dipakai untuk rasio kartu
export type Shot = {
    name: string
    label: string
    alt: string
    w: number
    h: number
}

export type Project = {
    id: string
    title: string
    description: string
    period: string
    context: string | null
    problem: string
    solution: string
    solutionPoints: string[]
    result: string
    tech: string[]
    links: { demo: string | null; github: string | null }
    live: boolean
    layers: Layer[]
    images: Shot[]
}

export type Profile = {
    identity: {
        name: string
        role: string
        headline: string
        summary: string
        summaryExample: string
        coreStack: string[]
        location: string
        origin: string
        openTo: string
        openToShort: string
        languages: { name: string; level: string }[]
        photo: {
            small: string
            large: string
            width: number
            height: number
            alt: string
            //foto yang latarnya sudah dihapus, dipakai di pembuka
            cutout: { small: string; large: string; width: number; height: number; alt: string }
        }
    }
    seo: { title: string; description: string }
    contacts: Contact[]
    highlights: { label: string; value: string }[]
    about: string[]
    skills: {
        mostUsed: string[]
        groups: { id: string; label: string; items: string[] }[]
    }
    projects: Project[]
    experience: {
        id: string
        role: string
        org: string
        place: string
        period: string
        points: string[]
    }[]
    education: {
        id: string
        name: string
        org: string | null
        place: string | null
        period: string | null
        detail: string | null
    }[]
    selfTaught: string
    certificates: {
        title: string
        issuer: string
        thumb: string
        full: string
        width: number
        height: number
        alt: string
    }[]
    origin: { title: string; text: string }
}

export const profile = data as Profile
