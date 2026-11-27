import Reveal from "./Reveal.jsx";

export default function ProjectCard({ project }) {
  const { kind, title, description, tags, image, live, code } = project;
  return (
    <Reveal as="article" className="pj">
      <a className="fr" href={live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${title}`}>
        <div className="bar">
          <i />
          <i />
          <i />
        </div>
        <img src={image} alt={`${title} screenshot`} loading="lazy" />
      </a>
      <div>
        <small>{kind}</small>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="ch">
          {tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="lk">
          <a href={live} target="_blank" rel="noopener noreferrer">
            Live site
          </a>
          <a href={code} target="_blank" rel="noopener noreferrer">
            Code
          </a>
        </div>
      </div>
    </Reveal>
  );
}
