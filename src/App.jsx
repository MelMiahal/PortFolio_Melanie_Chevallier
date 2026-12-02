import { useState } from 'react'
import Accueil from './components/Accueil.jsx'
import Apropos from './components/Apropos.jsx'
import Competences from './components/Competences.jsx'
import Projets from './components/Projets.jsx'
import Parcours from './components/Parcours.jsx'
import Contact from './components/Contact.jsx'
import './styles/App.css'

function App() {
  const [modeSombre, setModeSombre] = useState(false)

  return (
    <div className="site" data-theme={modeSombre ? 'sombre' : 'clair'}>
      <a className="lien-evitement" href="#contenu">Aller au contenu</a>
      <header className="entete">
        <div className="conteneur entete-contenu">
          <a className="logo" href="#accueil">Mélanie Chevallier</a>
          <nav aria-label="Navigation principale">
            <ul>
              <li><a href="#accueil">Accueil</a></li>
              <li><a href="#a-propos">À propos</a></li>
              <li><a href="#competences">Compétences</a></li>
              <li><a href="#projets">Projets</a></li>
              <li><a href="#parcours">Parcours</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
          <button
            className="bouton-theme"
            type="button"
            aria-pressed={modeSombre}
            onClick={() => setModeSombre(!modeSombre)}
          >
            Mode sombre
          </button>
        </div>
      </header>

      <main id="contenu">
        <Accueil />
        <Apropos />
        <Competences />
        <Projets />
        <Parcours />
        <Contact />
      </main>
      <footer className="pied-de-page">
        <div className="conteneur">Mélanie Chevallier</div>
      </footer>
    </div>
  )
}

export default App
