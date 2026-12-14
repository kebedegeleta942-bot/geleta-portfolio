import type { Project, ProjectImage } from "./projects";

/**
 * RouteIQ screenshots. The app is a front-end build that runs on sample data (vehicles, drivers, routes and
 * figures are examples); it is not connected to live vehicles or telemetry.
 * Files live in public/projects/routeiq/. The first image is the project card cover.
 */
export const routeIQImages: ProjectImage[] = [
  { src: "/projects/routeiq/00-home-cover.webp", alt: "RouteIQ home page hero with the headline Move Smarter. Manage Better. Drive the Future., trucks and cars on a city highway, and a live operational snapshot card", caption: "Home page hero, enhanced preview image (sample data)", device: "desktop", width: 3616, height: 1740 },
  { src: "/projects/routeiq/01-home.webp", alt: "RouteIQ home page with the headline Move Smarter. Manage Better. Drive the Future., a live operational snapshot and the main fleet navigation", caption: "Home page as built, light navigation bar (sample data)", device: "desktop", fit: "contain", width: 2676, height: 1170 },
  { src: "/projects/routeiq/02-home-dark-ui.webp", alt: "RouteIQ home page with the dark interface, showing the fleet command header and the operational snapshot", caption: "Home page, dark theme (sample data)", device: "desktop", width: 2696, height: 1254 },
  { src: "/projects/routeiq/03-platform-capabilities.webp", alt: "Platform capabilities section with eight module cards: fleet management, live vehicle tracking, driver management, delivery management, vehicle maintenance, fuel and energy, route planning and fleet analytics", caption: "Platform capabilities (sample data)", device: "desktop", width: 2462, height: 966 },
  { src: "/projects/routeiq/04-workflow-why-routeiq.webp", alt: "Four-step operational workflow and a Why choose RouteIQ section with six benefit cards", caption: "Workflow and why RouteIQ (sample data)", device: "desktop", width: 2080, height: 1042 },
  { src: "/projects/routeiq/05-fleet-vehicle-classes.webp", alt: "Cards for fleet vehicle classes such as sedans, SUVs, pickup trucks, cargo trucks, delivery vans and heavy-duty trucks", caption: "Fleet vehicle classes (sample data)", device: "desktop", width: 2244, height: 1076 },
  { src: "/projects/routeiq/06-industries.webp", alt: "Industries We Support section covering logistics, delivery companies, construction, manufacturing, distribution and corporate fleets", caption: "Industries supported (sample data)", device: "desktop", width: 2436, height: 1046 },
  { src: "/projects/routeiq/07-call-to-action.webp", alt: "Closing call to action, Your Fleet. Your Operations. One Intelligent Platform., with the footer navigation", caption: "Call to action and footer (sample data)", device: "desktop", width: 2696, height: 1028 },
  { src: "/projects/routeiq/08-overview.webp", alt: "Fleet overview dashboard with active deliveries, vehicle and driver availability, on-time rate, a live corridor map and a route detail panel", caption: "Fleet overview dashboard (sample data)", device: "desktop", width: 2688, height: 1188 },
  { src: "/projects/routeiq/09-live-tracking.webp", alt: "Live tracking screen with a corridor map of hubs and routes and a side panel showing the active route, unit, driver, stop sequence and trip statistics", caption: "Live vehicle tracking (sample data)", device: "desktop", width: 2706, height: 1226 },
  { src: "/projects/routeiq/09a-map-view-light.webp", alt: "Close-up of the corridor map in the light theme with hub markers, route lines, weather and road-works overlays, a map legend and an active route card", caption: "Corridor map close-up, light theme (sample data, simplified demo basemap)", device: "desktop", width: 1996, height: 978 },
  { src: "/projects/routeiq/09b-map-view-dark.webp", alt: "Close-up of the corridor map in the dark theme with hub markers, route lines, weather and road-works overlays, a map legend and an active route card", caption: "Corridor map close-up, dark theme (sample data, simplified demo basemap)", device: "desktop", width: 1888, height: 822 },
  { src: "/projects/routeiq/10-route-planning.webp", alt: "Route planning screen with a multi-stop corridor builder, optimization priority, vehicle class, load utilization and a cost and reliability summary", caption: "Route planning, dark theme (sample data)", device: "desktop", width: 2322, height: 1084 },
  { src: "/projects/routeiq/11-route-planning-light.webp", alt: "Route planning screen in the light theme with the corridor builder, map and projected fuel and toll breakdown", caption: "Route planning, light theme (sample data)", device: "desktop", width: 2700, height: 1302 },
  { src: "/projects/routeiq/12-vehicles.webp", alt: "Vehicle catalogue cards showing unit, driver, fuel level, odometer, last maintenance and system health indicators", caption: "Vehicle management (sample data)", device: "desktop", width: 2362, height: 1084 },
  { src: "/projects/routeiq/13-vehicles-light.webp", alt: "Vehicle catalogue cards in the light theme with driver, fuel, mileage and system health", caption: "Vehicle management, light theme (sample data)", device: "desktop", width: 2294, height: 1084 },
  { src: "/projects/routeiq/14-vehicle-detail.webp", alt: "Vehicle detail page with registration, model year, fuel type, transmission, mileage and condition indicators for seven vehicle systems", caption: "Vehicle details and condition (sample data)", device: "desktop", width: 2398, height: 1024 },
  { src: "/projects/routeiq/15-maintenance-repairs.webp", alt: "Maintenance repair workflow with repair tickets showing status, component, technician and cost", caption: "Maintenance and repair workflow (sample data)", device: "desktop", width: 2696, height: 874 },
  { src: "/projects/routeiq/16-report-issue.webp", alt: "Report Component Issue dialog for starting a repair workflow, with vehicle, component, priority, technician, spare parts and estimated cost fields", caption: "Report a component issue (sample data)", device: "desktop", width: 1674, height: 1006 },
  { src: "/projects/routeiq/17-fuel-energy-dashboard.webp", alt: "Fuel and Energy Management dashboard with consumption, expense and efficiency tiles, fuel categories and an energy cost per vehicle chart", caption: "Fuel and energy dashboard (sample data)", device: "desktop", width: 2414, height: 1120 },
  { src: "/projects/routeiq/18-fuel-types.webp", alt: "Multi-fuel visual directory listing petrol, diesel and premium petrol with consumption and average cost", caption: "Fuel types (sample data)", device: "desktop", width: 2586, height: 952 },
  { src: "/projects/routeiq/19-ev-batteries.webp", alt: "EV battery cards with state of charge, estimated range, battery health and a five-day charge versus consumption chart", caption: "EV batteries (sample data)", device: "desktop", width: 2598, height: 1096 },
  { src: "/projects/routeiq/20-charging-stations.webp", alt: "Charging stations list showing total, available and occupied ports and charging speed for each station", caption: "Charging stations (sample data)", device: "desktop", width: 2568, height: 918 },
  { src: "/projects/routeiq/21-charging-sessions-dark.webp", alt: "EV charging sessions list with progress bars, delivered energy, cost and session controls", caption: "EV charging sessions, dark theme (sample data)", device: "desktop", width: 2614, height: 858 },
  { src: "/projects/routeiq/22-charging-sessions-light.webp", alt: "EV charging sessions list in the light theme with status filters and per-session controls", caption: "EV charging sessions, light theme (sample data)", device: "desktop", width: 2390, height: 1104 },
  { src: "/projects/routeiq/23-energy-analytics-light.webp", alt: "Energy analytics with vehicle energy distribution, energy cost per vehicle and monthly fuel, electricity and expense trend charts", caption: "Energy analytics, light theme (sample data)", device: "desktop", width: 2588, height: 944 },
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
