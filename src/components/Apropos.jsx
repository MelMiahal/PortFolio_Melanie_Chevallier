import '../styles/Apropos.css'

function Apropos() {
  return (
    <section id="a-propos" className="a-propos" aria-labelledby="titre-a-propos">
      <div className="conteneur">
        <div className="section-titre">
          <span className="section-numero" aria-hidden="true">01</span>
          <h2 id="titre-a-propos">À propos et loisirs</h2>
        </div>
        <div className="a-propos-cartes">
          <article className="carte">
            <h3>Mon parcours</h3>
            <p>
              Après plusieurs années comme responsable et cheffe de vente, j’ai
              choisi de me former au développement web, attirée par la création
              et les nouvelles technologies.
            </p>
            <p>
              Les projets réalisés pendant ma formation OpenClassrooms me
              permettent de mettre mes nouvelles compétences en pratique. Parmi
              mes projets, j’ai notamment développé l’application Kasa avec React
              et optimisé le site de Nina Carducci pour améliorer ses performances
              et son référencement. Je continue à explorer les métiers du web
              pour préciser l’orientation professionnelle qui me correspond.
            </p>
          </article>
          <article className="carte">
            <h3>Hors écran</h3>
            <p>
              J’aime les jeux vidéo (MMO, jeux cosy et RPG), la lecture de tous
              genres (en moyenne quatre livres par mois), les animés et les films,
              avec un faible pour l’horreur et l’épouvante.
            </p>
            <h4 className="personnalite-titre">Ma personnalité</h4>
            <p>
              Curieuse depuis l’enfance, j’aime laisser libre cours à mon
              imagination. Mon expérience dans la vente m’a appris à relever des
              défis et à sortir de ma zone de confort.
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}

export default Apropos
