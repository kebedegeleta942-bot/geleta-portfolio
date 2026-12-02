import type { IconName } from "../components/Icon.tsx";

export interface LearningArea {
  title: string;
  text: string;
  color: string;
  icon: IconName;
  /** Large outlined word behind the card text (decorative), with its size in px. */
  watermark: { text: string; size: number };
}

/** Add, remove or reorder items as your studies change. No progress values are used on purpose. */
export const learningAreas: LearningArea[] = [
  {
    title: "Operating Systems & Computer Architecture",
    text:
      "Understanding processes, threads, memory management, scheduling, and how computer systems work internally.",
    color: "var(--c-sky)",
    icon: "cpu",
    watermark: { text: "OS", size: 150 },
  },
  {
    title: "Data Structures & Algorithms",
    text:
      "Strengthening problem-solving skills through algorithmic thinking, efficient data structures, and computational complexity.",
    color: "var(--accent)",
    icon: "workflow",
    watermark: { text: "DSA", size: 120 },
  },
  {
    title: "Computer Systems Security",
    text:
      "Learning security principles, common vulnerabilities, cryptographic concepts, and techniques for protecting systems.",
    color: "var(--c-rose)",
    icon: "shield",
    watermark: { text: "Security", size: 72 },
  },
  {
    title: "Data Mining & Data Analysis",
    text:
      "Exploring data preprocessing, data transformation, pattern discovery, and extracting useful information from datasets.",
    color: "var(--c-amber)",
    icon: "chart",
    watermark: { text: "Data", size: 120 },
  },
  {
    title: "Artificial Intelligence & Machine Learning",
    text:
      "Developing a deeper understanding of intelligent systems, machine learning fundamentals, and practical AI applications.",
    color: "var(--c-violet)",
    icon: "bot",
    watermark: { text: "AI", size: 170 },
  },
  {
    title: "Advanced Software Engineering",
    text:
      "Improving knowledge of software architecture, clean code, testing, system design, and maintainable application development.",
    color: "var(--c-cyan)",
    icon: "stack",
    watermark: { text: "Design", size: 84 },
  },
];
