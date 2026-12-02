import type { CSSProperties } from "react";
import { Icon } from "../components/Icon.tsx";
import { Reveal } from "../components/Reveal.tsx";
import { ArchitectureCard } from "../components/ArchitectureCard.tsx";
import { SocialIcons } from "../components/SocialIcons.tsx";
import { profile } from "../data/profile.ts";

const principles = [
  {
    title: "Full stack, end to end",
    text: "From the React interface to the PostgreSQL schema behind it.",
    color: "var(--c-sky)",
  },
  {
    title: "Secure by default",
    text: "Authentication, validation and safe queries built in from day one.",
    color: "var(--accent)",
  },
  {
    title: "Built to be used",
    text: "Deployed, documented and tied to a real problem people have.",
    color: "var(--c-amber)",
  },
] as const;

export function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-40"
    >
      <div
        className="bg-grid pointer-events-none absolute inset-0"
        aria-hidden="true"
      />
      <div className="hero-glow hero-glow-a" aria-hidden="true" />
      <div className="hero-glow hero-glow-b" aria-hidden="true" />
      <div className="container-page relative grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Reveal>
            <p className="eyebrow mb-6">Computer Science &amp; Engineering</p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Building Technology That{" "}
              <span className="grad">Solves Real Problems.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              I&apos;m{" "}
              {profile.name}, a Computer Science and Engineering student
              passionate about software engineering, emerging technologies, and
              building meaningful digital solutions.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="btn btn-primary">
              Explore My Work <Icon name="arrow-right" size={16} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get in Touch
            </a>
          </Reveal>
          <Reveal delay={280} className="mt-8 flex flex-wrap gap-2">
            <span
              className="chip-color"
              style={{ "--c": "var(--c-sky)" } as CSSProperties}
            >
              React
            </span>
            <span
              className="chip-color"
              style={{ "--c": "var(--c-violet)" } as CSSProperties}
            >
              TypeScript
            </span>
            <span
              className="chip-color"
              style={{ "--c": "var(--accent)" } as CSSProperties}
            >
              Node.js
            </span>
            <span
              className="chip-color"
              style={{ "--c": "var(--c-amber)" } as CSSProperties}
            >
              PostgreSQL
            </span>
          </Reveal>
          <Reveal
            delay={320}
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <SocialIcons />
            <p className="flex items-center gap-2 text-sm text-muted">
              <Icon name="map-pin" size={16} /> {profile.location}
            </p>
          </Reveal>
        </div>

        <Reveal delay={200} className="mx-auto w-full max-w-md lg:max-w-none">
          <ArchitectureCard />
        </Reveal>
      </div>

      <div className="container-page relative mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {principles.map((p, i) => (
          <Reveal key={p.title} delay={i * 90} className="h-full">
            <div
              className="principle h-full rounded-2xl border p-5"
              style={{ "--c": p.color } as CSSProperties}
            >
              <p className="font-display text-base font-bold">{p.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {p.text}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
