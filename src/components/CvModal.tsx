import { useEffect } from 'react';
import { Download, ExternalLink, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#09090B]/80 p-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex w-full max-w-md flex-col gap-4 rounded-lg border border-[#2E2E36] bg-[#18181C] p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="font-mono text-xs font-medium text-[#D6C4A1]">
              ~/cv/Roshan_Jagdesh_CV.pdf
            </span>
            <h3 id="cv-modal-title" className="font-headline text-[20px] font-semibold text-[#F2EFE9]">
              Curriculum Vitae
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close CV dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded bg-[#202026] text-[#F2EFE9] transition-colors hover:text-[#D6C4A1]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <p className="text-[15px] leading-[24px] text-[#ACA9A2]">
          Download my official PDF resume or open it directly in a new browser tab. You can also view my experience on LinkedIn.
        </p>

        <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[#2E2E36] pt-4">
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded border border-[#2E2E36] bg-[#202026] px-3.5 py-2 text-xs font-medium text-[#F2EFE9] transition-colors hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.cvPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded border border-[#2E2E36] bg-[#202026] px-3.5 py-2 text-xs font-medium text-[#F2EFE9] transition-colors hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>Open PDF</span>
          </a>
          <a
            href={PROFILE.cvPath}
            download="Roshan_Jagdesh_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded bg-[#D6C4A1] px-4 py-2 text-xs font-medium text-[#12100C] transition-colors hover:bg-[#E5D6B8]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Download CV</span>
          </a>
        </div>
      </div>
    </div>
  );
}
