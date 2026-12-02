import { type CSSProperties, type PointerEvent, useState } from "react";
import { Icon } from "../components/Icon.tsx";
import { Lightbox } from "../components/Lightbox.tsx";
import { Reveal } from "../components/Reveal.tsx";
import { type Certificate, certificates } from "../data/certificates.ts";
import type { ProjectImage } from "../data/projects.ts";

const viewerImages: ProjectImage[] = certificates.map((c) => ({
  src: c.image,
  alt: `${c.title} certificate from ${c.issuer}`,
  caption: `${c.title} · ${c.issuer}`,
  width: 1600,
  height: 1131,
}));

const issuerCount = new Set(certificates.map((c) => c.issuer)).size;
const pad = (n: number) => String(n).padStart(2, "0");

/** Moves the card's light to the pointer (CSS variables only, no re-render). */
function trackPointer(e: PointerEvent<HTMLDivElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  el.style.setProperty("--mx", `${e.clientX - r.left}px`);
  el.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function CertCard(
  { cert, index, onOpen }: {
    cert: Certificate;
    index: number;
    onOpen: (i: number) => void;
  },
) {
  // If the PNG has not been added yet (or fails to load), show a clear panel instead of a broken image.
  const [missing, setMissing] = useState(false);

  return (
    <div
      className="cwrap"
      onPointerMove={trackPointer}
      style={{ "--c": cert.color, "--d": `${index * 0.8}s` } as CSSProperties}
    >
      <div className="cr-b1" aria-hidden="true" />
      <div className="cr-b2" aria-hidden="true" />
      <div className="cr-floor" aria-hidden="true" />

      <article className="cr-card">
        <div className="cr-spot" aria-hidden="true" />
        <div className="cr-edge" aria-hidden="true" />
        <div className="cr-lamp" aria-hidden="true" />
        <p
          className="cr-wm"
          aria-hidden="true"
          style={{ fontSize: cert.watermark.size }}
        >
          {cert.watermark.text}
        </p>

        <div className="cr-slot">
          {missing
            ? (
              <>
                <div className="cr-beam" aria-hidden="true" />
                <div className="cr-ph">
                  <Icon name="file-text" size={30} />
                  <span>Certificate image coming</span>
                </div>
              </>
            )
            : (
              <>
                <button
                  type="button"
                  className="cr-open"
                  onClick={() => onOpen(index)}
                  aria-label={`View larger: ${cert.title} certificate`}
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate from ${cert.issuer}`}
                    loading="lazy"
                    decoding="async"
                    onError={() => setMissing(true)}
                    className="cr-img"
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

        <div className="relative z-[1] flex flex-1 flex-col gap-3 px-[22px] pb-[22px] pt-5">
          <div className="flex items-center justify-between gap-3">
            <span className="cr-pill">
              <i aria-hidden="true" />
              {cert.issuer}
            </span>
            <span
              className="font-mono text-[0.78rem]"
              style={{ color: cert.color }}
              aria-hidden="true"
            >
              {pad(index + 1)}
            </span>
          </div>
          <h3 className="mt-1 font-display text-xl font-extrabold leading-tight tracking-tight">
            {cert.title}
          </h3>
          <p className="text-[0.9rem] leading-[1.65] text-muted">
            {cert.description}
          </p>
          <div className="mt-auto pt-3">
            <a
              href={cert.proofUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="cr-proof"
            >
              View proof
              <Icon name="arrow-up-right" size={16} strokeWidth={2.4} />
              <span className="sr-only">
                for {cert.title} (opens in a new tab)
              </span>
            </a>
          </div>
        </div>
      </article>
    </div>
  );
}

export function Certifications() {
  const [viewer, setViewer] = useState<number | null>(null);

  return (
    <section
      id="certificates"
      className="relative overflow-hidden border-t border-line py-20 md:py-28"
      aria-labelledby="certificates-title"
    >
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
                  07 <span aria-hidden="true">/</span>{" "}
                  Certifications &amp; Achievements
                </span>
              </p>
              <h2 id="certificates-title" className="ct-title mt-4">
                Learning I can show proof of.
              </h2>
              <p className="mt-4 text-[1.0625rem] leading-[1.65] text-muted">
                Six selected certificates. Each one links to the original so you
                can check it yourself.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <div className="cr-stat">
                <b>{pad(certificates.length)}</b>
                <span>certificates</span>
              </div>
              <div className="cr-stat">
                <b>{pad(issuerCount)}</b>
                <span>issuers</span>
              </div>
            </div>
          </div>
        </Reveal>

        <ul className="cr-grid mt-14">
          {certificates.map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 3) * 80} className="min-w-0">
              <CertCard cert={c} index={i} onOpen={setViewer} />
            </Reveal>
          ))}
        </ul>
      </div>

      <Lightbox
        images={viewerImages}
        index={viewer}
        onIndex={setViewer}
        onClose={() => setViewer(null)}
        noun="certificate"
      />
    </section>
  );
}
