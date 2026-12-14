import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/hero/Hero'
import { Journey } from './components/Journey'
import { Projects } from './components/projects/Projects'
import { Skills } from './components/Skills'

//satu halaman, urutannya: pembuka, proyek, keahlian, pengalaman, tentang, kontak
export default function App() {
    return (
        //letterbox = bilah hitam pembuka seperti film, grain = butiran film tipis
        <div className="letterbox">
            <div aria-hidden="true" className="grain" />
            <a href="#konten" className="skip-link">
                Langsung ke konten
            </a>
            <Header />
            <main id="konten">
                <Hero />
                <Projects />
                <Skills />
                <Journey />
                <About />
                <Contact />
            </main>
            <Footer />
        </div>
    )
}
