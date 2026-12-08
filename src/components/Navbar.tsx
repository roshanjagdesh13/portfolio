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
    <header className="sticky top-0 z-40 border-b border-[#3E4A3C] bg-[#0F150E]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-6">
        <a
          href="#top"
          className="group flex items-center gap-2 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67DF70]"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-[#3E4A3C] bg-[#252C24] font-mono text-xs font-medium text-[#67DF70]">
            &gt;_
          </span>
          <span className="font-mono text-sm text-[#DDE5D8]">roshan@workspace</span>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#BDCAB8] transition-colors duration-150 hover:text-[#67DF70]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCv}
            className="hidden items-center justify-center gap-2 rounded bg-[#67DF70] px-5 py-2.5 text-sm font-medium text-[#00390D] transition-opacity duration-150 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#67DF70] sm:inline-flex"
          >
            <Download className="h-4 w-4" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#3E4A3C] bg-[#1B2119] text-[#DDE5D8] transition-colors duration-150 hover:border-[#67DF70] md:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[#3E4A3C] bg-[#171D16] px-6 py-4 md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2 text-sm font-medium text-[#DDE5D8] hover:text-[#67DF70]"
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
              className="mt-2 inline-flex items-center justify-center gap-2 rounded bg-[#67DF70] px-4 py-2.5 text-sm font-medium text-[#00390D]"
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
