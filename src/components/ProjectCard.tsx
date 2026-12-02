import type { CSSProperties } from "react";
import { Icon } from "./Icon.tsx";
import { CoverArt } from "./CoverArt.tsx";
import { Reveal } from "./Reveal.tsx";
import { type Project, statusLabels } from "../data/projects.ts";

interface Props {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

export function ProjectCard({ project, index, onOpen }: Props) {
  const c = project.color;
  const status = project.status;
  // Dot style encodes the status: filled + pulsing = deployed, ring = in progress, dashed ring = concept.
  const dotStyle = status === "deployed"
    ? { background: c }
    : { border: `1.5px ${status === "concept" ? "dashed" : "solid"} ${c}` };
  return (
    <Reveal delay={index * 80} className="h-full">
      <div className="dbox group h-full" style={{ "--c": c } as CSSProperties}>
        <span className="dbox-b1" aria-hidden="true" />
        <span className="dbox-b2" aria-hidden="true" />
        <article className="fcard flex h-full flex-col">
          <div
            className="aspect-[2/1] overflow-hidden border-b"
            style={{ borderColor: `color-mix(in srgb, ${c} 40%, var(--line))` }}
          >
            <div
              className="h-full w-full transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transition-none"
              style={{
                background: project.images[0]?.fit === "contain"
                  ? "#05100d"
                  : undefined,
              }}
            >
              {project.images[0]
                ? (
                  <img
                    src={project.images[0].src}
                    alt={project.images[0].alt}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full ${
                      project.images[0].fit === "contain"
                        ? "object-contain"
                        : "object-cover object-top"
                    }`}
                  />
                )
                : <CoverArt variant={project.cover} />}
            </div>
          </div>

          <div className="relative flex flex-1 flex-col overflow-hidden">
            <div className="fcard-glow" aria-hidden="true" />
            {project.watermark && (
              <p
                className="fcard-wm soft"
                aria-hidden="true"
                style={{ fontSize: project.watermark.size }}
              >
                {project.watermark.text}
              </p>
            )}

            <div className="relative z-[1] flex flex-1 flex-col p-6">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p
                  className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 font-mono text-xs"
                  style={{
                    color: c,
                    background: `color-mix(in srgb, ${c} 12%, transparent)`,
                    border:
                      `1px solid color-mix(in srgb, ${c} 45%, transparent)`,
                  }}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status === "deployed" ? "pulse-dot" : ""
                    }`}
                    style={dotStyle}
                    aria-hidden="true"
                  />
                  {statusLabels[status]}
                </p>
                <span
                  className="font-mono text-[0.8rem]"
                  style={{ color: c }}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="font-display text-xl font-extrabold tracking-tight">
                {project.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {project.summary}
              </p>

              <ul
                className="mt-4 flex flex-wrap gap-1.5"
                aria-label={project.techLabel}
              >
                {project.tech.slice(0, 6).map((t) => (
                  <li
                    key={t}
                    className="rounded-full px-2.5 py-0.5 font-mono text-[0.72rem]"
                    style={{
                      color: c,
                      background: `color-mix(in srgb, ${c} 10%, transparent)`,
                      border:
                        `1px solid color-mix(in srgb, ${c} 35%, transparent)`,
                    }}
                  >
                    {t}
                  </li>
                ))}
                {project.tech.length > 6 && (
                  <li className="chip">+{project.tech.length - 6}</li>
                )}
              </ul>

              <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line pt-5">
                <button
                  type="button"
                  className="btn"
                  style={{ background: c, color: "var(--bg)" }}
                  onClick={() => onOpen(project)}
                >
                  View details <Icon name="arrow-right" size={16} />
                </button>
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    Live site <Icon name="arrow-up-right" size={16} />
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-ghost"
                  >
                    <Icon name="github" size={16} /> Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      </div>
    </Reveal>
  );
}
