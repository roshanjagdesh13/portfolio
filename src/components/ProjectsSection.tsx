import { useState } from 'react';
import { Code2, ExternalLink, Eye, Lock, RefreshCw } from 'lucide-react';
import { PROJECT_CATEGORIES, type ProjectCategory, type ProjectItem } from '../data/projects';
import { PROFILE } from '../data/profile';
import { ProjectVisual } from './ProjectVisual';

interface ProjectsSectionProps {
  projects: ProjectItem[];
  syncState: 'syncing' | 'synced' | 'offline';
  autoCount: number;
  onSelectProject: (project: ProjectItem) => void;
}

export function ProjectsSection({
  projects,
  syncState,
  autoCount,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All' | ProjectCategory>('All');

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.categories.includes(activeCategory));

  return (
    <section id="projects" className="border-b border-[#3E4A3C] py-12 md:py-20">
      <div className="flex flex-col gap-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium text-[#67DF70]">~/projects</span>
            <h2 className="font-headline text-[28px] font-semibold leading-[34px] text-[#DDE5D8] md:text-[36px] md:leading-[44px]">
              Featured Projects
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              role="status"
              className="inline-flex items-center gap-2 rounded-full bg-[#252C24] px-3 py-1 font-mono text-xs font-medium text-[#CEBDFF]"
            >
              <span>{projects.length} Repositories</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#3E4A3C] bg-[#171D16] px-3 py-1 font-mono text-xs text-[#BDCAB8]">
              <RefreshCw
                className={`h-3 w-3 text-[#67DF70] ${syncState === 'syncing' ? 'animate-spin' : ''}`}
              />
              {syncState === 'syncing' && <span>Syncing @{PROFILE.githubUsername}…</span>}
              {syncState === 'synced' && (
                <span>{autoCount > 0 ? `+${autoCount} auto-synced` : 'GitHub synced'}</span>
              )}
              {syncState === 'offline' && <span>Local catalog</span>}
            </span>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? projects.length
                : projects.filter((p) => p.categories.includes(cat)).length;
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1 font-mono text-xs font-medium transition-colors duration-150 ${
                  active
                    ? 'border-[#67DF70] bg-[#67DF70] text-[#00390D]'
                    : 'border-[#3E4A3C] bg-[#252C24] text-[#BDCAB8] hover:border-[#67DF70] hover:text-[#DDE5D8]'
                }`}
              >
                <span>{cat}</span>
                <span className={active ? 'text-[#00390D]/80' : 'text-[#879484]'}>({count})</span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Editorial Card Grid matching code.html */}
        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const firstTagColor =
              idx % 3 === 0 ? '#67DF70' : idx % 3 === 1 ? '#CEBDFF' : '#7BD0FF';
            return (
              <article
                key={project.id}
                className="group flex h-full flex-col justify-between overflow-hidden rounded-md border border-[#3E4A3C] bg-[#1B2119] transition-colors duration-150 hover:border-[#67DF70]"
              >
                <div className="flex flex-col">
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => onSelectProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        onSelectProject(project);
                      }
                    }}
                    className="cursor-pointer focus-visible:outline-none"
                  >
                    <ProjectVisual project={project} />
                  </div>

                  <div className="flex flex-col gap-4 p-6">
                    <header className="flex flex-col gap-1.5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-headline text-[20px] font-semibold leading-[28px] text-[#DDE5D8]">
                          <button
                            type="button"
                            onClick={() => onSelectProject(project)}
                            className="text-left transition-colors hover:text-[#67DF70]"
                          >
                            {project.title}
                          </button>
                        </h3>
                        <span className="rounded-sm border border-[#3E4A3C] bg-[#171D16] px-2 py-0.5 font-mono text-[11px] text-[#BDCAB8]">
                          {project.visibility}
                        </span>
                      </div>
                      <p className="text-[15px] leading-[24px] text-[#BDCAB8]">
                        {project.description}
                      </p>
                    </header>

                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 6).map((tech, tIdx) => (
                        <span
                          key={tech}
                          className="rounded-sm bg-[#252C24] px-2.5 py-0.5 font-mono text-xs font-medium"
                          style={{ color: tIdx === 0 ? firstTagColor : '#BDCAB8' }}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <footer className="flex flex-wrap items-center gap-2 border-t border-[#3E4A3C] px-6 py-4">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1.5 rounded bg-[#67DF70] px-4 py-2 text-xs font-medium text-[#00390D] transition-opacity duration-150 hover:opacity-90"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Project</span>
                  </button>

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded border border-[#3E4A3C] bg-[#252C24] px-4 py-2 text-xs font-medium text-[#DDE5D8] transition-colors duration-150 hover:border-[#67DF70]"
                  >
                    {project.visibility === 'Private' ? (
                      <Lock className="h-3.5 w-3.5" />
                    ) : (
                      <Code2 className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {project.visibility === 'Private' ? 'Repo (Private)' : 'GitHub Repository'}
                    </span>
                  </a>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border border-[#3E4A3C] bg-[#171D16] px-3.5 py-2 text-xs font-medium text-[#7BD0FF] transition-colors duration-150 hover:border-[#7BD0FF]"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      <span>Live</span>
                    </a>
                  )}
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
