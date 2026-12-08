import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="mt-8 border-t border-[#3E4A3C] bg-[#171D16]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-6 sm:flex-row">
        <p className="font-mono text-xs text-[#BDCAB8]">
          {PROFILE.name} · FAST-NUCES Peshawar · Pakistan
        </p>
        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded border border-[#3E4A3C] bg-[#1B2119] px-3 py-1.5 font-mono text-xs text-[#DDE5D8] transition-colors duration-150 hover:border-[#67DF70]"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to Top</span>
        </a>
      </div>
    </footer>
  );
}
