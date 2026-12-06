import { useId, useState, type CSSProperties, type PointerEvent } from "react";
import { Icon } from "../components/Icon";
import { Lightbox } from "../components/Lightbox";
import { Reveal } from "../components/Reveal";
import { education, type EduStage } from "../data/education";
import type { ProjectImage } from "../data/projects";

const pad = (n: number) => String(n).padStart(2, "0");
const isPlaceholder = (v: string) => v.startsWith("[");

/** Moves the card's light to the pointer (CSS variables only, no re-render). */
function trackPointer(e: PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function StageCard({ stage, index, total }: { stage: EduStage; index: number; total: number }) {
  const storyId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const [missing, setMissing] = useState<Record<number, boolean>>({});
  const [viewer, setViewer] = useState<number | null>(null);

  const img = stage.images[active];
  // Keep the frame between portrait 4:5 and a wide 2.2:1; photos outside that range are cropped toward the top (faces).
  const natural = img ? img.width / img.height : 1.5;
  const slotRatio = Math.min(Math.max(natural, 0.8), 2.2);
  const cropped = natural !== slotRatio;
  const isMissing = !img || missing[active];

  // The viewer only gets images that actually loaded, so arrow keys never land on a broken image.
  const loaded = stage.images.map((im, i) => ({ im, i })).filter((x) => !missing[x.i]);
  const viewerImages: ProjectImage[] = loaded.map(({ im }) => ({ src: im.src, alt: im.alt, caption: im.caption, width: im.width, height: im.height }));
  const viewerStart = loaded.findIndex((x) => x.i === active);
  const next = education[index + 1];

  return (
    <li
      className="ed-row"
      style={{ "--c": stage.color, "--d": `${index * 0.8}s`, "--next": next ? next.color : stage.color } as CSSProperties}
    >
      <div className="ed-rail" aria-hidden="true">
        <span className={`ed-node${stage.current ? " now" : ""}`} />
      </div>

      <Reveal delay={60} className="min-w-0">
        <div className="cwrap" onPointerMove={trackPointer}>
          <div className="cr-b1" aria-hidden="true" />
          <div className="cr-b2" aria-hidden="true" />
          <div className="cr-floor" aria-hidden="true" />

          <article className="cr-card ed-card" aria-labelledby={`${storyId}-t`}>
            <div className="cr-spot" aria-hidden="true" />
            <div className="cr-edge" aria-hidden="true" />
            <div className="cr-lamp" aria-hidden="true" />
            <p className="cr-wm" aria-hidden="true" style={{ fontSize: stage.watermark.size }}>
              {stage.watermark.text}
            </p>

            <div className="ed-media">
              <div className="cr-slot" style={isMissing ? undefined : { aspectRatio: `${slotRatio}` }}>
                {isMissing ? (
                  <>
                    <div className="cr-beam" aria-hidden="true" />
                    <div className="cr-ph">
                      <Icon name="file-text" size={30} />
                      <span>{img?.kind === "certificate" ? "Certificate image coming" : "School photo coming"}</span>
                    </div>
                  </>
                ) : (
                  <>
                    <button
                      type="button"
                      className="cr-open"
                      onClick={() => setViewer(viewerStart)}
                      aria-label={`View larger: ${img.caption}`}
                    >
                      <img
                        src={img.src}
                        alt={img.alt}
                        loading="lazy"
                        decoding="async"
                        onError={() => setMissing((m) => ({ ...m, [active]: true }))}
                        className="cr-img"
                        style={cropped ? { objectFit: "cover", objectPosition: img.focus ?? "50% 18%" } : undefined}
                      />
                    </button>
                    <span className="cr-zoom" aria-hidden="true">
                      View larger
                    </span>
                  </>
                )}
                <div className="cr-shine" aria-hidden="true" />
                <span className="cr-corner cr-tl" aria-hidden="true" />
                <span className="cr-corner cr-tr" aria-hidden="true" />
                <span className="cr-corner cr-bl" aria-hidden="true" />
                <span className="cr-corner cr-br" aria-hidden="true" />
              </div>

              {stage.images.length > 4 && (
                <div className="ed-thumbs" role="group" aria-label={`${stage.school} images`}>
                  {stage.images.map((im, i) => (
                    <button
                      key={im.src}
                      type="button"
                      className="ed-thumb"
                      aria-pressed={active === i}
                      aria-label={im.caption}
                      title={im.caption}
                      onClick={() => setActive(i)}
                    >
                      {missing[i] ? (
                        <Icon name="file-text" size={18} />
                      ) : (
                        <img
                          src={im.src}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          onError={() => setMissing((m) => ({ ...m, [i]: true }))}
                        />
                      )}
                    </button>
                  ))}
                </div>
              )}

              {stage.images.length > 1 && stage.images.length <= 4 && (
                <div className="ed-tabs" role="group" aria-label={`${stage.school} images`}>
                  {stage.images.map((im, i) => (
                    <button key={im.src} type="button" className="ed-tab" aria-pressed={active === i} onClick={() => setActive(i)}>
                      {im.label ?? (im.kind === "certificate" ? "Certificate" : "School photo")}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="ed-body">
              <div className="flex items-center justify-between gap-3">
                <span className="cr-pill">
                  <i aria-hidden="true" />
                  {stage.level}
                </span>
                <span className="font-mono text-[0.78rem]" style={{ color: stage.color }} aria-hidden="true">
                  {pad(index + 1)} / {pad(total)}
                </span>
              </div>

              <div>
                <h3 id={`${storyId}-t`} className="font-display text-[1.45rem] font-extrabold leading-tight tracking-tight">
                  {stage.school}
                </h3>
                <p className="mt-1 text-sm font-semibold italic" style={{ color: stage.color }}>
                  {stage.tagline}
                </p>
              </div>

              <p className="ed-period">
                {stage.current && <span className="ed-live" aria-hidden="true" />}
                <span className="font-bold">{stage.ec}</span>
                <span className="text-muted">{stage.gc}</span>
              </p>

              <p className="text-[0.95rem] leading-[1.7] text-muted">{stage.summary}</p>

              {stage.quote && (
                <blockquote className="ed-quote">
                  <span className="ed-quote-mark" aria-hidden="true">
                    &ldquo;
                  </span>
                  <p>{stage.quote}</p>
                </blockquote>
              )}

              {stage.highlights.length > 0 && (
              <ul className="flex flex-wrap gap-2.5">
                {stage.highlights.map((h) => (
                  <li key={h.label} className={`ed-chip${isPlaceholder(h.value) ? " ph" : ""}`}>
                    <span className="ed-chip-l">{h.label}</span>
                    <span className="ed-chip-v">{h.value}</span>
                  </li>
                ))}
              </ul>
              )}

              <div>
                <button type="button" className="cr-proof ed-more" aria-expanded={open} aria-controls={storyId} onClick={() => setOpen((o) => !o)}>
                  {open ? "Hide full story" : "Read my full story"}
                  <Icon name="chevron-down" size={16} strokeWidth={2.4} className="ed-chev" />
                </button>
              </div>

              {open && (
                <div id={storyId} className="ed-story">
                  <h4 className="font-display text-base font-extrabold leading-snug tracking-tight">{stage.storyTitle}</h4>
                  <div className="mt-3 space-y-3 text-[0.92rem] leading-[1.75] text-muted">
                    {stage.story.map((p) => (
                      <p key={p.slice(0, 40)}>{p}</p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </article>
        </div>
      </Reveal>

      <Lightbox images={viewerImages} index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} noun="image" />
    </li>
  );
}

export function Education() {
  return (
    <section id="education" className="relative overflow-hidden border-t border-line py-20 md:py-28" aria-labelledby="education-title">
      <div className="ct-grid" aria-hidden="true" />
      <div className="cr-bg-a" aria-hidden="true" />
      <div className="cr-bg-b" aria-hidden="true" />
      <div className="cr-bg-c" aria-hidden="true" />

      <div className="container-page relative z-[1]">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
            <div className="max-w-[620px] min-w-0">
              <p className="ct-eyebrow">
                <span className="ct-eyebrow-line" aria-hidden="true" />
                <span>
                  02 <span aria-hidden="true">/</span> Education
                </span>
              </p>
              <h2 id="education-title" className="ct-title mt-4">
                Where my journey began, and where it is going.
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.65] text-muted">
                Three stages, from a primary school in Fincha Kolobo to a Computer Science and Engineering degree.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="cr-stat">
                <b>{pad(education.length)}</b>
                <span>stages</span>
              </div>
              <div className="cr-stat">
                <b>2003 → 2020</b>
                <span>E.C.</span>
              </div>
            </div>
          </div>
        </Reveal>

        <ol className="ed-list">
          {education.map((s, i) => (
            <StageCard key={s.id} stage={s} index={i} total={education.length} />
          ))}
        </ol>
      </div>
    </section>
  );
}
