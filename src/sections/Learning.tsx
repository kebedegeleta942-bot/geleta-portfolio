import type { CSSProperties } from "react";
import { Icon } from "../components/Icon.tsx";
import { Reveal } from "../components/Reveal.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";
import { learningAreas } from "../data/learning.ts";

export function Learning() {
  return (
    <section
      id="learning"
      className="border-t border-line py-20 md:py-28"
      aria-labelledby="learning-title"
    >
      <div className="container-page">
        <SectionHeading
          index="06"
          eyebrow="Growth"
          title="Currently Learning"
          intro="Technology never stands still, and neither does my learning journey."
          id="learning-title"
        />

        <Reveal className="-mt-6 mb-10 max-w-2xl">
          <p className="text-base leading-relaxed text-muted">
            As a Computer Science and Engineering student, I continuously
            strengthen my theoretical foundations while exploring technologies
            and concepts that help me become a better engineer.
          </p>
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
            <span
              className="pulse-dot h-2 w-2 rounded-full bg-accent"
              aria-hidden="true"
            />
            Currently Learning
          </p>
        </Reveal>

        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {learningAreas.map((a, i) => (
            <Reveal
              as="li"
              key={a.title}
              delay={(i % 3) * 80}
              className="min-w-0"
            >
              <article
                className="fcard h-full min-h-[17rem]"
                style={{ "--c": a.color } as CSSProperties}
              >
                <div className="fcard-glow" aria-hidden="true" />
                <p
                  className="fcard-wm"
                  aria-hidden="true"
                  style={{ fontSize: a.watermark.size }}
                >
                  {a.watermark.text}
                </p>

                <div className="relative z-[1] flex h-full flex-col gap-3.5 p-6">
                  <div className="flex items-start justify-between">
                    <span className="fcard-icon">
                      <Icon name={a.icon} size={22} />
                    </span>
                    <span
                      className="font-mono text-[0.8rem]"
                      style={{ color: "var(--c)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-2 font-display text-lg font-extrabold leading-snug tracking-tight">
                    {a.title}
                  </h3>
                  <p className="text-[0.95rem] leading-relaxed text-muted">
                    {a.text}
                  </p>
                  <p className="mt-auto flex items-center gap-2.5 border-t border-line pt-4 text-[0.8rem] text-fg/80">
                    <span
                      className="pulse-dot inline-block h-[9px] w-[9px] rounded-full"
                      style={{ background: "var(--c)" }}
                      aria-hidden="true"
                    />
                    Currently learning
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
