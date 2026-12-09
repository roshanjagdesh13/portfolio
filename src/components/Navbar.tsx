import { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenCv: () => void;
}

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#research', label: 'Research' },
  { href: '#contact', label: 'Contact' },
];

export function Navbar({ onOpenCv }: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#2E2E36] bg-[#0E0E10]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <a
          href="#top"
          className="group flex items-center gap-2 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6C4A1]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#2E2E36] bg-[#202026] font-mono text-xs font-medium text-[#D6C4A1] transition-colors group-hover:border-[#D6C4A1]">
            &gt;_
          </span>
          <span className="font-mono text-sm text-[#F2EFE9]">roshan@workspace</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#ACA9A2] transition-colors duration-150 hover:text-[#D6C4A1]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden items-center justify-center gap-2 rounded bg-[#D6C4A1] px-5 py-2.5 text-sm font-medium text-[#12100C] transition-colors duration-150 hover:bg-[#E5D6B8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6C4A1] sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#2E2E36] bg-[#18181C] text-[#F2EFE9] transition-colors duration-150 hover:border-[#D6C4A1] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#2E2E36] bg-[#141417] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-[#F2EFE9] transition-colors hover:text-[#D6C4A1]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenCv();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-[#D6C4A1] px-4 py-2.5 text-sm font-medium text-[#12100C] transition-colors hover:bg-[#E5D6B8]"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
