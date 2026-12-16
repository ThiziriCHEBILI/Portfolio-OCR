import "./Header.scss";

function Header() {
  return (
    <header className="header">
      <a href="#hero" className="header__logo">
        <img
          src="/logos/logo.webp"
          alt="Thiziri SAHEL, retour à l'accueil"
          width="56"
          height="56"
        />
      </a>

      <nav className="header__nav" id="menu" aria-label="Navigation principale">
        <ul className="header__list">
          <li>
            <a href="#about">À propos</a>
          </li>
          <li>
            <a href="#skills">Compétences</a>
          </li>
          <li>
            <a href="#projects">Projets</a>
          </li>
          <li>
            <a href="#journey">Parcours</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
