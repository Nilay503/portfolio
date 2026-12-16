import { useCallback, useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import CustomCursor from './components/CustomCursor';
import CyberBackground from './components/CyberBackground';
import Footer from './components/Footer';
import HeroSandbox from './components/HeroSandbox';
import IntroPortal from './components/IntroPortal';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';

const SECTION_IDS = ['home', 'about', 'projects', 'contact'];

export default function App() {
  const [portalOpen, setPortalOpen] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  useEffect(() => {
    const observers = [];
    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050508] text-slate-200">
      <CyberBackground />

      <CustomCursor />

      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenPortal={() => setPortalOpen(true)}
      />

      <IntroPortal
        isOpen={portalOpen}
        onClose={() => setPortalOpen(false)}
        onNavigate={scrollToSection}
      />

      <main className="relative z-10">
        <HeroSandbox onNavigate={scrollToSection} />
        <AboutSection onNavigate={scrollToSection} />
        <ProjectsSection
          onSelectProject={setSelectedProject}
          onNavigate={scrollToSection}
        />
        <ContactSection />
      </main>

      <Footer onNavigate={scrollToSection} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
