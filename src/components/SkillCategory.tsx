import type { CSSProperties } from "react";
import { Reveal } from "./Reveal.tsx";
import {
  levelLabels,
  levelShort,
  type Skill,
  type SkillGroup,
  type SkillLevel,
} from "../data/skills.ts";
import { techIcons } from "../data/techIcons.ts";

export type SkillFilter = "all" | SkillLevel;

/** Two-letter tile label for skills without a brand logo, e.g. "Responsive Web Design" becomes "Rw". */
function abbr(name: string): string {
  const words = name.replace(/&/g, " ").split(/\s+/).filter(Boolean);
  const raw = words.length > 1 ? words[0][0] + words[1][0] : name.slice(0, 2);
  return raw[0].toUpperCase() + (raw[1] ?? "").toLowerCase();
}

function Tile({ skill }: { skill: Skill }) {
  return (
    <span className="sk-tile" aria-hidden="true">
      {skill.icon
        ? (
          <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
            <path d={techIcons[skill.icon]} />
          </svg>
        )
        : (
          abbr(skill.name)
        )}
    </span>
  );
}

function LevelChip({ level }: { level: SkillLevel }) {
  const dot = level === "hands-on"
    ? "sk-dot-h"
    : level === "familiar"
    ? "sk-dot-f"
    : "sk-dot-l";
  return (
    <span className="sk-lv" title={levelLabels[level]}>
      <span className={`sk-dot ${dot}`} aria-hidden="true" />
      <span aria-hidden="true">{levelShort[level]}</span>
      <span className="sr-only">{levelLabels[level]}</span>
    </span>
  );
}

export function SkillCategory({
  group,
  index,
  delay = 0,
  filter = "all",
}: {
  group: SkillGroup;
  index: number;
  delay?: number;
  filter?: SkillFilter;
}) {
  const hasLevels = group.skills.some((s) => s.level);
  const hands = group.skills.filter((s) => s.level === "hands-on").length;
  const total = group.skills.length;
  const dimmed = (s: Skill) => filter !== "all" && s.level !== filter;

  return (
    <Reveal delay={delay} className="h-full min-w-0">
      <article
        className="fcard flex h-full flex-col"
        style={{ "--c": group.color } as CSSProperties}
      >
        <div
          className="fcard-glow"
          style={{ width: 320, height: 320, top: -110, left: -110 }}
          aria-hidden="true"
        />
        <p
          className="fcard-wm"
          aria-hidden="true"
          style={{ fontSize: group.watermark.size, bottom: 6, right: -10 }}
        >
          {group.watermark.text}
        </p>

        <div className="relative z-[1] flex flex-1 flex-col gap-3.5 p-6 md:p-7">
          <span
            className="font-mono text-[0.8rem]"
            style={{ color: "var(--c)" }}
          >
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-[1.35rem] font-extrabold leading-tight tracking-tight">
            {group.title}
          </h3>
          <p className="text-[0.92rem] leading-relaxed text-muted">
            {group.description}
          </p>

          {/* Meter: how many of this group's skills are hands-on (a count, not a score) */}
          <div className="flex flex-col gap-2 pb-1 pt-3">
            <div className="flex items-baseline justify-between gap-3 font-mono text-[0.72rem] text-muted">
              <span>{hasLevels ? "Hands-on" : "Topics"}</span>
              <span style={{ color: "var(--c)" }}>
                {hasLevels ? `${hands} of ${total}` : total}
              </span>
            </div>
            {hasLevels && (
              <div
                className="sk-meter"
                role="img"
                aria-label={`${hands} of ${total} skills are hands-on`}
              >
                <span
                  style={{ width: `${Math.round((hands / total) * 100)}%` }}
                />
              </div>
            )}
          </div>

          {hasLevels
            ? (
              <ul className="flex flex-col">
                {group.skills.map((s) => (
                  <li
                    key={s.name}
                    className="sk-row"
                    style={{ opacity: dimmed(s) ? 0.25 : 1 }}
                  >
                    <Tile skill={s} />
                    <span className="min-w-0 flex-1 break-words text-[0.95rem] font-semibold leading-snug">
                      {s.name}
                    </span>
                    {s.level && <LevelChip level={s.level} />}
                  </li>
                ))}
              </ul>
            )
            : (
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((s) => (
                  <li
                    key={s.name}
                    className="sk-pill"
                    style={{ opacity: filter !== "all" ? 0.25 : 1 }}
                  >
                    {s.name}
                  </li>
                ))}
              </ul>
            )}
        </div>
      </article>
    </Reveal>
  );
}
