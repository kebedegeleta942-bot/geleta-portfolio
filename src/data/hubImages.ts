import type { ProjectImage } from "./projects.ts";

/**
 * Ethio ServiceHub screenshots (sample/demo data). Files live in public/projects/ethio-servicehub/.
 * The first image is the project card cover. Reorder or remove lines freely.
 */
export const hubImages: ProjectImage[] = [
  {
    src: "/projects/ethio-servicehub/home.webp",
    alt:
      "Ethio ServiceHub home page: Find Trusted Services Near You, with a service search, city selector and a team of technicians",
    caption: "Home page",
    device: "desktop",
    fit: "contain",
    width: 2000,
    height: 775,
  },
  {
    src: "/projects/ethio-servicehub/featured-providers.webp",
    alt:
      "Featured verified providers in Adama as cards with rating, jobs done, estimated price, View Profile and Request Service buttons",
    caption: "Featured verified providers",
    device: "desktop",
    width: 2000,
    height: 775,
  },
  {
    src: "/projects/ethio-servicehub/services.webp",
    alt:
      "All service categories page with search, listing electrical, plumbing, automotive, computer, phone, cleaning, appliance and carpentry services in English and local languages",
    caption: "Service categories",
    device: "desktop",
    width: 1956,
    height: 1044,
  },
  {
    src: "/projects/ethio-servicehub/providers.webp",
    alt:
      "Providers listing with filters for category, city, verified only, minimum rating and price range",
    caption: "Find providers",
    device: "desktop",
    width: 1950,
    height: 1034,
  },
  {
    src: "/projects/ethio-servicehub/how-it-works.webp",
    alt:
      "How it works page explaining four steps: find a professional, send a detailed request, coordinate directly, settle and review",
    caption: "How it works",
    device: "desktop",
    width: 1872,
    height: 1034,
  },
];
