import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
  const restauration = history.scrollRestoration
  history.scrollRestoration = 'manual'
  history.replaceState(history.state, '', window.location.pathname + window.location.search)
  window.addEventListener('pageshow', () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    window.setTimeout(() => {
      history.scrollRestoration = restauration
    }, 0)
  }, { once: true })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
