import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { UniverseHub } from "./components/universe/UniverseHub";
import { StarfieldCanvas } from "./components/universe/StarfieldCanvas";
import { CharacterEnvironment } from "./components/universe/CharacterEnvironment";
import { ProjectEnvironment } from "./components/universe/ProjectEnvironment";
import { CURATED_PROJECTS, type ProjectItem } from "./data/projects";
import type { UniverseCharacter } from "./data/universeCharacters";
import { PROFILE } from "./data/profile";
import "./universe.css";
const projects = CURATED_PROJECTS.filter((p) => p.visibility !== "Private");
function Universe() {
  const [character, select] = useState<UniverseCharacter | null>(null);
  const [project, open] = useState<ProjectItem | null>(null);
  useEffect(() => { window.scrollTo(0, 0); }, [character, project]);
  return (
    <MotionConfig reducedMotion="user">
      <StarfieldCanvas />
      <main className="relative z-10">
        <div className="mx-auto max-w-6xl px-6 pt-6">
          <a href="./">← Portfolio</a>
        </div>
        {project ? (
          <ProjectEnvironment project={project} onBack={() => open(null)} />
        ) : character ? (
          <CharacterEnvironment
            character={character}
            projects={projects}
            onBack={() => select(null)}
            onOpenProject={open}
          />
        ) : (
          <UniverseHub
            projects={projects}
            onSelectCharacter={select}
            onSelectProject={open}
            onViewAllProjects={() => location.assign("./#projects")}
            onOpenCv={() => location.assign(PROFILE.cvPath)}
          />
        )}
      </main>
    </MotionConfig>
  );
}
createRoot(document.getElementById("root")!).render(<Universe />);
