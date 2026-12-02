import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Reveal } from "../components/Reveal.tsx";
import { SectionHeading } from "../components/SectionHeading.tsx";
import { principles } from "../data/approach.ts";

const AUTO_MS = 4500;
const PAUSE_AFTER_PICK_MS = 9000;

/**
 * "How I think" timeline. One step is highlighted at a time: it advances by itself every few
 * seconds, and pauses for a while after the visitor picks a step. Reduced-motion users get no auto-advance.
 */
export function Philosophy() {
  const [active, setActive] = useState(0);
  const lastPick = useRef(0);
  const total = principles.length;

  useEffect(() => {
    if (globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const t = globalThis.setInterval(() => {
      if (Date.now() - lastPick.current < PAUSE_AFTER_PICK_MS) return;
      setActive((a) => (a + 1) % total);
    }, AUTO_MS);
    return () => globalThis.clearInterval(t);
  }, [total]);

  const cur = principles[active];
  const num = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section
      id="approach"
      className="relative overflow-x-clip border-t border-line py-20 md:py-28"
      aria-labelledby="approach-title"
    >
      <div
        className="hero-glow hero-glow-a"
        style={{ top: "-9rem", left: "-12rem", right: "auto" }}
        aria-hidden="true"
      />
      <div className="container-page relative grid items-start gap-x-16 gap-y-12 lg:grid-cols-[21rem_1fr]">
        {/* Left: heading and "now showing" tracker */}
        <div className="lg:sticky lg:top-28">
          <SectionHeading
            index="05"
            eyebrow="My Approach"
            title="How I Think About Technology"
            intro="My approach to engineering is guided by curiosity, critical thinking, and the belief that technology should solve meaningful problems."
            id="approach-title"
            className="mb-8"
          />
          <Reveal delay={100}>
            <div
              className="rounded-2xl border border-line bg-surface-2/50 p-5"
              style={{ "--c": cur.color } as CSSProperties}
            >
              <div className="flex items-baseline justify-between gap-3 font-mono text-xs text-muted">
                <span>Now showing</span>
                <span style={{ color: cur.color }} aria-live="polite">
                  {num(active)} / {String(total).padStart(2, "0")}
                </span>
              </div>
              <p className="mt-3.5 font-display text-[1.05rem] font-bold">
                {cur.title}
              </p>
              <div className="mt-3.5 flex gap-1.5" aria-hidden="true">
                {principles.map((p, i) => (
                  <span
                    key={p.title}
                    className={`ap-dot ${i === active ? "on" : ""}`}
                    style={{ "--c": p.color } as CSSProperties}
                  />
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        {/* Right: steps */}
        <ol className="flex min-w-0 flex-col gap-2">
          {principles.map((p, i) => (
            <li
              key={p.title}
              className="relative"
              style={{ "--c": p.color } as CSSProperties}
            >
              {i < total - 1 && (
                <span
                  className={`ap-seg ${i < active ? "lit" : ""}`}
                  aria-hidden="true"
                />
              )}
              <button
                type="button"
                className={`ap-step ${i === active ? "on" : ""}`}
                aria-pressed={i === active}
                onClick={() => {
                  lastPick.current = Date.now();
                  setActive(i);
                }}
              >
                <span className="ap-clip" aria-hidden="true">
                  <span className="ap-glow" />
                  <span className="ap-wm">{num(i)}</span>
                </span>
                <span className="relative z-[1] flex flex-wrap items-start gap-x-7 gap-y-3.5">
                  <span className="ap-node">{num(i)}</span>
                  <span className="ap-ttl min-w-0 flex-[1_1_11rem] pt-0.5 font-display text-xl font-extrabold leading-tight tracking-tight md:text-2xl">
                    {p.title}
                  </span>
                  <span className="ap-dsc min-w-0 flex-[2_1_17rem] pt-1 text-[0.92rem] leading-[1.7]">
                    {p.text}
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
