import { Link } from "react-router-dom";
import "./Footer.scss";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__col">
          <p className="footer__name">Thiziri SAHEL</p>
          <p>Développeuse web à Limoges</p>
          <p className="footer__qualities">
            Curieuse · Autonome · Souci du détail
          </p>
        </div>
        <div className="footer__col">
          <h3 className="footer__title">Légal</h3>
          <Link to="/mentions-legales">Mentions légales</Link>
          <Link to="/politique-de-confidentialite">
            Politique de confidentialité
          </Link>
        </div>
      </div>
      <p className="footer__copyright">
        © 2026 Thiziri SAHEL. Tous droits réservés.
      </p>
    </footer>
  );
}

export default Footer;
