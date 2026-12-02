import { useState } from "react";
import { Reveal } from "../components/Reveal.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";
import {
  SkillCategory,
  type SkillFilter,
} from "../components/SkillCategory.tsx";
import { levelLabels, skillGroups } from "../data/skills.ts";

const all = skillGroups.flatMap((g) => g.skills);
const count = (
  f: SkillFilter,
) => (f === "all"
  ? all.filter((s) => s.level).length
  : all.filter((s) => s.level === f).length);

const filters: { id: SkillFilter; label: string; mark: string }[] = [
  { id: "all", label: "All skills", mark: "sk-k-all" },
  { id: "hands-on", label: levelLabels["hands-on"], mark: "sk-k-h" },
  { id: "familiar", label: levelLabels.familiar, mark: "sk-k-f" },
  { id: "learning", label: levelLabels.learning, mark: "sk-k-l" },
];

export function Skills() {
  const [filter, setFilter] = useState<SkillFilter>("all");

  return (
    <section
      id="skills"
      className="relative overflow-x-clip border-t border-line py-20 md:py-28"
      aria-labelledby="skills-title"
    >
      <div
        className="hero-glow hero-glow-a"
        style={{
          top: "-14rem",
          left: "50%",
          right: "auto",
          marginLeft: "-19rem",
        }}
        aria-hidden="true"
      />
      <div className="container-page relative">
        <SectionHeading
          index="02"
          eyebrow="Technical Skills"
          title="Foundations, full-stack, and AI."
          intro="Strong computer science fundamentals, complete applications from frontend to database, and an active interest in artificial intelligence. Experience is labeled honestly: no percentages, no inflated levels."
          id="skills-title"
        />

        <Reveal>
          <div
            className="mb-9 flex flex-wrap items-center gap-3"
            role="group"
            aria-label="Highlight skills by experience level"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className="sk-fbtn"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                <span className={`sk-k ${f.mark}`} aria-hidden="true" />
                {f.label}
                <span className="text-muted/80">{count(f.id)}</span>
              </button>
            ))}
            <span className="pl-2 text-sm text-muted">
              Foundations and AI topics are listed without a level.
            </span>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((g, i) => (
            <SkillCategory
              key={g.id}
              group={g}
              index={i}
              delay={(i % 3) * 80}
              filter={filter}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
