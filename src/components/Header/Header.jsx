import { useState } from "react";
import "./Header.scss";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  function closeMenu() {
    setIsOpen(false);
  }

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

      <button
        className="header__menu-btn"
        aria-expanded={isOpen}
        aria-controls="menu"
        aria-label="Menu"
        onClick={() => setIsOpen(!isOpen)}
      >
        <i className="fa-solid fa-bars" aria-hidden="true"></i>
      </button>

      <nav
        className={isOpen ? "header__nav is-open" : "header__nav"}
        id="menu"
        aria-label="Navigation principale"
      >
        <ul className="header__list">
          <li>
            <a href="#about" onClick={closeMenu}>
              À propos
            </a>
          </li>
          <li>
            <a href="#skills" onClick={closeMenu}>
              Compétences
            </a>
          </li>
          <li>
            <a href="#projects" onClick={closeMenu}>
              Projets
            </a>
          </li>
          <li>
            <a href="#journey" onClick={closeMenu}>
              Parcours
            </a>
          </li>
          <li>
            <a href="#contact" onClick={closeMenu}>
              Contact
            </a>
          </li>
        </ul>
      </nav>
      {isOpen && <div className="header__overlay" onClick={closeMenu}></div>}
    </header>
  );
}

export default Header;
