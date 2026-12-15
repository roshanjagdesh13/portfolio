import { motion } from 'framer-motion';
import { ArrowUpRight, Code2, Download, Sparkles, User } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { ProjectItem } from '../../data/projects';
import { UNIVERSE_CHARACTERS, type UniverseCharacter } from '../../data/universeCharacters';
import { CharacterArt } from './CharacterArt';

interface UniverseHubProps {
  projects: ProjectItem[];
  onSelectCharacter: (character: UniverseCharacter) => void;
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects: () => void;
  onOpenCv: () => void;
}

const FLAGSHIP_IDS = [
  'finomaly',
  'ai-lab-magic',
  'pakistan-transparent-web',
  '3d-cube-puzzle-webxr',
];

export function UniverseHub({
  projects,
  onSelectCharacter,
  onSelectProject,
  onViewAllProjects,
  onOpenCv,
}: UniverseHubProps) {
  const flagships = projects.filter((p) => FLAGSHIP_IDS.includes(p.id));

  return (
    <div className="relative z-10 mx-auto max-w-6xl px-6 py-10 md:py-14">
      {/* Compact Hero Header */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col justify-between gap-6 border-b border-[#2E2E36] pb-10 lg:flex-row lg:items-center"
      >
        <div className="flex flex-col gap-4">
          <div className="flex flex-wrap items-center gap-4">
            <img
              src={PROFILE.photoPath}
              alt="Portrait of Roshan Jagdesh"
              className="h-16 w-16 rounded-md border border-[#2E2E36] object-cover object-[50%_20%]"
            />
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#D6C4A1]/40 bg-[#202026] px-3 py-1 font-mono text-xs text-[#D6C4A1]">
                <span className="h-2 w-2 rounded-full bg-[#D6C4A1]" />
                INTERACTIVE SKILL UNIVERSE
              </span>
              <p className="mt-1 font-mono text-xs text-[#ACA9A2]">
                BSCS (2023–Present) · FAST-NUCES Peshawar · Pakistan
              </p>
            </div>
          </div>

          <h1 className="font-headline text-3xl font-bold tracking-tight text-[#F2EFE9] sm:text-5xl">
            {PROFILE.name}
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#ACA9A2]">
            {PROFILE.summaryFromCV} Select any character below to enter its interactive environment, skills, and projects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
          <button
            type="button"
            onClick={onOpenCv}
            className="inline-flex items-center gap-2 rounded bg-[#D6C4A1] px-4 py-2.5 text-sm font-medium text-[#12100C] transition-colors hover:bg-[#E5D6B8]"
          >
            <Download className="h-4 w-4" />
            <span>Download CV</span>
          </button>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#2E2E36] bg-[#18181C] text-[#F2EFE9] transition-colors hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
          >
            <Code2 className="h-4 w-4" />
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#2E2E36] bg-[#18181C] text-[#F2EFE9] transition-colors hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
          >
            <User className="h-4 w-4" />
          </a>
        </div>
      </motion.div>

      {/* 6 Clickable Animated Characters */}
      <div className="mt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <span className="font-mono text-xs font-medium text-[#D6C4A1]">
              ~/universe/characters
            </span>
            <h2 className="font-headline text-2xl font-semibold text-[#F2EFE9] sm:text-3xl">
              Choose a Character Environment
            </h2>
          </div>
          <span className="font-mono text-xs text-[#ACA9A2]">
            6 Interactive Domains · Click to Enter
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {UNIVERSE_CHARACTERS.map((char, idx) => (
            <motion.button
              key={char.id}
              type="button"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              whileHover={{ y: -4 }}
              onClick={() => onSelectCharacter(char)}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#2E2E36] bg-[#141417] text-left transition-colors hover:border-[#D6C4A1]"
            >
              <div className="border-b border-[#2E2E36]">
                <CharacterArt id={char.id} size="card" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-[#D6C4A1]">{char.code}</span>
                    <span className="font-mono text-[11px] text-[#7A7770]">
                      {char.projectIds.length} {char.projectIds.length === 1 ? 'project' : 'projects'}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-headline text-xl font-semibold text-[#F2EFE9] group-hover:text-[#D6C4A1]">
                    {char.roleTitle}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#ACA9A2]">{char.name}</p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#ACA9A2]">{char.tagline}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#2E2E36] pt-3 font-mono text-xs text-[#D6C4A1]">
                  <span>Enter {char.environmentName.split(' ')[0]} Lab</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Distinct Flagship Project Environments */}
      <div className="mt-14 border-t border-[#2E2E36] pt-10">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-medium text-[#D6C4A1]">
              ~/universe/missions
            </span>
            <h2 className="font-headline text-2xl font-semibold text-[#F2EFE9]">
              Featured Project Environments
            </h2>
          </div>
          <button
            type="button"
            onClick={onViewAllProjects}
            className="inline-flex items-center gap-1.5 rounded border border-[#2E2E36] bg-[#18181C] px-4 py-2 font-mono text-xs text-[#F2EFE9] transition-colors hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#D6C4A1]" />
            <span>Explore All {projects.length} Repositories</span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {flagships.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project)}
              className="group flex items-start justify-between gap-4 rounded-md border border-[#2E2E36] bg-[#141417] p-5 text-left transition-colors hover:border-[#D6C4A1]"
            >
              <div>
                <span className="font-mono text-[11px] text-[#D6C4A1]">
                  {project.metricsBadge ?? project.visibility}
                </span>
                <h3 className="mt-1 font-headline text-lg font-semibold text-[#F2EFE9] group-hover:text-[#D6C4A1]">
                  {project.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#ACA9A2]">{project.subtitle}</p>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-[#ACA9A2] group-hover:text-[#D6C4A1]" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
