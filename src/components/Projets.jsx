import { useEffect, useRef, useState } from 'react'
import '../styles/Projets.css'
import bookiAccueil from '../assets/projets/booki-accueil.webp'
import bookiActivites from '../assets/projets/booki-activites.webp'
import sophieAccueil from '../assets/projets/sophie-bluel-accueil.webp'
import sophieProjets from '../assets/projets/sophie-bluel-projets.webp'
import ninaAccueil from '../assets/projets/nina-accueil.webp'
import ninaPortfolio from '../assets/projets/nina-portfolio.webp'
import kasaAccueil from '../assets/projets/kasa-accueil.webp'
import kasaLogement from '../assets/projets/kasa-logement.webp'
import grimoireAccueil from '../assets/projets/grimoire-accueil.webp'
import grimoireConnexion from '../assets/projets/grimoire-connexion.webp'
import qwantaMaquette from '../assets/projets/qwanta-maquette.webp'
import qwantaVeille from '../assets/projets/qwanta-veille.webp'
import logoHtml from '../assets/logos/html5.svg'
import logoCss from '../assets/logos/css.svg'
import logoJavascript from '../assets/logos/javascript.svg'
import logoReact from '../assets/logos/react.svg'

const logosTechnologies = {
  HTML: logoHtml,
  CSS: logoCss,
  JavaScript: logoJavascript,
  React: logoReact,
}

