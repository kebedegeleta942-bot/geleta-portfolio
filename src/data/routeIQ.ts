import type { Project, ProjectImage } from "./projects";

/**
 * RouteIQ screenshots. The app is a front-end build that runs on sample data (vehicles, drivers, routes and
 * figures are examples); it is not connected to live vehicles or telemetry.
 * Files live in public/projects/routeiq/. The first image is the project card cover.
 */
export const routeIQImages: ProjectImage[] = [
  { src: "/projects/routeiq/00-home-cover.webp", alt: "RouteIQ home page hero with the headline Move Smarter. Manage Better. Drive the Future., trucks and cars on a city highway, and a live operational snapshot card", caption: "Home page, light theme (sample data)", device: "desktop", width: 2702, height: 1276 },
  { src: "/projects/routeiq/l11-about.webp", alt: "About RouteIQ section, One Platform. Complete Fleet Intelligence., with four benefit cards", caption: "About RouteIQ, light theme (sample data)", device: "desktop", width: 2692, height: 1268 },
  { src: "/projects/routeiq/l09-capabilities.webp", alt: "Platform capabilities section with eight module cards from fleet management to fleet analytics", caption: "Platform capabilities, light theme (sample data)", device: "desktop", width: 2250, height: 850 },
  { src: "/projects/routeiq/l08-workflow-why.webp", alt: "Four-step operational workflow and a Why choose RouteIQ section with six benefit cards", caption: "Workflow and why RouteIQ, light theme (sample data)", device: "desktop", width: 1754, height: 1076 },
  { src: "/projects/routeiq/l10-vehicle-classes.webp", alt: "Vehicle class cards for cargo trucks, delivery vans and heavy-duty trucks with transmission, economy and base hub", caption: "Fleet vehicle classes, light theme (sample data)", device: "desktop", width: 2240, height: 576 },
  { src: "/projects/routeiq/01-home.webp", alt: "RouteIQ home page in the dark theme with the headline Move Smarter. Manage Better. Drive the Future., trucks on a city highway and a live operational snapshot card", caption: "Home page, dark theme (sample data)", device: "desktop", fit: "contain", width: 2700, height: 1276 },
  { src: "/projects/routeiq/08-overview.webp", alt: "Fleet overview dashboard with active deliveries, vehicle and driver availability, on-time rate, a live corridor map and a route detail panel", caption: "Fleet overview dashboard (sample data)", device: "desktop", width: 2688, height: 1188 },
  { src: "/projects/routeiq/09-live-tracking.webp", alt: "Live tracking screen with a corridor map of hubs and routes and a side panel showing the active route, unit, driver, stop sequence and trip statistics", caption: "Live vehicle tracking (sample data)", device: "desktop", width: 2706, height: 1226 },
  { src: "/projects/routeiq/09a-map-view-light.webp", alt: "Close-up of the corridor map in the light theme with hub markers, route lines, weather and road-works overlays, a map legend and an active route card", caption: "Corridor map close-up, light theme (sample data, simplified demo basemap)", device: "desktop", width: 1996, height: 978 },
  { src: "/projects/routeiq/09b-map-view-dark.webp", alt: "Close-up of the corridor map in the dark theme with hub markers, route lines, weather and road-works overlays, a map legend and an active route card", caption: "Corridor map close-up, dark theme (sample data, simplified demo basemap)", device: "desktop", width: 1888, height: 822 },
  { src: "/projects/routeiq/l07-vehicle-cards.webp", alt: "Vehicle cards showing registration, model, assigned driver, fuel and economy, odometer, last maintenance and system health dots", caption: "Vehicle cards, light theme (sample data)", device: "desktop", width: 2240, height: 1078 },
  { src: "/projects/routeiq/14-vehicle-detail.webp", alt: "Vehicle detail page with registration, model year, fuel type, transmission, mileage and condition indicators for seven vehicle systems", caption: "Vehicle details and condition (sample data)", device: "desktop", width: 2398, height: 1024 },
  { src: "/projects/routeiq/l06-compliance.webp", alt: "Vehicle compliance dashboard with compliance percentages, a document status donut chart and a list of vehicles needing attention", caption: "Vehicle compliance dashboard, light theme (sample data)", device: "desktop", width: 2692, height: 1246 },
  { src: "/projects/routeiq/l05-driver-safety.webp", alt: "Driver safety and incidents dashboard with incident counts, an incident trend chart by severity and a list of safety alerts", caption: "Driver safety and incidents, light theme (sample data)", device: "desktop", width: 2714, height: 1268 },
  { src: "/projects/routeiq/l04-route-planning.webp", alt: "Corridor Route Builder with origin and destination hubs, optimization priority, vehicle class and load, next to a map of Ethiopia with hubs, route lines and weather overlays", caption: "Route planning with the corridor map, light theme (sample data, simplified demo basemap)", device: "desktop", width: 2708, height: 1270 },
  { src: "/projects/routeiq/l03-maintenance-dashboard.webp", alt: "Maintenance Management dashboard with record counts, a cost-by-component bar chart and a list of vehicles needing attention", caption: "Maintenance management dashboard, light theme (sample data)", device: "desktop", width: 2688, height: 1202 },
  { src: "/projects/routeiq/l02-maintenance-repairs.webp", alt: "Repair workflow cards with component images, repair status, technician and cost, with status selectors and Complete buttons", caption: "Maintenance repair workflow, light theme (sample data)", device: "desktop", width: 2708, height: 1228 },
  { src: "/projects/routeiq/16-report-issue.webp", alt: "Report Component Issue dialog for starting a repair workflow, with vehicle, component, priority, technician, spare parts and estimated cost fields", caption: "Report a component issue (sample data)", device: "desktop", width: 1674, height: 1006 },
  { src: "/projects/routeiq/17-fuel-energy-dashboard.webp", alt: "Fuel and Energy Management dashboard with consumption, expense and efficiency tiles, fuel categories and an energy cost per vehicle chart", caption: "Fuel and energy dashboard (sample data)", device: "desktop", width: 2414, height: 1120 },
  { src: "/projects/routeiq/23-energy-analytics-light.webp", alt: "Energy analytics with vehicle energy distribution, energy cost per vehicle and monthly fuel, electricity and expense trend charts", caption: "Energy analytics, light theme (sample data)", device: "desktop", width: 2588, height: 944 },
  { src: "/projects/routeiq/18-fuel-types.webp", alt: "Multi-fuel visual directory listing petrol, diesel and premium petrol with consumption and average cost", caption: "Fuel types (sample data)", device: "desktop", width: 2586, height: 952 },
  { src: "/projects/routeiq/19-ev-batteries.webp", alt: "EV battery cards with state of charge, estimated range, battery health and a five-day charge versus consumption chart", caption: "EV batteries (sample data)", device: "desktop", width: 2598, height: 1096 },
  { src: "/projects/routeiq/20-charging-stations.webp", alt: "Charging stations list showing total, available and occupied ports and charging speed for each station", caption: "Charging stations (sample data)", device: "desktop", width: 2568, height: 918 },
  { src: "/projects/routeiq/22-charging-sessions-light.webp", alt: "EV charging sessions list in the light theme with status filters and per-session controls", caption: "EV charging sessions, light theme (sample data)", device: "desktop", width: 2390, height: 1104 },
  { src: "/projects/routeiq/21-charging-sessions-dark.webp", alt: "EV charging sessions list with progress bars, delivered energy, cost and session controls", caption: "EV charging sessions, dark theme (sample data)", device: "desktop", width: 2614, height: 858 },
  { src: "/projects/routeiq/l01-hubs-depots.webp", alt: "Hubs and Depots page listing the depots with docks, turnaround, daily tonnage, active routes and capacity bars", caption: "Hubs and depots, light theme (sample data)", device: "desktop", width: 2702, height: 1150 },
  { src: "/projects/routeiq/06-industries.webp", alt: "Industries We Support section covering logistics, delivery companies, construction, manufacturing, distribution and corporate fleets", caption: "Industries supported (sample data)", device: "desktop", width: 2436, height: 1046 },
  { src: "/projects/routeiq/07-call-to-action.webp", alt: "Closing call to action, Your Fleet. Your Operations. One Intelligent Platform., with the footer navigation", caption: "Call to action and footer (sample data)", device: "desktop", width: 2696, height: 1028 },
];

