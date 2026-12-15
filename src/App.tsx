import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { Hero } from './components/hero/Hero'
import { Intro } from './components/Intro'
import { Journey } from './components/Journey'
import { Latar } from './components/Latar'
import { Marquee } from './components/Marquee'
import { Projects } from './components/projects/Projects'
import { Skills } from './components/Skills'
import { useScrollReveal } from './hooks/useScrollReveal'

//satu halaman, urutannya: pembuka, proyek, keahlian, pengalaman, tentang, kontak
export default function App() {
    useScrollReveal()

    return (
        <>
            <Latar />
            <Intro />
            <a href="#konten" className="skip-link">
                Langsung ke konten
            </a>
            <Header />
            <main id="konten">
                <Hero />
                <Marquee />
                <Projects />
                <Skills />
                <Journey />
                <About />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
