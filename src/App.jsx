import { useEffect, useState } from 'react'
import Accueil from './components/Accueil.jsx'
import Apropos from './components/Apropos.jsx'
import Competences from './components/Competences.jsx'
import Projets from './components/Projets.jsx'
import Parcours from './components/Parcours.jsx'
import Contact from './components/Contact.jsx'
import './styles/App.css'

const sections = [
  { id: 'accueil', titre: 'Accueil', repere: '↑' },
  { id: 'a-propos', titre: 'À propos', repere: '01' },
  { id: 'competences', titre: 'Compétences', repere: '02' },
  { id: 'projets', titre: 'Projets', repere: '03' },
  { id: 'parcours', titre: 'Parcours', repere: '04' },
  { id: 'contact', titre: 'Contact', repere: '05' },
]

function App() {
  const [modeSombre, setModeSombre] = useState(false)
  const [menuOuvert, setMenuOuvert] = useState(false)
  const [sectionActive, setSectionActive] = useState('accueil')

  useEffect(() => {
    if (performance.getEntriesByType('navigation')[0]?.type === 'navigate' && window.location.hash) {
      const section = document.getElementById(window.location.hash.slice(1))
      if (section) {
        section.scrollIntoView({ behavior: 'instant' })
      }
    }
  }, [])

  useEffect(() => {
    let animation

    function actualiserSection() {
      animation = undefined
      const limite = window.innerHeight * 0.3
      let sectionCourante = sections[0].id

      for (const section of sections) {
        const element = document.getElementById(section.id)
        if (element && element.getBoundingClientRect().top <= limite) {
          sectionCourante = section.id
        }
      }

      const page = document.documentElement
      if (page.scrollHeight > window.innerHeight && window.scrollY + window.innerHeight >= page.scrollHeight - 2) {
        sectionCourante = sections[sections.length - 1].id
      }

      setSectionActive(sectionCourante)
    }

    function programmerActualisation() {
      if (animation === undefined) {
        animation = window.requestAnimationFrame(actualiserSection)
      }
    }

    programmerActualisation()
    window.addEventListener('scroll', programmerActualisation, { passive: true })
    window.addEventListener('resize', programmerActualisation)

    return () => {
      window.removeEventListener('scroll', programmerActualisation)
      window.removeEventListener('resize', programmerActualisation)
      window.cancelAnimationFrame(animation)
    }
  }, [])

  return (
    <div className="site" data-theme={modeSombre ? 'sombre' : 'clair'}>
      <a className="lien-evitement" href="#contenu">Aller au contenu</a>
      <header className="entete">
        <div className="conteneur entete-contenu">
          <div className="entete-identite">
            <a className="logo" href="#accueil">Mélanie Chevallier</a>
            <button
              className="bouton-theme"
              type="button"
              aria-label="Mode sombre"
              aria-pressed={modeSombre}
              title={modeSombre ? 'Passer en mode clair' : 'Passer en mode sombre'}
              onClick={() => setModeSombre(!modeSombre)}
            >
              {modeSombre ? (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42m0-14.14-1.42 1.42M6.35 17.65l-1.42 1.42" />
                </svg>
              ) : (
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 14.3A8.5 8.5 0 0 1 9.7 4 8.5 8.5 0 1 0 20 14.3Z" />
                </svg>
              )}
            </button>
          </div>
          <button
            className="bouton-menu"
            type="button"
            aria-label="Menu"
            aria-controls="navigation-principale"
            aria-expanded={menuOuvert}
            title={menuOuvert ? 'Fermer le menu' : 'Ouvrir le menu'}
            onClick={() => setMenuOuvert(!menuOuvert)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {menuOuvert ? <path d="M5 5l14 14M19 5 5 19" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
          <nav id="navigation-principale" className="navigation-principale" aria-label="Navigation principale" data-ouvert={menuOuvert}>
            <ul>
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} onClick={() => setMenuOuvert(false)}>{section.titre}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      <nav className="navigation-laterale" aria-label="Accès rapide aux sections">
        <ul>
          {sections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-label={section.titre}
                aria-current={sectionActive === section.id ? 'location' : undefined}
              >
                <span className="navigation-laterale-titre" aria-hidden="true">{section.titre}</span>
                <span className="navigation-laterale-repere" aria-hidden="true">{section.repere}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <main id="contenu">
        <Accueil />
        <Apropos />
        <Competences />
        <Projets />
        <Parcours />
        <Contact />
      </main>
      <footer className="pied-de-page">
        <div className="conteneur pied-contenu">
          <details className="mentions-legales">
            <summary>Mentions légales</summary>
            <div className="mentions-legales-contenu">
              <p>
                <strong>Éditrice du site</strong><br />
                Mélanie Chevallier<br />
                Contact : <a href="mailto:melanie.chevallier.pro@gmail.com">melanie.chevallier.pro@gmail.com</a>
              </p>
              <p>
                <strong>Hébergement</strong><br />
                Vercel Inc.<br />
                440 N Barranca Avenue #4133<br />
                Covina, CA 91723, États-Unis<br />
                <a href="https://vercel.com">vercel.com</a>
              </p>
            </div>
          </details>
          <p className="pied-identite">Mélanie Chevallier · Développeuse web</p>
          <a href="#accueil">Retour en haut ↑</a>
        </div>
      </footer>
    </div>
  )
}

export default App
