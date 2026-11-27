import { steps } from "../data/services.js";
import { tech } from "../data/site.js";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

export default function Process() {
  return (
    <section id="process">
      <div className="w">
        <SectionHeading eyebrow="How we work" title="Simple, clear," accent="no surprises" />
        <div className="st">
          {steps.map((s) => (
            <Reveal key={s.title} className="sp">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
        <div className="tech">
          {tech.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