const projets = [
  {
    titre: "Booki, site de recherche d'hébergements et d'activités",
    categorie: 'Pages web responsives',
    contexte: "Booki est un projet de formation visant à présenter des hébergements et des activités. L'objectif était d'intégrer l'interface à partir de maquettes pour ordinateur, tablette et mobile.",
    realisations: "J'ai développé la page en HTML et CSS en adaptant sa mise en page aux différentes tailles d'écran.",
    competences: "Ce projet m'a permis de pratiquer l'intégration de maquettes et le responsive design.",
    resultat: "Une interface présentant les hébergements et les activités, adaptée à plusieurs formats d'écran.",
    amelioration: "Approfondir les tests d'accessibilité et la navigation au clavier.",
    technologies: ['HTML', 'CSS', 'Responsive'],
    images: [      { src: bookiAccueil, largeur: 1075, hauteur: 768, alt: 'Accueil du site Booki avec formulaire de recherche, filtres et cartes de logements à Marseille' },
      { src: bookiActivites, largeur: 1930, hauteur: 768, alt: 'Section présentant plusieurs activités et lieux touristiques à Marseille' },
    ],
    lien: 'https://github.com/MelMiahal/Booki_Melanie_Chevallier',
    nouvelOnglet: true,
    libelleLien: 'Voir le code sur GitHub : Booki',
  },
  {
    titre: 'Sophie Bluel, portfolio d’architecte d’intérieur',
    categorie: 'JavaScript dynamique',
    contexte: 'Le projet consistait à rendre dynamique le portfolio d’une architecte d’intérieur à partir d’une interface existante.',
    realisations: 'J’ai développé en JavaScript une galerie reliée à une API, des filtres par catégorie, une connexion administrateur et une modale d’ajout de médias.',
    competences: 'J’ai pratiqué la manipulation du DOM, les échanges avec une API et la gestion d’interactions utilisateur.',
    resultat: 'Une galerie dynamique et une interface permettant d’administrer les projets.',
    amelioration: 'Ajouter des tests automatisés pour vérifier les principales fonctionnalités.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'API'],
    images: [
      { src: sophieAccueil, largeur: 1859, hauteur: 768, alt: 'Page d’accueil du portfolio de Sophie Bluel, architecte d’intérieur' },
      { src: sophieProjets, largeur: 1333, hauteur: 768, alt: 'Galerie des projets de Sophie Bluel avec filtres par catégorie' },
    ],
    lien: 'https://github.com/MelMiahal/Portfolio_Sophie_Bluel',
    nouvelOnglet: true,
    libelleLien: 'Voir le code sur GitHub : Sophie Bluel',
  },
  {
    titre: 'Nina Carducci, site de photographe',
    categorie: 'Optimisation',
    contexte: 'Ce projet consistait à améliorer les performances, le référencement et l’accessibilité du site existant d’une photographe.',
    realisations: 'J’ai réalisé des audits, optimisé les images et les ressources, amélioré le balisage SEO et apporté des corrections à la galerie.',
    competences: 'J’ai appris à analyser les résultats de Lighthouse et WAVE, puis à prioriser des actions d’optimisation.',
    resultat: 'Dans mes mesures Lighthouse, la performance est passée de 74 à 99 et le SEO de 73 à 100.',
    amelioration: 'Reprendre les trois problèmes de contraste encore signalés par WAVE.',
    technologies: ['HTML', 'CSS', 'JavaScript', 'Lighthouse', 'WAVE'],
    images: [
      { src: ninaAccueil, largeur: 1196, hauteur: 768, alt: 'Page d’accueil du site de Nina Carducci avec un carrousel de photographies de mariage' },
      { src: ninaPortfolio, largeur: 986, hauteur: 768, alt: 'Galerie du site de Nina Carducci avec filtres par catégorie' },
    ],
    lien: 'https://github.com/MelMiahal/Nina_Carducci_photographe',
    nouvelOnglet: true,
    libelleLien: 'Voir le code sur GitHub : Nina Carducci, site de photographe',
  },
  {
    titre: 'Kasa, application de location',
    categorie: 'React',
    contexte: 'Kasa est une application de présentation de logements. L’objectif était de créer une interface responsive avec React à partir de maquettes et de données locales.',
    realisations: 'J’ai développé les pages de logement, un carrousel de photos, des accordéons et une page d’erreur 404, avec React Router pour la navigation.',
    competences: 'Ce projet m’a permis de pratiquer les composants React, les routes et l’utilisation de données JSON.',
    resultat: 'Une application permettant de consulter les logements et leurs informations.',
    amelioration: 'Ajouter des tests automatisés pour sécuriser les fonctionnalités.',
    technologies: ['React', 'React Router', 'Vite', 'Sass'],
    images: [
      { src: kasaAccueil, largeur: 1247, hauteur: 768, alt: 'Page d’accueil de Kasa avec une bannière et une grille de logements' },
      { src: kasaLogement, largeur: 1112, hauteur: 768, alt: 'Page d’un logement Kasa avec carrousel de photos et accordéons' },
    ],
    lien: 'https://github.com/MelMiahal/Projet_React_Kasa',
    nouvelOnglet: true,
    libelleLien: 'Voir le code sur GitHub : Kasa, application de location',
  },
  {
    titre: 'Mon Vieux Grimoire, site de notation de livres',
    categorie: 'Back-end',
    contexte: 'Une chaîne de librairies souhaitait un site où les membres peuvent ajouter et noter des livres. Le front-end était fourni ; ma mission portait sur le back-end.',
    realisations: 'J’ai développé une API avec Node.js, Express et MongoDB, avec authentification, gestion des livres et optimisation des images.',
    competences: 'J’ai pratiqué la création de routes API, la gestion d’une base de données et la protection des opérations nécessitant une connexion.',
    resultat: 'Un back-end permettant notamment l’inscription, la connexion, la consultation et la notation des livres.',
    amelioration: 'Renforcer les tests automatisés des routes et des cas d’erreur.',
    technologies: ['Node.js', 'Express', 'MongoDB', 'API REST'],
    images: [
      { src: grimoireAccueil, largeur: 1024, hauteur: 768, alt: 'Page d’accueil de Mon Vieux Grimoire présentant des livres et leurs notes' },
      { src: grimoireConnexion, largeur: 951, hauteur: 768, alt: 'Formulaire de connexion et d’inscription de Mon Vieux Grimoire' },
    ],
    lien: 'https://github.com/MelMiahal/Mon_Vieux_Grimoire',
    nouvelOnglet: true,
    libelleLien: 'Voir le code sur GitHub : Mon Vieux Grimoire',
  },
  {
    titre: 'Qwanta, planification de projet',
    categorie: 'Planification',
    contexte: 'Qwanta souhaitait préparer le développement de Menu Maker, un outil permettant aux restaurateurs de créer et mettre en page leurs menus.',
    realisations: 'J’ai effectué une veille, rédigé des spécifications techniques et organisé les besoins dans un Kanban.',
    competences: 'Ce projet m’a permis de pratiquer l’analyse des besoins, la recherche de solutions techniques et le découpage d’un projet.',
    resultat: 'Des spécifications et un tableau de suivi comprenant 16 user stories découpées en 29 tâches. Le travail portait sur la préparation du projet, pas sur le développement du site.',
    amelioration: 'Actualiser les estimations et les choix techniques avant un éventuel développement.',
    technologies: ['Notion', 'Kanban', 'Veille', 'Spécifications'],
    images: [
      { src: qwantaMaquette, largeur: 1246, hauteur: 493, alt: 'Maquette fournie du site de création de menus pour restaurateurs' },
      { src: qwantaVeille, largeur: 610, hauteur: 703, classe: 'projet-image-veille', alt: 'Sources de veille technologique organisées en deux catégories' },
    ],
    lien: 'https://cloud-mountain-2de.notion.site/41c9147556ef801eb8f9dcf7d3fb5d69?v=41c9147556ef80459e6e000cd804a2cc',
    libelleLien: 'Voir le tableau de suivi de Qwanta',
  },
]

