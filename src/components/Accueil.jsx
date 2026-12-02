import '../styles/Accueil.css'

function Accueil() {
  return (
    <section id="accueil" className="accueil">
      <div className="conteneur">
        <p className="sur-titre">Junior · Développeuse web front-end</p>
        <h1>Je donne vie à vos idées.</h1>
        <p className="accueil-introduction">
          Après plusieurs années dans la vente, je me suis formée au développement
          web. J’aime concevoir des interfaces et améliorer leur accessibilité,
          leurs performances et leur référencement.
        </p>
        <div className="accueil-actions">
          <a className="bouton bouton-principal" href="#projets">Voir mes projets</a>
          <a className="bouton" href="#contact">Me contacter</a>
        </div>
        <ul className="accueil-reperes">
          <li><strong>Technologies</strong>HTML, CSS, JavaScript, React</li>
          <li><strong>Formation</strong>Développement web · OpenClassrooms</li>
          <li><strong>Lieu</strong>Deux-Sèvres · Télétravail possible</li>
        </ul>
      </div>
    </section>
  )
}

export default Accueil
