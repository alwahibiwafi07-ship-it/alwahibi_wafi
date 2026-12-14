import { profile } from '../../data/profile'
import { Section } from '../Section'
import { ProjectCard } from './ProjectCard'

export function Projects() {
    return (
        <Section
            id="proyek"
            nomor="01"
            label="Proyek"
            judul="Proyek"
            aksen="unggulan"
            deskripsi="Masalah yang ingin diselesaikan, cara saya menyelesaikannya, dan teknologi yang dipakai di tiap lapisan."
        >
            {/* kartu menempel bergantian: proyek berikutnya naik menumpuk di atas proyek sebelumnya */}
            <div className="flex flex-col gap-8">
                {profile.projects.map((p, i) => (
                    <ProjectCard key={p.id} project={p} index={i} />
                ))}
            </div>
        </Section>
    )
}
