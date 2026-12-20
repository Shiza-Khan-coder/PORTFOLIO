import SectionHead from "./SectionHead";
import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="wrap">
        <SectionHead index="03" label="projects" title="Featured projects">
          Five full applications, each deployed and open on GitHub. The previews below are illustrations based on each site’s structure, not screenshots.
        </SectionHead>
        <div className="proj-list">
          {projects.map((p) => <ProjectCard key={p.id} p={p} />)}
        </div>
      </div>
    </section>
  );
}
