import { Footer } from "./components/Footer.tsx";
import { Navbar } from "./components/Navbar.tsx";
import { About } from "./sections/About.tsx";
import { Certifications } from "./sections/Certifications.tsx";
import { Contact } from "./sections/Contact.tsx";
import { Hero } from "./sections/Hero.tsx";
import { Interests } from "./sections/Interests.tsx";
import { Learning } from "./sections/Learning.tsx";
import { Philosophy } from "./sections/Philosophy.tsx";
import { Projects } from "./sections/Projects.tsx";
import { Skills } from "./sections/Skills.tsx";
import { useTheme } from "./hooks/useTheme.ts";

export default function App() {
  const { theme, toggle } = useTheme();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Interests />
        <Philosophy />
        <Learning />
        <Certifications />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
