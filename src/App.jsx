import React, { useEffect, useState } from 'react';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';
import Navbar from './components/Navbar';
import NotFound from './components/NotFound';
import ProjectModal from './components/ProjectModal';
import { profileData } from './data/profile';
import { useResumeAvailability } from './hooks/useResumeAvailability';
import { useScrollReveal } from './hooks/useScrollReveal';
import { useTheme } from './hooks/useTheme';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import DsaSection from './sections/DsaSection';
import EducationSection from './sections/EducationSection';
import GitHubSection from './sections/GitHubSection';
import HeroSection from './sections/HeroSection';
import JourneySection from './sections/JourneySection';
import ProjectsSection from './sections/ProjectsSection';
import ResumeSection from './sections/ResumeSection';
import SkillsSection from './sections/SkillsSection';

function isHomePath(pathname) {
  return (
    pathname === '/' ||
    pathname === '' ||
    pathname === '/index.html' ||
    pathname.endsWith('/index.html')
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const resumeStatus = useResumeAvailability(profileData.resume.filePath);
  const [selectedProject, setSelectedProject] = useState(null);
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useScrollReveal(pathname);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  if (!isHomePath(pathname)) {
    return (
      <NotFound
        onGoHome={() => {
          window.history.pushState({}, '', '/');
          setPathname('/');
        }}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-navy-950 text-slate-900 dark:text-slate-100 transition-colors duration-300">
      <Navbar theme={theme} toggleTheme={toggleTheme} />

      <main className="flex-1">
        <HeroSection resumeStatus={resumeStatus} />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection onSelectProject={setSelectedProject} />
        <GitHubSection />
        <EducationSection />
        <JourneySection />
        <DsaSection />
        <ResumeSection resumeStatus={resumeStatus} />
        <ContactSection />
      </main>

      <Footer />
      <BackToTop />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
