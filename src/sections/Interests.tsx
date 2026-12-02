import type { CSSProperties } from "react";
import { InterestCard } from "../components/InterestCard.tsx";
import { Reveal } from "../components/Reveal.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";
import { interests } from "../data/interests.ts";

export function Interests() {
  const last = interests.length - 1;
  return (
    <section
      id="interests"
      className="border-t border-line py-20 md:py-28"
      aria-labelledby="interests-title"
    >
      <div className="container-page">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
          <SectionHeading
            index="04"
            eyebrow="Areas of Interest"
            title="Where My Curiosity Is Heading"
            intro="The technologies, disciplines, and ideas I'm exploring as I grow as an engineer."
            id="interests-title"
            className="mb-0"
          />
          <Reveal delay={120}>
            <ul
              className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-xl border border-line bg-surface-2/60 px-4 py-3 font-mono text-xs text-muted"
              style={{ "--c": "var(--accent)" } as CSSProperties}
              aria-label="Status legend"
            >
              <li className="flex items-center gap-2">
                <span
                  className="st-building inline-block h-[9px] w-[9px] rounded-full"
                  aria-hidden="true"
                />{" "}
                Building
              </li>
              <li className="flex items-center gap-2">
                <span
                  className="st-practicing inline-block h-[9px] w-[9px] rounded-full"
                  aria-hidden="true"
                />{" "}
                Practicing
              </li>
              <li className="flex items-center gap-2">
                <span
                  className="st-exploring inline-block h-[9px] w-[9px] rounded-full"
                  aria-hidden="true"
                />{" "}
                Exploring
              </li>
            </ul>
          </Reveal>
        </div>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {interests.map((item, i) => (
            <Reveal
              as="li"
              key={item.title}
              delay={(i % 3) * 80}
              className={`min-w-0 ${
                i === last && interests.length % 3 === 1 ? "lg:col-start-2" : ""
              }`}
            >
              <InterestCard item={item} index={i} />
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
