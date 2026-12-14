import type { CSSProperties } from 'react'
import { profile } from '../data/profile'

//layar pembuka: nama + garis & angka persen, lalu 5 kolom naik bergantian seperti anak tangga.
//seluruhnya digerakkan css, jadi tetap jalan walau javascript belum siap.
//index.html melewatinya kalau sudah pernah tampil di kunjungan ini
export function Intro() {
    return (
        <div aria-hidden="true" className="intro">
            {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className="intro-kolom" style={{ '--i': i } as CSSProperties} />
            ))}
            <div className="intro-isi">
                <p className="font-display intro-nama">{profile.identity.name}</p>
                <div className="intro-garis" />
                <div className="intro-bawah">
                    <span>Portofolio</span>
                    <span className="intro-angka" />
                </div>
            </div>
        </div>
    )
}
