//isi dist/index.html dengan html hasil render react, supaya konten langsung ada
//tanpa menunggu javascript (bagus untuk google & pratinjau link)
import { readFile, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const root = path.resolve(import.meta.dirname, '..')
const dist = path.join(root, 'dist')
const ssr = path.join(root, 'dist-ssr')

const { render } = await import(pathToFileURL(path.join(ssr, 'entry-server.js')).href)
const profile = JSON.parse(await readFile(path.join(root, 'src/data/profile.json'), 'utf8'))

//alamat website asli. isi SITE_URL saat build, di vercel terisi otomatis
let site = process.env.SITE_URL || ''
if (!site && process.env.VERCEL_PROJECT_PRODUCTION_URL) site = `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
site = site.replace(/\/+$/, '')

//data terstruktur untuk mesin pencari (schema.org Person)
const { identity, contacts, skills } = profile
const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: identity.name,
    jobTitle: identity.role,
    email: contacts.find((c) => c.id === 'email').href,
    sameAs: contacts.filter((c) => c.id !== 'email').map((c) => c.href),
    address: {
        '@type': 'PostalAddress',
        addressLocality: 'Depok',
        addressRegion: 'Jawa Barat',
        addressCountry: 'ID',
    },
    knowsAbout: skills.mostUsed,
}
if (site) {
    person.url = `${site}/`
    person.image = `${site}${identity.photo.large}`
}

//tanda < diubah supaya teks di json tidak bisa menutup tag <script>
let seo = `<script type="application/ld+json">${JSON.stringify(person).replace(/</g, '\\u003c')}</script>`
if (site) {
    seo += `\n        <link rel="canonical" href="${site}/" />`
    seo += `\n        <meta property="og:url" content="${site}/" />`
}

let html = await readFile(path.join(dist, 'index.html'), 'utf8')
if (!html.includes('<!--app-html-->') || !html.includes('<!--seo-->')) {
    throw new Error('penanda <!--app-html--> atau <!--seo--> tidak ada di dist/index.html')
}
html = html.replace('<!--app-html-->', render()).replace('<!--seo-->', seo)
//linkedin & whatsapp butuh alamat gambar lengkap
if (site) html = html.replace('content="/og.png"', `content="${site}/og.png"`)

await writeFile(path.join(dist, 'index.html'), html)
await rm(ssr, { recursive: true, force: true })

console.log(site ? `prerender selesai, alamat: ${site}` : 'prerender selesai (SITE_URL kosong, gambar pratinjau pakai alamat relatif)')
