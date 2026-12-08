import type { Project, ProjectImage } from "./projects";

/**
 * EthioInnovate app screenshots. The app shows sample data (example innovations, organisations and figures)
 * to demonstrate the platform; they are not real submissions or statistics.
 * Files live in public/projects/ethioinnovate/. The first image is the project card cover.
 */
export const ethioInnovateImages: ProjectImage[] = [
  { src: "/projects/ethioinnovate/directory-dark.webp", alt: "Directory in dark theme: innovation cards with photos, sector, status and development phase", caption: "Innovation directory (dark theme)", device: "desktop", width: 2000, height: 945 },
  { src: "/projects/ethioinnovate/directory.webp", alt: "Innovation directory with search, category and region filters and status tabs", caption: "Innovation directory with filters", device: "desktop", width: 2000, height: 1194 },
  { src: "/projects/ethioinnovate/challenges.webp", alt: "Challenge marketplace page, Real-World Problems Seeking Solutions, with search and filters", caption: "Real-world challenges", device: "desktop", width: 2000, height: 1038 },
  { src: "/projects/ethioinnovate/challenges-list.webp", alt: "List of published challenges with deadlines, support offered and Inspect Brief and Submit Solution buttons", caption: "Published challenges", device: "desktop", width: 2000, height: 1132 },
  { src: "/projects/ethioinnovate/programs.webp", alt: "Structured Innovation Programs page with a featured national program", caption: "Innovation programs", device: "desktop", width: 2000, height: 1070 },
  { src: "/projects/ethioinnovate/program-detail.webp", alt: "Program cards showing timeline, eligibility and program stages", caption: "Program timelines and stages", device: "desktop", width: 2000, height: 1206 },
  { src: "/projects/ethioinnovate/impact-dark.webp", alt: "National Innovation Impact and Analytics dashboard with indicator tiles, sector distribution and regional participation, dark theme", caption: "Impact & analytics (dark theme)", device: "desktop", width: 2000, height: 1183 },
  { src: "/projects/ethioinnovate/impact.webp", alt: "National Innovation Impact and Analytics dashboard, light theme", caption: "Impact & analytics", device: "desktop", width: 2000, height: 1120 },
  { src: "/projects/ethioinnovate/resources.webp", alt: "Innovation Guidelines and Reference Library with guideline, framework and policy notes", caption: "Guidelines & reference library", device: "desktop", width: 2000, height: 1023 },
  { src: "/projects/ethioinnovate/innovation-detail.webp", alt: "Innovation detail view with lead innovator, institution, category, problem addressed and proposed solution", caption: "Innovation detail", device: "desktop", width: 1859, height: 1492 },
  { src: "/projects/ethioinnovate/innovation-detail-2.webp", alt: "Innovation detail view with technical architecture, potential impact and required resources", caption: "Innovation detail: architecture and impact", device: "desktop", width: 1547, height: 1492 },
  { src: "/projects/ethioinnovate/innovation-detail-dark.webp", alt: "Innovation detail view in dark theme", caption: "Innovation detail (dark theme)", device: "desktop", width: 1687, height: 1539 },
  { src: "/projects/ethioinnovate/pathway.webp", alt: "Development pathway status in nine stages, verified implementation milestones and evaluation actions", caption: "Development pathway & milestones", device: "desktop", width: 1742, height: 1492 },
];

export const ethioInnovateProject: Project = {
  id: "ethioinnovate",
  name: "EthioInnovate",
  summary:
    "A national innovation and collaboration platform that connects innovators, universities, industries, NGOs and government institutions to solve real-world challenges together.",
  problem:
    "Great ideas often stay ideas. EthioInnovate bridges the gap between innovative ideas and real-world implementation by giving innovators, organizations with real problems, universities, evaluators and industry partners one centralized place to work together.",
  contribution: "Full-Stack Developer & Founder",
  features: [
    "Innovation and project idea submission",
    "Real-world problem publishing by organizations and institutions",
    "Collaboration between innovators, universities, industries, and NGOs",
    "Evaluation and refinement of innovative solutions",
    "Support for transforming ideas into practical, impactful projects",
    "A centralized ecosystem for promoting Ethiopian innovation",
  ],
  engineeringNotes: [],
  tech: ["React", "TypeScript", "Vite", "Firebase", "Cloud Firestore", "Firebase Authentication", "Git", "GitHub"],
  techLabel: "Technologies",
  status: "in-progress",
  cover: "ai",
  color: "var(--c-rose)",
  watermark: { text: "Ideas", size: 130 },
  github: null,
  live: null,
  api: null,
  note: "Vision: building a connected national innovation ecosystem where every great idea has the opportunity to become a meaningful solution. The screens shown use sample data (example innovations, organizations and figures) to demonstrate the platform; they are not real submissions or statistics.",
  images: ethioInnovateImages,
};
