import "./Journey.scss";

function Journey({ intro, journey }) {
  return (
    <section id="journey" className="journey">
      <h2 className="section-title">Mon parcours</h2>
      <p className="section-intro">{intro}</p>

      <ol className="timeline">
        {journey.map((item) => (
          <li className="timeline__item" key={item.title}>
            <p className="timeline__date">{item.date}</p>
            <h3 className="timeline__title">{item.title}</h3>
            <p className="timeline__place">{item.place}</p>
            <p className="timeline__text">{item.text}</p>
          </li>
        ))}
      </ol>

      <div className="journey__cv">
        <p className="journey__cv-text">
          Envie d'en savoir plus sur mon parcours ? Retrouvez toutes mes
          expériences dans mon CV.
        </p>
        <a
          className="btn btn--primary"
          href="/cv/cv-thiziri-sahel.pdf"
          target="_blank"
          rel="noopener"
        >
          Voir mon CV<span className="sr-only"> (PDF, nouvel onglet)</span>
        </a>
      </div>
    </section>
  );
}

export default Journey;
