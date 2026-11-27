import { services } from "../data/services.js";
import SectionHeading from "./SectionHeading.jsx";
import Reveal from "./Reveal.jsx";

export default function Services() {
  return (
    <section id="services">
      <div className="w">
        <SectionHeading
          eyebrow="What I do"
          title="A website that works as hard as"
          accent="you do"
          sub="No templates thrown together. Every site is built around what your customers need to see before they call or visit."
        />
        <div className="sv">
          {services.map((s) => (
            <Reveal key={s.title} className="sc">
              <div className="ic">{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
