import { stats } from "../data/site.js";

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="w">
        <span className="tag">
          <b />
          Available for new projects
        </span>
        <h1>
          Websites that make your business look <em>unmissable.</em>
        </h1>
        <p className="lead">
          I'm Omar, a frontend developer in Cairo. I design and build fast, modern websites for cafes,
          clinics, shops and small brands, so customers find you, trust you, and contact you.
        </p>
        <div className="cta">
          <a className="btn p" href="#contact">
            Get a free website review
          </a>
          <a className="btn g" href="#work">
            See live projects
          </a>
        </div>
        <div className="stats">
          {stats.map((s) => (
            <div key={s.label}>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
