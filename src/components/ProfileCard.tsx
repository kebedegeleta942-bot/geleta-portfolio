import { useState } from "react";
import { Icon } from "./Icon.tsx";
import { availability } from "../data/contact.ts";
import { profile } from "../data/profile.ts";

/** Identity tags, taken from the portfolio's positioning statement. */
const tags = [
  { label: "4th-Year CSE Student", color: "var(--c-amber)" },
  { label: "Full-Stack Developer", color: "var(--c-sky)" },
  { label: "AI Enthusiast", color: "var(--c-violet)" },
];

type Glow = "auto" | "on" | "off";
const nextGlow: Record<Glow, Glow> = { auto: "on", on: "off", off: "auto" };
const thumbLeft: Record<Glow, number> = { off: 2, auto: 16, on: 30 };
const thumbColor: Record<Glow, string> = {
  off: "var(--muted)",
  auto: "var(--c-sky)",
  on: "var(--accent)",
};

/**
 * Profile box. The photo sits in its own framed window inside the card, with the caption on the
 * card surface below it. A "light level" (--p, 0 to 1) drives every glow on the card: in "auto" it
 * flickers on and off like a neon sign, "on" holds it lit and "off" dims it. Shows the monogram
 * until `photoUrl` is set in data/profile.ts.
 */
export function ProfileCard() {
  const hasPhoto = Boolean(profile.photoUrl);
  const [glow, setGlow] = useState<Glow>("auto");

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-9">
      <div className={`pc-wrap pc-${glow} relative w-full`}>
        <div className="pc-halo" aria-hidden="true" />
        <span className="pc-back1" aria-hidden="true" />
        <span className="pc-back2" aria-hidden="true" />

        <figure className="pc-main group relative p-3">
          {/* Photo window */}
          <div className="pc-photo relative aspect-[10/11] overflow-hidden rounded-2xl">
            {hasPhoto
              ? (
                <img
                  src={profile.photoUrl}
                  alt={`Portrait of ${profile.name}`}
                  width={800}
                  height={1000}
                  loading="lazy"
                  decoding="async"
                  className="pc-photo-img absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              )
              : (
                <>
                  <div
                    className="bg-grid absolute inset-0"
                    aria-hidden="true"
                  />
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    aria-hidden="true"
                  >
                    <span
                      className="flex h-40 w-40 items-center justify-center rounded-full"
                      style={{
                        border:
                          "2px dashed color-mix(in srgb, var(--accent) 55%, transparent)",
                        background:
                          "color-mix(in srgb, var(--accent) 8%, var(--surface))",
                      }}
                    >
                      <span className="font-display text-6xl font-extrabold tracking-tight text-accent">
                        {profile.initials}
                      </span>
                    </span>
                  </div>
                </>
              )}
            <div className="pc-photo-glow" aria-hidden="true" />
            <div className="pc-sweep" aria-hidden="true" />

            {/* Labels on the photo: solid, so they read the same on any photo */}
            <span className="pc-pill-profile absolute left-3 top-3 rounded-full px-3 py-1.5 font-mono text-xs font-medium">
              {"// profile"}
            </span>
            {availability.open && (
              <span className="pc-pill-open absolute right-3 top-3 flex items-center gap-2 rounded-full px-3 py-1.5 font-mono text-xs font-medium">
                <span className="pc-open-dot" aria-hidden="true" />
                Open to work
              </span>
            )}
          </div>

          {/* Caption on the card surface */}
          <figcaption className="flex flex-col gap-3.5 px-2.5 pb-2.5 pt-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col gap-1.5">
                <p className="pc-name font-display text-2xl font-extrabold leading-tight tracking-tight">
                  {profile.name}
                </p>
                <p className="flex items-center gap-1.5 text-sm font-medium text-muted">
                  <Icon name="map-pin" size={15} /> {profile.location}
                </p>
              </div>
              <span className="pc-bar mt-3.5 shrink-0" aria-hidden="true" />
            </div>

            <ul className="pc-chips flex flex-wrap gap-2" aria-label="Roles">
              {tags.map((t) => (
                <li
                  key={t.label}
                  className="rounded-full px-3 py-1 font-mono text-xs"
                  style={{
                    color: t.color,
                    background:
                      `color-mix(in srgb, ${t.color} 12%, transparent)`,
                    border:
                      `1px solid color-mix(in srgb, ${t.color} 50%, transparent)`,
                  }}
                >
                  {t.label}
                </li>
              ))}
            </ul>
          </figcaption>
        </figure>
      </div>

      <button
        type="button"
        className="pc-switch"
        onClick={() => setGlow(nextGlow[glow])}
        aria-label={`Glow mode ${glow}. Press to switch to ${nextGlow[glow]}.`}
      >
        <span className="pc-track" aria-hidden="true">
          <span
            className="pc-thumb"
            style={{
              left: thumbLeft[glow],
              background: thumbColor[glow],
              boxShadow: `0 0 10px ${thumbColor[glow]}`,
            }}
          />
        </span>
        <span>Glow: {glow}</span>
      </button>
    </div>
  );
}
