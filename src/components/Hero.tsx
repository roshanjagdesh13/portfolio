import { useState } from 'react';
import { Code2, Download, Mail, User } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface HeroProps {
  onOpenCv: () => void;
}

export function Hero({ onOpenCv }: HeroProps) {
  const [termTab, setTermTab] = useState<'profile' | 'focus'>('profile');

  return (
    <section
      aria-label="Introduction"
      className="border-b border-[#2E2E36] py-12 md:py-20"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Column: Identity & Primary Actions */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          <div className="flex flex-wrap items-center gap-4">
            <img
              src={PROFILE.photoPath}
              alt="Portrait of Roshan Jagdesh"
              className="h-16 w-16 rounded-md border border-[#2E2E36] object-cover object-[50%_20%] md:h-20 md:w-20"
            />
            <div className="flex flex-col gap-1">
              <span
                role="status"
                className="inline-flex w-fit items-center gap-2 rounded-full border border-[#D6C4A1]/40 bg-[#202026] px-3 py-1 font-mono text-xs font-medium text-[#D6C4A1]"
              >
                <span className="h-2 w-2 rounded-full bg-[#D6C4A1]" aria-hidden="true" />
                <span>Open to Internships &amp; Collaborations</span>
              </span>
              <p className="font-mono text-xs text-[#ACA9A2]">
                BSCS (2023–Present) · FAST-NUCES Peshawar · Pakistan
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <h1 className="font-headline text-[32px] font-bold leading-[40px] tracking-[-0.5px] text-[#F2EFE9] md:text-[52px] md:leading-[60px] md:tracking-[-1px]">
              Hello, World! I&apos;m {PROFILE.name}.
            </h1>
            <p className="font-headline text-[20px] font-semibold leading-[28px] text-[#D6C4A1]">
              Building software, exploring intelligence, and engineering ideas into reality.
            </p>
            <p className="max-w-prose text-[17px] leading-[28px] text-[#ACA9A2]">
              Computer Science Student, Software Developer, and AI/ML Enthusiast focused on backend systems, applied machine learning, and security-first engineering.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenCv}
              className="inline-flex items-center justify-center gap-2 rounded bg-[#D6C4A1] px-5 py-2.5 text-sm font-medium text-[#12100C] transition-colors duration-150 hover:bg-[#E5D6B8] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6C4A1]"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </button>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded border border-[#2E2E36] bg-[#202026] px-5 py-2.5 text-sm font-medium text-[#F2EFE9] transition-colors duration-150 hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
            >
              <Mail className="h-4 w-4" />
              <span>Contact Me</span>
            </a>

            <div className="flex items-center gap-2">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Roshan Jagdesh on GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#2E2E36] bg-[#18181C] text-[#F2EFE9] transition-colors duration-150 hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
              >
                <Code2 className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Roshan Jagdesh on LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded border border-[#2E2E36] bg-[#18181C] text-[#F2EFE9] transition-colors duration-150 hover:border-[#D6C4A1] hover:text-[#D6C4A1]"
              >
                <User className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Terminal-Style Introduction Panel */}
        <div className="lg:col-span-5">
          <div className="overflow-hidden rounded-md border border-[#2E2E36] bg-[#141417]">
            <div className="flex items-center justify-between gap-2 border-b border-[#2E2E36] bg-[#18181C] px-4 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#7A7770]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#ACA9A2]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#D6C4A1]" />
              </div>
              <span className="font-mono text-xs text-[#ACA9A2]">zsh — ~/portfolio</span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setTermTab('profile')}
                  className={`rounded-sm px-2 py-0.5 font-mono text-xs transition-colors ${
                    termTab === 'profile'
                      ? 'bg-[#2A2A32] text-[#D6C4A1]'
                      : 'text-[#ACA9A2] hover:text-[#F2EFE9]'
                  }`}
                >
                  profile
                </button>
                <button
                  type="button"
                  onClick={() => setTermTab('focus')}
                  className={`rounded-sm px-2 py-0.5 font-mono text-xs transition-colors ${
                    termTab === 'focus'
                      ? 'bg-[#2A2A32] text-[#D6C4A1]'
                      : 'text-[#ACA9A2] hover:text-[#F2EFE9]'
                  }`}
                >
                  focus
                </button>
              </div>
            </div>

            {termTab === 'profile' ? (
              <div className="flex flex-col gap-2 p-6 font-mono text-sm">
                <p className="text-[#ACA9A2]">
                  <span className="text-[#D6C4A1]">$</span> whoami
                </p>
                <p className="pl-4 text-[#F2EFE9]">
                  Roshan Jagdesh — BSCS @ FAST-NUCES Peshawar
                </p>
                <p className="mt-1 text-[#ACA9A2]">
                  <span className="text-[#D6C4A1]">$</span> cat ~/workspace/status.json
                </p>
                <pre className="overflow-x-auto rounded border border-[#2E2E36] bg-[#09090B] p-4 font-mono text-xs leading-[18px] text-[#F2EFE9]">{`{
  "degree": "BS Computer Science (2023–Present)",
  "campus": "FAST-NUCES, Peshawar",
  "os": "Ubuntu Linux / Windows",
  "editor": "VS Code",
  "tracks": ["Software Eng", "AI/ML", "Security"]
}`}</pre>
              </div>
            ) : (
              <div className="flex flex-col gap-2 p-6 font-mono text-sm">
                <p className="text-[#ACA9A2]">
                  <span className="text-[#D6C4A1]">$</span> ls ~/research-interests/
                </p>
                <ul className="flex flex-col gap-1 pl-4 text-xs leading-[20px] text-[#F2EFE9]">
                  <li>
                    <span className="text-[#D6C4A1]">dir</span> satellite-anomaly-detection/
                  </li>
                  <li>
                    <span className="text-[#D6C4A1]">dir</span> banking-fraud-security/
                  </li>
                  <li>
                    <span className="text-[#D6C4A1]">dir</span> backend-systems-fastapi/
                  </li>
                  <li>
                    <span className="text-[#D6C4A1]">dir</span> applied-ml-classification/
                  </li>
                </ul>
                <p className="mt-1 text-[#ACA9A2]">
                  <span className="text-[#D6C4A1]">$</span> echo $LOCATION
                </p>
                <p className="pl-4 text-[#F2EFE9]">Peshawar, Pakistan (UTC+5)</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
