import { oromiaImages } from "./oromiaImages.ts";
import { ethioImages } from "./ethioImages.ts";
import { hubImages } from "./hubImages.ts";
import { adamaImages } from "./adamaImages.ts";

export type ProjectStatus = "deployed" | "concept" | "in-progress";

export const statusLabels: Record<ProjectStatus, string> = {
  deployed: "Developed & deployed",
  concept: "Concept / in design",
  "in-progress": "In progress",
};

export type CoverVariant = "learnsphere" | "city" | "ai";

export interface ProjectImage {
  src: string;
  alt: string;
  caption?: string;
  /** Groups the gallery: "desktop" (web app) or "mobile" (phone app). Defaults to desktop. */
  device?: "desktop" | "mobile";
  /** Pixel size, used to reserve space and avoid layout shift. */
  width?: number;
  height?: number;
  /** Card cover only: "contain" shows the whole image (letterboxed) instead of cropping it. */
  fit?: "cover" | "contain";
}

export interface Project {
  id: string;
  name: string;
  summary: string;
  problem: string;
  contribution: string;
  features: string[];
  /** Short list of things that were genuinely hard or deliberate. Leave empty to hide the block. */
  engineeringNotes: string[];
  tech: string[];
  /** Label for the tech block. Use "Intended architecture" for anything not built yet. */
  techLabel: string;
  status: ProjectStatus;
  cover: CoverVariant;
  /** Card accent: any CSS color or token, e.g. "var(--accent)", "var(--c-sky)", "var(--c-violet)", "var(--c-amber)". */
  color: string;
  /** Large outlined word behind the card text (decorative). */
  watermark?: { text: string; size: number };
  /** null = not published yet. Never invent a URL. */
  github: string | null;
  live: string | null;
  api: string | null;
  /** Optional note shown under the project (for example what is planned vs built). */
  note?: string;
  /**
   * Real screenshots. Put files in /public/projects/<project-id>/ and list their
   * paths here, for example "/projects/oromia-learnsphere/home.webp".
   * The first image is the card cover; all of them appear in the details view.
   * While this is empty, the abstract cover art is shown instead.
   */
  images: ProjectImage[];
}

/**
 * Add new projects by appending to this array. No UI code needs to change.
 * Do not add a project, link, user count or result you cannot back up.
 */
