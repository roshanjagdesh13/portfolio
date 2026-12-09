import { useState } from 'react';
import { ArrowUpRight, Cpu, Orbit, Server, Shield, Wrench } from 'lucide-react';
import { TECHNICAL_INTERESTS, type InterestId } from '../data/interests';
import { PROFILE } from '../data/profile';
import type { ProjectItem } from '../data/projects';

interface AboutSectionProps {
  projects: ProjectItem[];
  onSelectProject: (project: ProjectItem) => void;
}

const DOMAIN_ICONS: Record<InterestId, typeof Wrench> = {
  'software-engineering': Wrench,
  'ai-ml': Cpu,
  backend: Server,
  cybersecurity: Shield,
  'space-tech': Orbit,
};

export function AboutSection({ projects, onSelectProject }: AboutSectionProps) {
  const [activeInterestId, setActiveInterestId] = useState<InterestId | null>(null);
  const activeInterest = TECHNICAL_INTERESTS.find((i) => i.id === activeInterestId) ?? null;
  const matchingProjects = activeInterest
    ? projects.filter((p) => p.interests.includes(activeInterest.id))
    : [];

  return (
    <section id="about" className="border-b border-[#2E2E36] py-12 md:py-20">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        {/* Left 4 columns: Section title & Education */}
        <div className="flex flex-col gap-3 lg:col-span-4">
          <span className="font-mono text-xs font-medium text-[#D6C4A1]">~/about-me</span>
          <h2 className="font-headline text-[28px] font-semibold leading-[34px] text-[#F2EFE9] md:text-[36px] md:leading-[44px]">
            About Me
          </h2>
          <p className="font-mono text-xs leading-[18px] text-[#ACA9A2]">
            FAST National University (FAST-NUCES)
            <br />
            Peshawar Campus · 2023–Present
          </p>

          <div className="mt-3 flex flex-col gap-2">
            {PROFILE.education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded border border-[#2E2E36] bg-[#141417] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#F2EFE9]">{edu.degree}</span>
                  <span className="font-mono text-[11px] text-[#D6C4A1]">{edu.duration}</span>
                </div>
                <p className="mt-0.5 text-xs text-[#ACA9A2]">{edu.institution}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right 8 columns: Bio + Interactive Technical Interests */}
        <div className="flex flex-col gap-6 lg:col-span-8">
          <p className="text-[17px] leading-[28px] text-[#F2EFE9]">
            {PROFILE.aboutParagraphs[0]} {PROFILE.aboutParagraphs[1]}
          </p>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {TECHNICAL_INTERESTS.map((interest, idx) => {
              const Icon = DOMAIN_ICONS[interest.id];
              const isSelected = activeInterestId === interest.id;
              const count = projects.filter((p) => p.interests.includes(interest.id)).length;
              const isLastOdd = idx === TECHNICAL_INTERESTS.length - 1 && TECHNICAL_INTERESTS.length % 2 === 1;
              return (
                <button
                  key={interest.id}
                  type="button"
                  onClick={() =>
                    setActiveInterestId((prev) => (prev === interest.id ? null : interest.id))
                  }
                  aria-pressed={isSelected}
                  className={`flex items-center justify-between gap-3 rounded border p-4 text-left transition-colors duration-150 ${
                    isLastOdd ? 'sm:col-span-2' : ''
                  } ${
                    isSelected
                      ? 'border-[#D6C4A1] bg-[#202026]'
                      : 'border-[#2E2E36] bg-[#18181C] hover:border-[#D6C4A1]/70'
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon
                      className="h-5 w-5 shrink-0 text-[#D6C4A1]"
                      aria-hidden="true"
                    />
                    <span className="truncate text-[16px] font-medium text-[#F2EFE9]">
                      {interest.title}
                    </span>
                  </div>
                  <span className="shrink-0 rounded-sm border border-[#2E2E36] bg-[#141417] px-2 py-0.5 font-mono text-[11px] text-[#D6C4A1]">
                    {count} {count === 1 ? 'project' : 'projects'}
                  </span>
                </button>
              );
            })}
          </div>

          {activeInterest && (
            <div className="rounded-md border border-[#2E2E36] bg-[#141417] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2E2E36] pb-3">
                <div>
                  <span className="font-mono text-xs text-[#D6C4A1]">{activeInterest.code}</span>
                  <h3 className="font-headline text-lg font-semibold text-[#F2EFE9]">
                    {activeInterest.title}
                  </h3>
                </div>
                <span className="font-mono text-xs text-[#ACA9A2]">
                  {activeInterest.technologies.join(' · ')}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#ACA9A2]">
                {activeInterest.description}
              </p>
              <div
                className={`mt-4 grid grid-cols-1 gap-2 ${
                  matchingProjects.length > 1 ? 'sm:grid-cols-2' : ''
                }`}
              >
                {matchingProjects.map((project) => (
                  <button
                    key={project.id}
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="flex items-center justify-between gap-2 rounded border border-[#2E2E36] bg-[#18181C] px-3.5 py-2.5 text-left text-xs font-medium text-[#F2EFE9] transition-colors hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
                  >
                    <span className="truncate">{project.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
