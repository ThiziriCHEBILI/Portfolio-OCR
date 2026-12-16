import "./Contact.scss";

function Contact({ text }) {
  return (
    <section id="contact" className="contact">
      <h2 className="section-title">Me contacter</h2>
      <p className="section-intro">{text}</p>

      <div className="contact__content">
        <ul className="contact__list">
          <li>
            <i className="fa-solid fa-location-dot" aria-hidden="true"></i>
            Limoges, France
          </li>
          <li>
            <i className="fa-solid fa-phone" aria-hidden="true"></i>
            <a href="tel:+33759606963">07 59 60 69 63</a>
          </li>
          <li>
            <i className="fa-solid fa-envelope" aria-hidden="true"></i>
            <a href="mailto:sahel.thiziri4@gmail.com">
              sahel.thiziri4@gmail.com
            </a>
          </li>
        </ul>

        <div>
          <h3 className="contact__subtitle">Retrouvez-moi</h3>
          <div className="contact__socials">
            <a
              className="contact__social"
              href="https://github.com/ThiziriCHEBILI"
              target="_blank"
              rel="noopener"
            >
              <i className="fa-brands fa-github" aria-hidden="true"></i>
              <span className="sr-only">GitHub (nouvel onglet)</span>
            </a>
            <a
              className="contact__social"
              href="https://www.linkedin.com/in/thizirichebili"
              target="_blank"
              rel="noopener"
            >
              <i className="fa-brands fa-linkedin" aria-hidden="true"></i>
              <span className="sr-only">LinkedIn (nouvel onglet)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
