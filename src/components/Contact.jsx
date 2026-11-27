import { site } from "../data/site.js";
import Reveal from "./Reveal.jsx";

export default function Contact() {
  return (
    <div className="w">
      <Reveal className="cb" id="contact">
        <span className="eyebrow">Let's work together</span>
        <h2>Ready for a website that brings you customers?</h2>
        <p>
          Send me your business name and I'll send back a free review with ideas for your site. No commitment.
        </p>
        <div className="cta">
          <a className="btn p" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <a className="btn g" href={site.whatsapp} target="_blank" rel="noopener noreferrer">
            Message on WhatsApp
          </a>
          <a className="btn g" href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </Reveal>
    </div>
  );
}
