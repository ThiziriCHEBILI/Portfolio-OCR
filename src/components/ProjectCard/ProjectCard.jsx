import "./ProjectCard.scss";

function ProjectCard(props) {
  return (
    <article className="project">
      <div className="project__image">
        <img
          src={props.image}
          alt={`Aperçu du projet ${props.name}`}
          width="600"
          height="300"
          loading="lazy"
        />
      </div>
      <div className="project__body">
        <h3 className="project__title">{props.name}</h3>
        <p className="project__desc">{props.desc}</p>
        <p className="project__techs">{props.techs.join(" · ")}</p>
        <a
          href={props.github}
          className="project__link"
          target="_blank"
          rel="noopener"
        >
          Voir sur GitHub
          <span className="sr-only"> du projet {props.name}</span> →
        </a>
      </div>
      <span
        className={
          props.type === "Personnel"
            ? "project__badge project__badge--perso"
            : "project__badge"
        }
      >
        {props.type}
      </span>
    </article>
  );
}

export default ProjectCard;
