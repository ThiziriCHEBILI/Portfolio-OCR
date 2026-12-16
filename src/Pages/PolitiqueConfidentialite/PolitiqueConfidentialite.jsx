import { useEffect } from "react";
import { Link } from "react-router-dom";

function PolitiqueConfidentialite() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main className="legal">
      <meta name="robots" content="noindex" />
      <title>Politique de confidentialité | Thiziri SAHEL</title>

      <Link className="legal__back" to="/">
        <i className="fa-solid fa-arrow-left" aria-hidden="true"></i> Retour au
        portfolio
      </Link>
      <h1 className="section-title">Politique de confidentialité</h1>

      <h2>Responsable du traitement</h2>
      <p>
        Thiziri SAHEL
        <br />
        Contact :{" "}
        <a href="mailto:sahel.thiziri4@gmail.com">sahel.thiziri4@gmail.com</a>
      </p>

      <h2>Données collectées</h2>
      <p>
        Ce site n'a pas de formulaire et ne collecte aucune donnée personnelle.
        Si vous m'écrivez par e-mail, votre adresse et votre message servent
        uniquement à vous répondre et ne sont jamais partagés.
      </p>

      <h2>Cookies</h2>
      <p>Ce site n'utilise aucun cookie et aucun outil de mesure d'audience.</p>

      <h2>Services externes</h2>
      <p>
        Pour afficher les polices et les icônes, le site charge des fichiers
        depuis Google Fonts et cdnjs (ce qui transmet techniquement votre
        adresse IP à ces services, parfois situés aux États-Unis). Comme pour
        tout site, l'hébergeur Netlify peut également enregistrer votre adresse
        IP dans ses journaux techniques à des fins de sécurité.
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Les e-mails reçus sont conservés au maximum 3 ans après notre dernier
        échange, puis supprimés.
      </p>

      <h2>Vos droits</h2>
      <p>
        Vous pouvez demander l'accès, la correction ou la suppression de vos
        données en m'écrivant à{" "}
        <a href="mailto:sahel.thiziri4@gmail.com">sahel.thiziri4@gmail.com</a>.
        En cas de réclamation, vous pouvez contacter la{" "}
        <a href="https://www.cnil.fr" target="_blank" rel="noopener">
          CNIL
        </a>
        .
      </p>
    </main>
  );
}

export default PolitiqueConfidentialite;
