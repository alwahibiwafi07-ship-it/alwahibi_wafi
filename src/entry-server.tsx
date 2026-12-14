import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'

//dipakai scripts/prerender.mjs saat build untuk membuat html halaman
export function render() {
    return renderToString(
        <StrictMode>
            <App />
        </StrictMode>,
    )
}
