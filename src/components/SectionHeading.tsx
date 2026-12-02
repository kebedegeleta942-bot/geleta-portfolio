import { Reveal } from "./Reveal.tsx";

interface Props {
  index: string;
  eyebrow: string;
  title: string;
  intro?: string;
  id?: string;
  /** Spacing below the heading. Defaults to mb-12. */
  className?: string;
}

export function SectionHeading(
  { index, eyebrow, title, intro, id, className = "mb-12" }: Props,
) {
  return (
    <Reveal className={`${className} max-w-2xl`}>
      <p className="eyebrow mb-4">
        <span className="text-muted">{index}</span>{" "}
        <span aria-hidden="true">/</span> {eyebrow}
      </p>
      <h2
        id={id}
        className="font-display text-3xl font-bold leading-tight tracking-tight md:text-4xl"
      >
        {title}
      </h2>
      {intro && (
        <p className="mt-4 text-base leading-relaxed text-muted md:text-lg">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
