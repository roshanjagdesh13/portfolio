import { useEffect } from 'react';
import { CheckCircle2, Code2, ExternalLink, Lock, X } from 'lucide-react';
import type { ProjectItem } from '../data/projects';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#091009]/80 p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-xl flex-col gap-4 overflow-y-auto rounded-lg border border-[#3E4A3C] bg-[#1B2119] p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium text-[#67DF70]">
              {project.repoFullName ? `~/projects/${project.repoFullName.split('/')[1]}` : `~/projects/${project.id}`}
            </span>
            <h3 id="modal-title" className="font-headline text-[24px] font-semibold leading-[32px] text-[#DDE5D8]">
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded bg-[#252C24] text-[#DDE5D8] transition-colors hover:text-[#67DF70]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[15px] leading-[24px] text-[#BDCAB8]">{project.description}</p>

        <ul className="space-y-2">
          {project.highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-[#DDE5D8]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#67DF70]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((item) => (
            <span
              key={item}
              className="rounded-sm bg-[#252C24] px-2.5 py-0.5 font-mono text-xs font-medium text-[#DDE5D8]"
            >
              {item}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#3E4A3C] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="rounded border border-[#3E4A3C] bg-[#252C24] px-4 py-2 text-xs font-medium text-[#DDE5D8] transition-colors hover:border-[#67DF70]"
          >
            Close
          </button>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded border border-[#3E4A3C] bg-[#171D16] px-4 py-2 text-xs font-medium text-[#7BD0FF] transition-colors hover:border-[#7BD0FF]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              <span>Live Demo</span>
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded bg-[#67DF70] px-4 py-2 text-xs font-medium text-[#00390D] transition-opacity hover:opacity-90"
          >
            {project.visibility === 'Private' ? (
              <Lock className="h-3.5 w-3.5" />
            ) : (
              <Code2 className="h-3.5 w-3.5" />
            )}
            <span>{project.visibility === 'Private' ? 'View Private Repo' : 'Open on GitHub'}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
