import '../styles/Competences.css'

function Competences() {
  return (
    <section id="competences" className="competences" aria-labelledby="titre-competences">
      <div className="conteneur">
        <div className="section-titre">
          <span className="section-numero" aria-hidden="true">02</span>
          <h2 id="titre-competences">Compétences</h2>
        </div>
        <p>Mon inventaire, classé par niveau.</p>
        <div className="competences-grille">
          <article className="competences-carte">
            <div className="competences-en-tete">
              <h3>Pratiqué</h3>
              <span className="competences-niveau" aria-hidden="true">
                <span className="actif"></span><span className="actif"></span><span className="actif"></span>
              </span>
            </div>
            <p className="competences-statut">Utilisé en projet validé</p>
            <ul className="competences-liste">
              <li>HTML</li>
              <li>CSS responsive</li>
              <li>JavaScript</li>
              <li>DOM</li>
              <li>API</li>
              <li>React</li>
              <li>React Router</li>
              <li>Vite</li>
              <li>Lighthouse</li>
              <li>WAVE</li>
              <li>SEO</li>
              <li>Git</li>
              <li>GitHub</li>
            </ul>
          </article>
          <article className="competences-carte competences-carte-bases">
            <div className="competences-en-tete">
              <h3>Bases</h3>
              <span className="competences-niveau" aria-hidden="true">
                <span className="actif"></span><span className="actif"></span><span></span>
              </span>
            </div>
            <p className="competences-statut">Vu en formation, en progression</p>
            <ul className="competences-liste">
              <li>Node.js</li>
              <li>Express</li>
              <li>MongoDB</li>
              <li>Mongoose</li>
              <li>API REST</li>
              <li>MVC</li>
            </ul>
          </article>
          <article className="competences-carte competences-carte-decouverte">
            <div className="competences-en-tete">
              <h3>À débloquer</h3>
              <span className="competences-niveau" aria-hidden="true">
                <span className="actif"></span><span></span><span></span>
              </span>
            </div>
            <p className="competences-statut">À découvrir ou approfondir</p>
            <ul className="competences-liste">
              <li>Tests</li>
              <li>TypeScript</li>
              <li>PHP</li>
              <li>Symfony</li>
            </ul>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Competences
