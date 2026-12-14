import { useState } from 'react'
import type { Project } from '../../data/profile'
import { Icon } from '../Icon'
import { Lightbox } from '../Lightbox'

type Props = {
    title: string
    images: Project['images']
}

const src = (name: string, w: 640 | 1280) => `/images/proyek/${name}-${w}.webp`

//screenshot proyek dalam bingkai browser, ada pilihan gambar & bisa diperbesar
export function Gallery({ title, images }: Props) {
    const [aktif, setAktif] = useState(0)
    const [besar, setBesar] = useState(false)
    const img = images[aktif]

    return (
        <div className="lg:sticky lg:top-24">
            <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-xl shadow-stone-900/5">
                <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                    <span className="size-2.5 rounded-full bg-line" />
                    <span className="size-2.5 rounded-full bg-line" />
                    <span className="size-2.5 rounded-full bg-line" />
                </div>
                <button
                    type="button"
                    onClick={() => setBesar(true)}
                    className="group relative block w-full cursor-zoom-in"
                >
                    <img
                        key={img.name}
                        src={src(img.name, 1280)}
                        srcSet={`${src(img.name, 640)} 640w, ${src(img.name, 1280)} 1280w`}
                        sizes="(min-width: 1024px) 34rem, 92vw"
                        width={1280}
                        height={800}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        className="aspect-16/10 w-full object-cover"
                    />
                    <span className="absolute right-3 bottom-3 flex items-center gap-1.5 rounded-full bg-stone-950/75 px-3 py-1.5 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <Icon name="expand" className="size-3.5" />
                        Perbesar
                    </span>
                </button>
            </div>

            {images.length > 1 && (
                <div role="group" aria-label={`Pilih screenshot ${title}`} className="mt-4 flex gap-3">
                    {images.map((im, i) => (
                        <button
                            key={im.name}
                            type="button"
                            onClick={() => setAktif(i)}
                            aria-pressed={i === aktif}
                            className={`w-28 overflow-hidden rounded-xl border-2 transition ${
                                i === aktif ? 'border-accent' : 'border-line opacity-70 hover:opacity-100'
                            }`}
                        >
                            <img
                                src={src(im.name, 640)}
                                width={640}
                                height={400}
                                alt=""
                                loading="lazy"
                                decoding="async"
                                className="aspect-16/10 w-full object-cover"
                            />
                            <span className="sr-only">Screenshot {i + 1}</span>
                        </button>
                    ))}
                </div>
            )}

            <Lightbox
                open={besar}
                onClose={() => setBesar(false)}
                src={src(img.name, 1280)}
                alt={img.alt}
                width={1280}
                height={800}
            />
        </div>
    )
}
