import type { CSSProperties, PointerEvent } from "react";
import { Icon } from "./Icon";
import { CoverArt } from "./CoverArt";
import { Reveal } from "./Reveal";
import { statusLabels, type Project } from "../data/projects";

interface Props {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
}

/** Light follows the pointer, and the card tilts slightly. CSS variables only, so nothing re-renders. */
function track(e: PointerEvent<HTMLDivElement>) {
  if (e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
  el.style.setProperty("--ry", `${((x - 0.5) * 5).toFixed(2)}deg`);
  el.style.setProperty("--rx", `${((0.5 - y) * 4).toFixed(2)}deg`);
}

function reset(e: PointerEvent<HTMLDivElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

export function ProjectCard({ project, index, onOpen }: Props) {
  const c = project.color;
  const status = project.status;
  const first = project.images[0];
  return (
    <Reveal delay={index * 80} className="h-full">
      <div
        className="pj-wrap"
        style={{ "--c": c, "--d": `${index * 1.1}s` } as CSSProperties}
        onPointerMove={track}
        onPointerLeave={reset}
      >
        <div className="pj-b1" aria-hidden="true" />
        <div className="pj-b2" aria-hidden="true" />
        <div className="pj-floor" aria-hidden="true" />

        <article className="pj-card">
          <div className="pj-spot" aria-hidden="true" />
          <div className="pj-orbit" aria-hidden="true" />
          {project.watermark && (
            <p className="pj-wm" aria-hidden="true">
              {project.watermark.text}
            </p>
          )}

          <div className="pj-frame">
            <div className="pj-chrome" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>{project.name}</span>
            </div>
            <div className="pj-shot" style={first?.fit === "contain" ? { background: "#05100d" } : undefined}>
              {first ? (
                <img
                  src={first.src}
                  alt={first.alt}
                  loading="lazy"
                  decoding="async"
                  className={first.fit === "contain" ? "pj-img contain" : "pj-img"}
                />
              ) : (
                <CoverArt variant={project.cover} />
              )}
              <div className="pj-scan" aria-hidden="true" />
              <div className="pj-glare" aria-hidden="true" />
            </div>
          </div>

          <div className="pj-body">
            <div className="flex items-center justify-between gap-3">
              <p className="pj-pill">
                <i className={status === "deployed" ? "live" : status === "concept" ? "hollow dashed" : "hollow"} aria-hidden="true" />
                {(project as { statusLabel?: string }).statusLabel ?? statusLabels[status]}
              </p>
              <span className="pj-num" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>

            <h3 className="pj-title">{project.name}</h3>
            <p className="pj-desc">{project.summary}</p>

            <ul className="pj-tags" aria-label={project.techLabel}>
              {project.tech.slice(0, 6).map((t) => (
                <li key={t} className="pj-tag">
                  {t}
                </li>
              ))}
              {project.tech.length > 6 && <li className="pj-tag more">+{project.tech.length - 6}</li>}
            </ul>

            <div className="pj-actions">
              <button type="button" className="btn" style={{ background: c, color: "var(--bg)" }} onClick={() => onOpen(project)}>
                View details <Icon name="arrow-right" size={16} />
              </button>
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  Live site <Icon name="arrow-up-right" size={16} />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  <Icon name="github" size={16} /> Code
                </a>
              )}
            </div>
          </div>
        </article>
      </div>
    </Reveal>
  );
}