function Projets() {
  const carrousel = useRef(null)
  const [projetActif, setProjetActif] = useState(0)
  const [detailsOuverts, setDetailsOuverts] = useState(false)

  useEffect(() => {
    const element = carrousel.current

    function actualiserNavigation() {
      if (element.clientWidth > 0) {
        const index = Math.round(element.scrollLeft / element.clientWidth)
        setProjetActif(Math.max(0, Math.min(index, projets.length - 1)))
      }
    }

    element.addEventListener('scroll', actualiserNavigation)
    const observateur = new ResizeObserver(actualiserNavigation)
    observateur.observe(element)

    return () => {
      element.removeEventListener('scroll', actualiserNavigation)
      observateur.disconnect()
    }
  }, [])

  function afficherProjet(index) {
    const element = carrousel.current
    element.scrollTo({ left: index * element.clientWidth, behavior: 'instant' })
    setProjetActif(index)
  }

  return (
    <section id="projets" className="projets" aria-labelledby="titre-projets">
      <div className="conteneur">
        <div className="section-titre">
          <span className="section-numero" aria-hidden="true">03</span>
          <h2 id="titre-projets">Projets</h2>
        </div>
        <div
          id="liste-projets"
          className="projets-carrousel"
          ref={carrousel}
          role="region"
          aria-label="Projets à faire défiler"
          tabIndex={0}
        >
          {projets.map((projet, index) => (
            <article className="projet-carte" key={projet.titre}>
              {projet.images ? (
                <div className="projet-images">
                  {projet.images.map((image) => (
                    <img
                      key={image.src}
                      className={image.classe}
                      src={image.src}
                      width={image.largeur}
                      height={image.hauteur}
                      alt={image.alt}
                      loading="lazy"
                    />
                  ))}
                </div>
              ) : (
                <div className="projet-visuel">{projet.visuel}</div>
              )}
              <div>
                <p className="projet-categorie">
                  Projet {index + 1} sur {projets.length} · {projet.categorie}
                </p>
                <h3>{projet.titre}</h3>
                <dl className="projet-details">
                  <div><dt>Contexte et objectif</dt><dd>{projet.contexte}</dd></div>
                  <div><dt>Réalisation</dt><dd>{projet.realisations}</dd></div>
                </dl>
                <ul className="projet-technologies" aria-label="Technologies et outils">
                  {projet.technologies.map((technologie) => (
                    <li key={technologie}>
                      {logosTechnologies[technologie] && (
                        <img src={logosTechnologies[technologie]} alt="" width="20" height="20" />
                      )}
                      {technologie}
                    </li>
                  ))}
                </ul>
                <a
                  className="projet-lien"
                  href={projet.lien}
                  target={projet.nouvelOnglet ? '_blank' : undefined}
                  rel={projet.nouvelOnglet ? 'noopener noreferrer' : undefined}
                >
                  {projet.libelleLien}{projet.nouvelOnglet && ' (nouvel onglet)'}
                </a>
              </div>
            </article>
          ))}
        </div>
        <div className="projet-suite">
          <button
            type="button"
            className="projet-suite-bouton"
            aria-expanded={detailsOuverts}
            aria-controls="details-projet"
            onClick={() => setDetailsOuverts(!detailsOuverts)}
          >
            <span className="projet-suite-fleche" aria-hidden="true">▸</span>
            En savoir plus sur {projets[projetActif].titre}
          </button>
          <div id="details-projet" className="projet-suite-panneau" data-ouvert={detailsOuverts}>
            <div className="projet-suite-interieur">
              <dl className="projet-details projet-details-suite">
                <div><dt>Compétences développées</dt><dd>{projets[projetActif].competences}</dd></div>
                <div><dt>Résultat</dt><dd>{projets[projetActif].resultat}</dd></div>
                <div><dt>Amélioration possible</dt><dd>{projets[projetActif].amelioration}</dd></div>
              </dl>
            </div>
          </div>
        </div>
        <div className="projets-navigation" aria-label="Navigation des projets">
          <button
            type="button"
            className="projets-fleche"
            aria-label="Projet précédent"
            aria-controls="liste-projets"
            onClick={() => afficherProjet((projetActif - 1 + projets.length) % projets.length)}
          >
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <div className="projets-points">
            {projets.map((projet, index) => (
              <button
                type="button"
                className="projets-point"
                key={projet.titre}
                aria-label={`Afficher le projet ${index + 1} : ${projet.titre}`}
                aria-controls="liste-projets"
                aria-current={projetActif === index ? 'true' : undefined}
                onClick={() => afficherProjet(index)}
              />
            ))}
          </div>
          <button
            type="button"
            className="projets-fleche"
            aria-label="Projet suivant"
            aria-controls="liste-projets"
            onClick={() => afficherProjet((projetActif + 1) % projets.length)}
          >
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24">
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Projets
