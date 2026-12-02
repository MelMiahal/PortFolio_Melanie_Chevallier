import '../styles/Contact.css'

function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="titre-contact">
      <div className="conteneur">
        <div className="section-titre">
          <span className="section-numero" aria-hidden="true">05</span>
          <h2 id="titre-contact">Contact</h2>
        </div>
        <div className="contact-bloc">
          <h3>Parlons de votre projet</h3>
          <p>Un message, une question, une opportunité : je réponds avec plaisir.</p>
          <div className="contact-actions">
            <a className="bouton" href="mailto:melanie.chevallier.pro@gmail.com">
              melanie.chevallier.pro@gmail.com
            </a>
            <a className="bouton" href="https://github.com/MelMiahal">
              Mon profil GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