export const projects: Project[] = [
  {
    id: "oromia-learnsphere",
    name: "Oromia LearnSphere",
    summary:
      "A digital educational platform designed to improve access to structured learning materials and examination preparation resources for students in Oromia.",
    problem:
      "Students need structured, grade-appropriate learning material and exam practice that works on low-end phones and slow connections, in their own languages.",
    // REVIEW: written from what you have told me about the build. Edit to match your role exactly.
    contribution:
      "Built end to end as a full-stack project: requirements and information architecture, the React and TypeScript front end, the Express API, the PostgreSQL schema, and deployment.",
    features: [
      "Grade-based learning resources",
      "Subject, chapter and lesson organization",
      "Learning materials and examination preparation",
      "Separate student and administrator interfaces",
      "Multilingual direction: Afaan Oromoo, English and Amharic",
      "Backend API with PostgreSQL integration",
    ],
    engineeringNotes: [
      "Subscription access is decided only on the server. The front end can display state but can never activate it.",
      "Exam previews are enforced by the API, which withholds answers rather than hiding them in the interface.",
      "Payments use a manual receipt flow with an admin review queue and an audit trail, because no live payment gateway is available.",
      "Designed for low-end phones and weak connections, including an in-app reader that can work offline.",
      "Authentication uses refresh-token rotation with reuse detection and server-side role checks.",
    ],
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Cloudflare",
      "Render",
    ],
    techLabel: "Technologies",
    status: "deployed",
    cover: "learnsphere",
    color: "var(--accent)",
    watermark: { text: "Learn", size: 110 },
    github: null,
    live: "https://oromia-learnsphere.pages.dev/",
    api: null,
    note:
      "The API runs on a free hosting tier, so the first request after a quiet period can be slow.",
    images: oromiaImages,
  },
  {
    id: "ethio-cse-ai",
    name: "Ethio CSE AI",
    summary:
      "An AI-powered learning assistant designed to support Ethiopian Computer Science and Engineering students in their academic and professional journeys.",
    problem:
      "Quality learning support for technical subjects is hard to access. Students need help simplifying complex concepts, getting unstuck on code, and preparing for exams.",
    // PLACEHOLDER: replace with what you personally designed or built.
    contribution:
      "Designed and developed an AI-powered academic and career assistant for Ethiopian CSE students, integrating AI capabilities to support technical learning, programming, exam preparation, career guidance, and professional development.",
    // These are the project's stated goals, not confirmed shipped features.
    features: [
      "Simplifies complex technical concepts",
      "Programming assistance",
      "Exam preparation support",
      "Guidance for building practical technology skills",
    ],
    engineeringNotes: [],
    tech: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Gemini API",
      "Generative AI",
      "LLMs",
      "REST APIs",
      "Git",
      "GitHub",
      "Docker",
    ],
    techLabel: "Technologies",
    // REVIEW: set to "in-progress" or "deployed" if that is the truth.
    status: "concept",
    cover: "ai",
    color: "var(--c-violet)",
    watermark: { text: "AI", size: 170 },
    github: null,
    live: null,
    api: null,
    note:
      "The screenshots showcase the platform's interface and key features using sample data.",
    images: ethioImages,
  },
  {
    id: "ethio-servicehub",
    name: "Ethio ServiceHub",
    summary:
      "A digital service marketplace that connects customers with trusted, skilled service providers across Ethiopia, from electricians and plumbers to technicians, tutors and designers.",
    problem:
      "Finding reliable service providers is often difficult due to fragmented information, limited trust, and the lack of a centralized platform for connecting customers with professionals.",
    // PLACEHOLDER: replace with what you personally designed or built.
    contribution:
      "Designed and developed the platform concept, focusing on service discovery, provider profiles, customer connections, booking workflows, and a user-friendly interface.",
    // Taken from the project description. Confirm each one is implemented before publishing.
    features: [
      "Service discovery and provider comparison",
      "Booking management",
      "Customer reviews",
      "Provider verification",
      "Service tracking",
      "Professional provider profiles and service request management",
    ],
    engineeringNotes: [],
    tech: [
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "REST API",
      "JWT",
      "Git",
      "GitHub",
    ],
    techLabel: "Technologies",
    // REVIEW: set to "in-progress" or "deployed" if that is the truth.
    status: "concept",
    cover: "city",
    color: "var(--c-amber)",
    watermark: { text: "Hub", size: 150 },
    github: null,
    live: null,
    api: null,
    note:
      "The screenshots showcase the platform's interface and key features using sample data.",
    images: hubImages,
  },
  {
    id: "adama-city-digital-platform",
    name: "Adama City Digital Platform",
    summary:
      "A digital platform concept focused on improving access to city-related digital services and information through an integrated software system.",
    problem:
      "SME registration, business inspections, and monitoring, along with youth employment records, require a centralized digital system to improve data management, coordination, and administrative oversight.",
    // PLACEHOLDER: replace with what you personally designed or built.
    contribution:
      "Front-End Designer & Developer:I have designed and developed the platform's user interface, creating responsive, user-friendly layouts and interactive components. Focused on delivering an intuitive user experience, consistent visual design, and seamless navigation across devices.",
    features: [],
    engineeringNotes: [],
    // Intended architecture. Remove anything you did not actually use before publishing.
    tech: [
      "React",
      "TypeScript",
      "Node.js",
      "Backend API architecture",
      "PostgreSQL",
      "Prisma",
      "Authentication & authorization",
      "Docker",
    ],
    techLabel: "Intended architecture",
    status: "concept",
    cover: "city",
    color: "var(--c-sky)",
    watermark: { text: "City", size: 130 },
    github: null,
    live: null,
    api: null,
    note:
      "Developed a functional system with integrated frontend, backend, database management, and role-based access control.",
    images: adamaImages,
  },
];
