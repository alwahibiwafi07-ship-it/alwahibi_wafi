import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import '@fontsource-variable/inter'
import '@fontsource-variable/jetbrains-mono'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import './index.css'
import App from './App'

const root = document.getElementById('root')!
const app = (
    <StrictMode>
        <App />
    </StrictMode>
)

//hasil build sudah berisi html jadi (prerender), tinggal dihidupkan. saat dev masih kosong
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
