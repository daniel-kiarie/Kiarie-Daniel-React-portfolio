import { Link } from "react-router-dom";

const Card = ({ title, description, tech, isLive }) => {
  return (
    <article className={`project-card ${isLive ? "project-card--live" : ""}`}>
      {isLive && <span className="live-badge">● Live</span>}
      <h3 className="project-card__title">{title}</h3>
      <p className="project-card__desc">{description}</p>
      <div className="project-card__tech">
        {tech.map((t) => (
          <span key={t} className="tech-tag">
            {t}
          </span>
        ))}
      </div>
      <Link
        to="/projects"
        className="btn btn--primary btn--sm"
        style={{ marginTop: "1rem" }}
      >
        Details
      </Link>
    </article>
  );
};

export default Card;
