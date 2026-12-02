import { type CSSProperties, useEffect, useRef, useState } from "react";

interface Layer {
  id: string;
  num: string;
  title: string;
  stack: string;
  color: string;
  desc: string;
  tags: string[];
}

const layers: Layer[] = [
  {
    id: "client",
    num: "01",
    title: "Client",
    stack: "React + TypeScript",
    color: "var(--c-sky)",
    desc:
      "Responsive, accessible interfaces built from typed components, with predictable state and a fast first paint.",
    tags: ["React", "TypeScript", "Accessibility"],
  },
  {
    id: "api",
    num: "02",
    title: "API",
    stack: "Node.js + Express",
    color: "var(--accent)",
    desc:
      "REST endpoints with input validation, authentication and role checks on every route that needs them.",
    tags: ["Node.js", "Express", "REST", "Auth"],
  },
  {
    id: "db",
    num: "03",
    title: "Database",
    stack: "PostgreSQL",
    color: "var(--c-amber)",
    desc:
      "Normalised schemas, migrations and indexed queries that keep data consistent as it grows.",
    tags: ["PostgreSQL", "Schema design", "Migrations"],
  },
];

const AUTO_MS = 4500;

/**
 * Interactive "how I build" card: pick a layer to read about it, watch request / response
 * packets travel between layers. Cycles on its own until the visitor picks a layer or hovers.
 */
export function ArchitectureCard() {
  const [active, setActive] = useState("api");
  const [auto, setAuto] = useState(true);
  const paused = useRef(false);

  useEffect(() => {
    if (!auto) return;
    if (globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const t = globalThis.setInterval(() => {
      if (paused.current) return;
      setActive((cur) =>
        layers[(layers.findIndex((l) => l.id === cur) + 1) % layers.length].id
      );
    }, AUTO_MS);
    return () => globalThis.clearInterval(t);
  }, [auto]);

  const cur = layers.find((l) => l.id === active) ?? layers[1];

  return (
    <div
      className="arch-card card-strong float-card p-5 md:p-6"
      onMouseEnter={() => (paused.current = true)}
      onMouseLeave={() => (paused.current = false)}
      onFocus={() => (paused.current = true)}
      onBlur={() => (paused.current = false)}
    >
      <div className="flex items-center justify-between gap-3 pb-4">
        <div className="flex min-w-0 items-center gap-3.5">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
            <span className="h-2.5 w-2.5 rounded-full bg-line" />
          </span>
          <span className="truncate font-mono text-xs text-muted">
            how-i-build.svg
          </span>
        </div>
        <span className="flex items-center gap-2 font-mono text-xs text-accent">
          <span
            className="pulse-dot h-[7px] w-[7px] rounded-full bg-accent"
            aria-hidden="true"
          />{" "}
          full stack
        </span>
      </div>

      <div role="group" aria-label="Pick a layer of the stack">
        {layers.map((l, i) => (
          <div key={l.id}>
            {i > 0 && (
              <div className="flex h-10 justify-center" aria-hidden="true">
                <div className="relative h-10 w-0 border-l-2 border-dashed border-line">
                  <span className="pk-down absolute -left-[5px] h-2 w-2 rounded-full bg-accent" />
                  <span
                    className="pk-up absolute -left-[5px] h-2 w-2 rounded-full"
                    style={{
                      background: "var(--c-sky)",
                      animationDelay: "1.2s",
                    }}
                  />
                </div>
              </div>
            )}
            <button
              type="button"
              className="layer"
              style={{ "--c": l.color } as CSSProperties}
              aria-pressed={l.id === active}
              onClick={() => {
                setActive(l.id);
                setAuto(false);
              }}
            >
              <span className="layer-badge">{l.num}</span>
              <span className="flex min-w-0 flex-1 flex-col items-start gap-0.5 text-left">
                <span className="font-display text-[1.05rem] font-bold">
                  {l.title}
                </span>
                <span className="font-mono text-[0.8rem] text-muted">
                  {l.stack}
                </span>
              </span>
              <span className="layer-dot" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>

      <div
        key={cur.id}
        className="arch-detail mt-5 flex flex-col gap-3 rounded-xl border p-4"
        style={{
          "--c": cur.color,
          borderColor: "color-mix(in srgb, var(--c) 30%, var(--line))",
          background: "color-mix(in srgb, var(--c) 5%, var(--surface))",
        } as CSSProperties}
        aria-live="polite"
      >
        <div className="flex items-center justify-between gap-3 font-mono text-[0.7rem]">
          <span
            className="uppercase tracking-[0.16em]"
            style={{ color: "var(--c)" }}
          >
            {cur.title} layer
          </span>
          <span className="text-muted">
            {auto ? "auto-playing · tap a layer" : "tap a layer"}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-fg/90">{cur.desc}</p>
        <ul className="flex flex-wrap gap-2">
          {cur.tags.map((t) => (
            <li key={t} className="chip-color">
              {t}
            </li>
          ))}
        </ul>
      </div>

      <p className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[0.72rem] text-muted">
        <span className="inline-flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          request
        </span>
        <span className="inline-flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ background: "var(--c-sky)" }}
            aria-hidden="true"
          />
          response
        </span>
      </p>
    </div>
  );
}
