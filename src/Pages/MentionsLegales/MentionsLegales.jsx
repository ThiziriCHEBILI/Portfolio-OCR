import { useEffect } from "react";
import { Link } from "react-router-dom";

function MentionsLegales() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal">
      <meta name="robots" content="noindex" />
      <title>Mentions légales | Thiziri SAHEL</title>

      <Link className="legal__back" to="/">
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Retour au
        portfolio
      </Link>
      <h1 className="section-title">Mentions légales</h1>

      <h2>Éditrice du site</h2>
      <p>
        Thiziri SAHEL, développeuse web
        <br />
        E-mail :{" "}
        <a href="mailto:sahel.thiziri4@gmail.com">sahel.thiziri4@gmail.com</a>
      </p>

      <h2>Responsable de publication</h2>
      <p>Thiziri SAHEL</p>

      <h2>Hébergement</h2>
      <p>
        Netlify, Inc.
        <br />
        512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis
        <br />
        Site :{" "}
        <a href="https://www.netlify.com" target="_blank" rel="noopener">
          www.netlify.com
        </a>
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Les textes, le code et le logo de ce site appartiennent à Thiziri SAHEL,
        à l'exception des marques, icônes (Devicon, Font Awesome) et maquettes
        pédagogiques appartenant à leurs auteurs respectifs. Toute reproduction
        sans accord écrit est interdite.
      </p>

      <h2>Limitation de responsabilité</h2>
      <p>
        L'éditrice s'efforce d'assurer l'exactitude et la mise à jour des
        informations diffusées sur ce site, mais ne saurait garantir leur
        exhaustivité ni l'absence d'erreur. L'utilisation des informations se
        fait sous la seule responsabilité de l'utilisateur.
      </p>

      <h2>Droit applicable</h2>
      <p>
        Ce site est soumis au droit français. En cas de litige, les tribunaux de
        Limoges sont compétents.
      </p>
    </main>
  );
}

export default MentionsLegales;
