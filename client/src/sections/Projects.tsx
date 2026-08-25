import SectionHeading from '../components/SectionHeading';
import { RevealGroup } from '../components/Reveal';
import ProjectCard from '../components/ProjectCard';
import { Blob } from '../components/Decor';
import { projects } from '../lib/data';

/**
 * Featured projects grid.
 *
 * Content is read from src/lib/data.ts. The backend also exposes the same
 * list at GET /api/projects if you ever want to edit copy without a redeploy -
 * swap this import for `fetchProjects()` from lib/api.ts.
 */
export default function Projects() {
  return (
    <section id="projects" className="relative overflow-hidden bg-cream">
      <Blob className="right-[-7rem] top-16 h-96 w-96" color="lavender" delay={2} />
      <Blob className="bottom-16 left-[-6rem] h-80 w-80" color="blush" delay={6} />

      <div className="section-pad relative z-10">
        <SectionHeading
          eyebrow="Selected Work"
          title="Things worth showing"
          subtitle="Research prototypes that grew up, and production systems that started as research. Hover any card for the full architecture."
        />

        <RevealGroup className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" stagger={0.1}>
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
