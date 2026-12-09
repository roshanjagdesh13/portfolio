import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="mt-8 border-t border-[#2E2E36] bg-[#141417]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <p className="font-mono text-xs text-[#ACA9A2]">
          {PROFILE.name} · FAST-NUCES Peshawar · Pakistan
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded border border-[#2E2E36] bg-[#18181C] px-3 py-1.5 font-mono text-xs text-[#F2EFE9] transition-colors duration-150 hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to Top</span>
        </a>
      </div>
    </footer>
  );
}
