import { Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ProjectCard } from "@/components/project-card";
import { projects } from "@/content/projects";

export function Work() {
  return (
    <Section
      id="work"
      eyebrow="Selected work"
      title="Products and websites, designed and shipped."
    >
      <ul className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
        {projects.map((project, i) => (
          <Reveal as="li" key={project.slug} delay={i === 0 ? 0 : ((i - 1) % 2) * 80} className={i === 0 ? "sm:col-span-2" : undefined}>
            <ProjectCard project={project} featured={i === 0} priority={i === 0} />
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
