import "./About.scss";

function formatBoldText(text) {
  const parts = text.split(/(\*\*.*?\*\*)/g);

  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }
    return part;
  });
}

function About({ about }) {
  return (
    <section id="about" className="about">
      <h2 className="section-title">À propos</h2>
      <div className="about__content">
        <div className="about__photo">
          <img
            src="/images/photo.webp"
            alt="Photo de Thiziri SAHEL"
            width="250"
            height="326"
          />
        </div>
        <div className="about__text">
          {about.map((paragraph, index) => (
            <p key={index}>{formatBoldText(paragraph)}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default About;
