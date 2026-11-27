import { projects } from "../data/projects.js";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects() {
  return (
    <section id="work">
      <div className="w">
        <SectionHeading
          eyebrow="Selected work"
          title="Real projects,"
          accent="live today"
          sub="Click any project to open the live site."
        />
        <div className="pr">
          {projects.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
