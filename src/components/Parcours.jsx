import '../styles/Parcours.css'

function Parcours() {
  return (
    <section id="parcours" className="parcours" aria-labelledby="titre-parcours">
      <div className="conteneur">
        <div className="section-titre">
          <span className="section-numero" aria-hidden="true">04</span>
          <h2 id="titre-parcours">Ma formation en développement web</h2>
        </div>
        <p className="parcours-introduction">Mon bilan de formation OpenClassrooms, projet par projet.</p>
        <ol className="parcours-etapes" role="list">
          <li>
            <div>
              <div className="parcours-en-tete">
                <h3>Pages web responsives</h3>
                <span className="parcours-validation"><span aria-hidden="true">✓</span> Validé le <time dateTime="2026-07-29">29/07/2026</time></span>
              </div>
              <p>HTML et CSS, intégration de maquettes.</p>
            </div>
          </li>
          <li>
            <div>
              <div className="parcours-en-tete">
                <h3>JavaScript dynamique</h3>
                <span className="parcours-validation"><span aria-hidden="true">✓</span> Validé le <time dateTime="2026-09-07">07/09/2026</time></span>
              </div>
              <p>DOM, API, connexion et modale.</p>
            </div>
          </li>
          <li>
            <div>
              <div className="parcours-en-tete">
                <h3>Optimisation</h3>
                <span className="parcours-validation"><span aria-hidden="true">✓</span> Validé le <time dateTime="2026-09-23">23/09/2026</time></span>
              </div>
              <p>Audits, accessibilité et référencement.</p>
            </div>
          </li>
          <li>
            <div>
              <div className="parcours-en-tete">
                <h3>React</h3>
                <span className="parcours-validation"><span aria-hidden="true">✓</span> Validé le <time dateTime="2026-10-20">20/10/2026</time></span>
              </div>
              <p>Kasa avec React Router.</p>
            </div>
          </li>
          <li>
            <div>
              <div className="parcours-en-tete">
                <h3>Back-end</h3>
                <span className="parcours-validation"><span aria-hidden="true">✓</span> Validé le <time dateTime="2026-11-14">14/11/2026</time></span>
              </div>
              <p>Express, MongoDB et authentification.</p>
            </div>
          </li>
          <li>
            <div>
              <div className="parcours-en-tete">
                <h3>Planification</h3>
                <span className="parcours-validation"><span aria-hidden="true">✓</span> Validé le <time dateTime="2026-11-26">26/11/2026</time></span>
              </div>
              <p>Veille, spécifications et Kanban.</p>
            </div>
          </li>
        </ol>
      </div>
    </section>
  )
}

export default Parcours
