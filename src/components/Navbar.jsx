import { site, navLinks } from "../data/site.js";

export default function Navbar() {
  return (
    <nav className="nav">
      <div className="w nav-in">
        <a className="logo" href="#top">
          {site.logo}
          <i>.</i>dev
        </a>
        <div className="links">
          {navLinks.map((l) => (
            <a key={l.href} className="nl" href={l.href}>
              {l.label}
            </a>
          ))}
          <a className="pill" href="#contact">
            Let's talk
          </a>
        </div>
      </div>
    </nav>
  );
}
