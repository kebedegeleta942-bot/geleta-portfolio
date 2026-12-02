import type { IconName } from "../components/Icon.tsx";

export type InterestStage = "Building" | "Practicing" | "Exploring";

export interface Interest {
  title: string;
  description: string;
  /** Honest stage: how far along I actually am. Never use expert-level wording. */
  stage: InterestStage;
  icon: IconName;
  /** Card accent: a color token from styles/index.css. */
  color: string;
  /** Large outlined word behind the card text, with its font size in px (sized for ~380px-wide cards). */
  watermark: { text: string; size: number };
}

export const interests: Interest[] = [
  {
    title: "Full-Stack Development",
    description:
      "Owning a feature from the database schema to the user interface, building complete applications, and deploying solutions that work in the real world.",
    stage: "Building",
    icon: "stack",
    color: "var(--accent)",
    watermark: { text: "Full\nStack", size: 92 },
  },
  {
    title: "Software Engineering",
    description:
      "Exploring software architecture, requirements engineering, design principles, maintainability, and the decisions that make software reliable beyond its first release.",
    stage: "Practicing",
    icon: "workflow",
    color: "var(--c-sky)",
    watermark: { text: "Engineer", size: 66 },
  },
  {
    title: "Artificial Intelligence",
    description:
      "Understanding how artificial intelligence can become a practical assistant inside real products, from intelligent tutoring systems to personalized learning experiences.",
    stage: "Exploring",
    icon: "bot",
    color: "var(--c-violet)",
    watermark: { text: "AI", size: 170 },
  },
  {
    title: "Machine Learning",
    description:
      "Understanding how machines learn from data, how models identify patterns, and how to evaluate their reliability and practical applications.",
    stage: "Exploring",
    icon: "network",
    color: "var(--c-cyan)",
    watermark: { text: "ML", size: 170 },
  },
  {
    title: "Data Science",
    description:
      "Transforming raw data into meaningful insights through data analysis, visualization, and techniques that support better decision-making.",
    stage: "Exploring",
    icon: "chart",
    color: "var(--c-amber)",
    watermark: { text: "Data", size: 120 },
  },
  {
    title: "Digital Transformation",
    description:
      "Exploring how technology can modernize everyday services, improve access to information, and make essential digital solutions available to more people.",
    stage: "Exploring",
    icon: "globe",
    color: "var(--c-rose)",
    watermark: { text: "Digital", size: 74 },
  },
  {
    title: "Technology Innovation",
    description:
      "Discovering practical ways to apply technology to real-world challenges and create opportunities within my community.",
    stage: "Exploring",
    icon: "bulb",
    color: "var(--accent)",
    watermark: { text: "Innovate", size: 64 },
  },
  {
    title: "Cybersecurity",
    description:
      "Understanding how to protect applications, systems, and information through secure development practices and fundamental security principles.",
    stage: "Exploring",
    icon: "shield",
    color: "var(--c-rose)",
    watermark: { text: "Secure", size: 84 },
  },
  {
    title: "Cloud Computing & DevOps",
    description:
      "Learning how modern applications are deployed, managed, monitored, and scaled using cloud infrastructure and automation.",
    stage: "Exploring",
    icon: "cloud",
    color: "var(--c-sky)",
    watermark: { text: "Cloud", size: 110 },
  },
  {
    title: "Open-Source Development",
    description:
      "Learning through collaboration, contributing to shared projects, exchanging ideas, and becoming part of the wider developer community.",
    stage: "Exploring",
    icon: "branch",
    color: "var(--c-violet)",
    watermark: { text: "Open", size: 120 },
  },
  {
    title: "Quantum Computing",
    description:
      "Learning the fundamentals of quantum computing, including qubits, superposition and quantum algorithms, and how they could change what problems computers can solve.",
    stage: "Exploring",
    icon: "atom",
    color: "var(--c-violet)",
    watermark: { text: "Quantum", size: 64 },
  },
  {
    title: "High-Performance Computing",
    description:
      "Understanding how parallel processing, efficient algorithms and powerful hardware are combined to solve large, demanding computational problems faster.",
    stage: "Exploring",
    icon: "cpu",
    color: "var(--c-amber)",
    watermark: { text: "HPC", size: 130 },
  },
];
