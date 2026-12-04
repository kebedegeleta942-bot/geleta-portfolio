import { MindsetCard, type Mindset } from "../components/MindsetCard";
import { ProfileCard } from "../components/ProfileCard";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";

const mindset: Mindset[] = [
  {
    title: "Problem Solver",
    text: "Understanding real-world challenges and developing practical solutions.",
    color: "var(--accent)",
    icon: "puzzle",
    chips: ["Real-world challenges", "Practical solutions"],
    watermark: "Solve",
  },
  {
    title: "Continuous Learner",
    text: "Exploring new technologies and expanding technical knowledge.",
    color: "var(--c-sky)",
    icon: "book-open",
    chips: ["New technologies", "Technical knowledge"],
    watermark: "Learn",
  },
  {
    title: "Technology Enthusiast",
    text: "Interested in the intersection of software, innovation, and societal impact.",
    color: "var(--c-violet)",
    icon: "cpu",
    chips: ["Software", "Innovation", "Societal impact"],
    watermark: "Tech",
  },
];

export function About() {
  return (
    <section id="about" className="overflow-x-clip py-20 md:py-28" aria-labelledby="about-title">
      <div className="container-page">
        <SectionHeading index="01" eyebrow="About" title="Beyond Code. Focused on Solutions." id="about-title" />

        <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr]">
          <Reveal>
            <ProfileCard />
          </Reveal>

          <div>
            <Reveal className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
              <p>
                I am a Computer Science and Engineering student driven by curiosity, problem-solving, and the
                possibilities of technology.
              </p>
              <p>
                My journey involves exploring software development, understanding complex systems, and
                transforming ideas into practical applications.
              </p>
              <p>
                I enjoy working across different areas of computing, from frontend experiences and backend
                architecture to databases, data-driven systems, and emerging technologies.
              </p>
              <p>
                For me, software engineering is more than writing code. It is about understanding challenges,
                thinking critically, designing effective solutions, and continuously improving.
              </p>
            </Reveal>

          </div>
        </div>

        <ul className="mc-grid mt-16 md:mt-20" aria-label="How I work">
          {mindset.map((m, i) => (
            <MindsetCard key={m.title} item={m} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