export const routeIQProject: Project & { statusLabel?: string } = {
  id: "routeiq",
  name: "RouteIQ",
  summary:
    "A centralized fleet and logistics management platform that brings vehicle management, driver coordination, delivery operations, route planning, fuel and energy management, maintenance and performance analytics into one unified interface.",
  problem:
    "Managing a transportation operation usually means juggling separate tools for vehicles, drivers, deliveries, routes, fuel and maintenance. RouteIQ aims to simplify these workflows, improve operational visibility, reduce management overhead and support data-driven decisions through intelligent, AI-supported insights.",
  contribution:
    "Front-End Developer: developed the user-facing application and built an intuitive, professional and well-organized interface.",
  features: [
    "Fleet overview and dashboard",
    "Vehicle management",
    "Driver management",
    "Delivery management",
    "Route planning",
    "Fuel and energy management",
    "Maintenance management",
    "Analytics and reports",
    "AI Intelligence",
    "Hubs and depots",
    "Notifications and settings",
  ],
  engineeringNotes: [],
  tech: ["React.js", "TypeScript", "Tailwind CSS"],
  techLabel: "Technologies",
  status: "in-progress",
  statusLabel: "Developed (front end)",
  cover: "city",
  color: "var(--c-cyan)",
  watermark: { text: "Fleet", size: 130 },
  github: null,
  live: null,
  api: null,
  note: "A front-end build. The screens use sample data (example vehicles, drivers, routes and figures) and simulated telemetry; they are not connected to live vehicles or real fleet records.",
  images: routeIQImages,
};
