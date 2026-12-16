import "./Skills.scss";

function Skills({ intro, skills, practices }) {
  return (
    <section id="skills" className="skills">
      <h2 className="section-title">Compétences</h2>
      <p className="section-intro">{intro}</p>

      <div className="skills__grid">
        {skills.map((item) => (
          <article className="skills__card" key={item.title}>
            <h3 className="skills__title">{item.title}</h3>
            <ul className="skills__list">
              {item.items.map((skill) => (
                <li className="skills__tag" key={skill.name}>
                  {skill.icon && (
                    <img
                      src={skill.icon}
                      alt=""
                      width="18"
                      height="18"
                      loading="lazy"
                    />
                  )}
                  {skill.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <ul className="practices">
        {practices.map((practice) => (
          <li className="practice" key={practice.title}>
            <span className="practice__icon">
              <i className={`fa-solid ${practice.icon}`} aria-hidden="true"></i>
            </span>
            <h3 className="practice__title">{practice.title}</h3>
            <p className="practice__text">{practice.text}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Skills;
