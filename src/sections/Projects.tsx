import { useState } from "react";
import { ProjectCard } from "../components/ProjectCard";
import { ProjectModal } from "../components/ProjectModal";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { ethioInnovateProject } from "../data/ethioInnovate";
import { routeIQProject } from "../data/routeIQ";
import { projects as baseProjects, type Project } from "../data/projects";

// EthioInnovate and RouteIQ are added here, so they show even if they are not listed in projects.ts (and are never shown twice).
const extras: Project[] = [routeIQProject, ethioInnovateProject];
const withExtras: Project[] = [...baseProjects, ...extras.filter((x) => !baseProjects.some((p) => p.id === x.id))];

// Status overrides, so projects.ts does not need editing. Same label and look as RouteIQ.
const FRONT_END_DONE = ["adama-city-digital-platform"];
const withStatus: Project[] = withExtras.map((p) =>
  FRONT_END_DONE.includes(p.id)
    ? ({
        ...p,
        status: "in-progress",
        statusLabel: "Developed (front end)",
        note: "A front-end build. The screens use sample data and the figures in them are placeholders, not real statistics; they are not connected to a live back end.",
      } as Project)
    : p,
);

// Display order. Any project not listed here keeps its place after these.
const ORDER = ["routeiq", "oromia-learnsphere", "adama-city-digital-platform", "ethio-servicehub", "ethioinnovate", "ethio-cse-ai"];
const rank = (id: string) => (ORDER.indexOf(id) === -1 ? ORDER.length : ORDER.indexOf(id));
const projects: Project[] = [...withStatus].sort((x, y) => rank(x.id) - rank(y.id));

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
