import { useMemo, useState } from 'react';
import { CURATED_PROJECTS, type ProjectItem } from './data/projects';
import { PROFILE } from './data/profile';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ResearchSection } from './components/ResearchSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { CvModal } from './components/CvModal';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [cvOpen, setCvOpen] = useState(false);
  const { autoProjects, syncState } = useGitHubRepos(PROFILE.githubUsername, CURATED_PROJECTS);

  const allProjects = useMemo(
    () => [...CURATED_PROJECTS, ...autoProjects],
    [autoProjects],
  );

  return (
    <div className="min-h-screen bg-[#0F150E] text-[#DDE5D8]">
      <Navbar onOpenCv={() => setCvOpen(true)} />
      <main id="top" className="mx-auto max-w-6xl px-6">
        <Hero onOpenCv={() => setCvOpen(true)} />
        <AboutSection projects={allProjects} onSelectProject={setSelectedProject} />
        <SkillsSection />
        <ProjectsSection
          projects={allProjects}
          syncState={syncState}
          autoCount={autoProjects.length}
          onSelectProject={setSelectedProject}
        />
        <ResearchSection />
        <ContactSection onOpenCv={() => setCvOpen(true)} />
      </main>
      <Footer />
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </div>
  );
}

export default App;
