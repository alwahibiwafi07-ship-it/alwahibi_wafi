//latar belakang seluruh halaman: kisi tipis, beberapa cahaya biru yang melayang pelan,
//dan butiran halus supaya latar gelap tidak terasa kosong. hanya hiasan.
//tampilannya diatur di index.css (cari "latar")
export function Latar() {
    return (
        <div aria-hidden="true" className="latar">
            <div className="latar-kisi" />
            <div className="latar-cahaya latar-cahaya-1" />
            <div className="latar-cahaya latar-cahaya-2" />
            <div className="latar-cahaya latar-cahaya-3" />
            <div className="latar-butir" />
        </div>
    )
}
