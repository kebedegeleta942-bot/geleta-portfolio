import type { ProjectImage } from "./projects.ts";

/**
 * Ethio CSE AI images: two design concepts (first, used as the card cover) followed by app screenshots (sample data). Files live in public/projects/ethio-cse-ai/.
 * The first image is used as the project card cover. Reorder or remove lines freely.
 */
export const ethioImages: ProjectImage[] = [
  {
    src: "/projects/ethio-cse-ai/home-concept.webp",
    alt:
      "Design concept of the Ethio CSE AI home page: Learn. Build. Innovate. with an illustrated student coding in front of an Ethiopian landmark",
    caption: "Home page (design concept)",
    device: "desktop",
    width: 2304,
    height: 732,
    fit: "contain",
  },
  {
    src: "/projects/ethio-cse-ai/dashboard-concept.webp",
    alt:
      "Design concept of the student dashboard with sidebar navigation, learning progress, quick actions and continue-learning cards",
    caption: "Student dashboard (design concept)",
    device: "desktop",
    width: 2304,
    height: 786,
  },
  {
    src: "/projects/ethio-cse-ai/academic-years.webp",
    alt:
      "Cards for 1st to 5th year and self-learners, with four feature cards: AI mentorship modes, project lab, Build for Ethiopia, local and remote employment",
    caption: "Built for every academic year",
    device: "desktop",
    width: 2000,
    height: 943,
  },
  {
    src: "/projects/ethio-cse-ai/landing.webp",
    alt:
      "Ethio CSE AI landing page: Learn. Build. Innovate. with Enter Student Dashboard button",
    caption: "Landing page",
    device: "desktop",
    width: 2000,
    height: 650,
  },
  {
    src: "/projects/ethio-cse-ai/courses.webp",
    alt:
      "Computer Science and Engineering curriculum page with Ethiopian and Harvard course tabs, search and filters",
    caption: "CS curriculum",
    device: "desktop",
    width: 1324,
    height: 1020,
  },
  {
    src: "/projects/ethio-cse-ai/project-lab.webp",
    alt:
      "Project Lab listing projects by level with problem statement, target users and core features for the selected project",
    caption: "Project Lab and roadmaps",
    device: "desktop",
    width: 2000,
    height: 1076,
  },
  {
    src: "/projects/ethio-cse-ai/careers.webp",
    alt:
      "Career and Ethiopian tech market page with specialization tracks, employers, technical stack and progression roadmaps",
    caption: "Career paths",
    device: "desktop",
    width: 2000,
    height: 1060,
  },
  {
    src: "/projects/ethio-cse-ai/study-planner.webp",
    alt:
      "Study planner with an AI daily coach focus-hours slider and a list of upcoming deadlines",
    caption: "Study planner",
    device: "desktop",
    width: 2000,
    height: 1056,
  },
  {
    src: "/projects/ethio-cse-ai/skills.webp",
    alt:
      "Skills and roadmap grid grouped by discipline with status selectors and Practice with AI buttons",
    caption: "Skills and roadmap",
    device: "desktop",
    width: 2000,
    height: 1028,
  },
  {
    src: "/projects/ethio-cse-ai/freelance.webp",
    alt:
      "Freelance and client engineering hub showing an 8-stage progression framework",
    caption: "Freelance hub",
    device: "desktop",
    width: 2000,
    height: 725,
  },
];
