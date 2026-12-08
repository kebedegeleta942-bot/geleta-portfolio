import { useState } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectModal } from "../components/ProjectModal";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { ethioInnovateProject } from "../data/ethioInnovate";
import { projects as baseProjects, type Project } from "../data/projects";

// EthioInnovate is added here, so it shows even if it is not listed in projects.ts (and is never shown twice).
const withInnovate: Project[] = baseProjects.some((p) => p.id === ethioInnovateProject.id) ? baseProjects : [...baseProjects, ethioInnovateProject];

// Display order. Any project not listed here keeps its place after these.
const ORDER = ["oromia-learnsphere", "adama-city-digital-platform", "ethio-servicehub", "ethioinnovate", "ethio-cse-ai"];
const rank = (id: string) => (ORDER.indexOf(id) === -1 ? ORDER.length : ORDER.indexOf(id));
const projects: Project[] = [...withInnovate].sort((a, b) => rank(a.id) - rank(b.id));

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <section id="projects" className="border-t border-line py-20 md:py-28" aria-labelledby="projects-title">
      <div className="container-page">
        <SectionHeading
          index="04"
          eyebrow="Featured Projects"
          title="What I've built, and what I'm designing."
          intro="Each project is labeled by what it really is: deployed, in progress, or still a concept."
          id="projects-title"
        />

        <div className="grid gap-12 md:grid-cols-2 md:gap-x-14 md:gap-y-14">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} onOpen={setSelected} />
          ))}

          <Reveal delay={projects.length * 80} className="h-full">
            <div className="flex h-full min-h-48 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-muted/40 bg-surface/50 p-8 text-center">
              <p className="font-display text-lg font-bold">More projects coming</p>
              <p className="mt-2 max-w-xs text-sm text-muted">
                New work is added here as it is finished and ready to show.
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
