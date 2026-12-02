import type { ProjectImage } from "./projects.ts";

/**
 * Adama City Digital Platform (ASEMS) screens. These are design concepts with sample data,
 * so the figures shown in them are placeholders, not real statistics.
 * Files live in public/projects/adama-city-digital-platform/. The first image is the project card cover.
 */
export const adamaImages: ProjectImage[] = [
  {
    src: "/projects/adama-city-digital-platform/landing.webp",
    alt:
      "ASEMS landing page concept: Adama SME Management System hero with the Adama landmark, register buttons for SMEs and jobless youth, service cards and a how-it-works section",
    caption: "Landing page (design concept)",
    device: "desktop",
    width: 2000,
    height: 1333,
  },
  {
    src: "/projects/adama-city-digital-platform/login.webp",
    alt:
      "ASEMS login and register portal concept with email and password fields and a Remember Me option",
    caption: "Login portal (design concept)",
    device: "desktop",
    width: 2000,
    height: 1126,
  },
  {
    src: "/projects/adama-city-digital-platform/registration.webp",
    alt:
      "ASEMS SME registration form concept, a four-step flow with business information, owner details, capital and document upload",
    caption: "SME registration flow (design concept)",
    device: "desktop",
    width: 2000,
    height: 1126,
  },
  {
    src: "/projects/adama-city-digital-platform/dashboard.webp",
    alt:
      "ASEMS dashboard overview concept with summary cards, enterprises by sector chart, development stage chart, quick actions and recent activity",
    caption: "Dashboard overview (design concept, sample data)",
    device: "desktop",
    width: 2000,
    height: 1126,
  },
];
