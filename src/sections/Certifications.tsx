import { useState, type CSSProperties } from "react";
import { Icon } from "../components/Icon";
import { Lightbox } from "../components/Lightbox";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { certificates, type Certificate } from "../data/certificates";
import type { ProjectImage } from "../data/projects";

const viewerImages: ProjectImage[] = certificates.map((c) => ({
  src: c.image,
  alt: `${c.title} certificate from ${c.issuer}`,
  caption: `${c.title} · ${c.issuer}`,
  width: 1600,
  height: 1131,
}));

function CertCard({ cert, index, onOpen }: { cert: Certificate; index: number; onOpen: (i: number) => void }) {
  // If the PNG has not been added yet (or fails to load), show a clear panel instead of a broken image.
  const [missing, setMissing] = useState(false);

  return (
    <article className="fcard group flex h-full flex-col" style={{ "--c": cert.color } as CSSProperties}>
      <div className="cr-frame">
        {missing ? (
          <div className="cr-missing">
            <Icon name="file-text" size={26} />
            <span>Certificate image coming</span>
          </div>
        ) : (
          <button type="button" className="cr-open" onClick={() => onOpen(index)} aria-label={`View larger: ${cert.title} certificate`}>
            <img
              src={cert.image}
              alt={`${cert.title} certificate from ${cert.issuer}`}
              loading="lazy"
              decoding="async"
              onError={() => setMissing(true)}
              className="cr-img"
            />
            <span className="cr-zoom" aria-hidden="true">
              View larger
            </span>
          </button>
        )}
      </div>

      <div className="relative flex flex-1 flex-col overflow-hidden">
        <div className="fcard-glow" aria-hidden="true" />
        <p className="fcard-wm soft" aria-hidden="true" style={{ fontSize: cert.watermark.size }}>
          {cert.watermark.text}
        </p>

        <div className="relative z-[1] flex flex-1 flex-col p-6">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p
              className="inline-flex w-fit items-center gap-2 rounded-full px-3 py-1 font-mono text-xs"
              style={{
                color: cert.color,
                background: `color-mix(in srgb, ${cert.color} 12%, transparent)`,
                border: `1px solid color-mix(in srgb, ${cert.color} 45%, transparent)`,
              }}
            >
              <span className="h-2 w-2 rounded-full" style={{ background: cert.color }} aria-hidden="true" />
              {cert.issuer}
            </p>
            <span className="font-mono text-[0.8rem]" style={{ color: cert.color }} aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3 className="font-display text-lg font-extrabold leading-snug tracking-tight">{cert.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">{cert.description}</p>

          <div className="mt-auto border-t border-line pt-5">
            <a
              href={cert.proofUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn"
              style={{ background: cert.color, color: "var(--bg)" }}
            >
              View proof <Icon name="arrow-up-right" size={16} />
              <span className="sr-only"> for {cert.title} (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function Certifications() {
  const [viewer, setViewer] = useState<number | null>(null);

  return (
    <section id="certificates" className="border-t border-line py-20 md:py-28" aria-labelledby="certificates-title">
      <div className="container-page">
        <SectionHeading
          index="07"
          eyebrow="Certifications & Achievements"
          title="Learning I can show proof of."
          intro="Six selected certificates. Each one links to the original so you can check it yourself."
          id="certificates-title"
        />

        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {certificates.map((c, i) => (
            <Reveal as="li" key={c.id} delay={(i % 3) * 80} className="min-w-0">
              <CertCard cert={c} index={i} onOpen={setViewer} />
            </Reveal>
          ))}
        </ul>
      </div>

      <Lightbox images={viewerImages} index={viewer} onIndex={setViewer} onClose={() => setViewer(null)} noun="certificate" />
    </section>
  );
}
