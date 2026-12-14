import type { Contact } from '../data/profile'
import type { IconName } from './Icon'

//ikon untuk tiap jenis kontak
export const ikonKontak: Record<Contact['id'], IconName> = {
    email: 'mail',
    linkedin: 'linkedin',
    github: 'github',
    instagram: 'instagram',
    tiktok: 'tiktok',
}
