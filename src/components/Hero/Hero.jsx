import "./Hero.scss";

function Hero({ profile }) {
  return (
    <section id="hero" className="hero">
      <div className="hero__text">
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__job">{profile.job}</p>
        <p className="hero__tagline">{profile.tagline}</p>
        <div className="hero__buttons">
          <a href="#projects" className="btn btn--primary">
            Voir mes projets
          </a>
          <a href="#contact" className="btn btn--secondary">
            Démarrer un projet
          </a>
        </div>
      </div>
      <img
        className="hero__logo"
        src="/logos/logo.webp"
        alt=""
        width="420"
        height="420"
      />
    </section>
  );
}

export default Hero;
