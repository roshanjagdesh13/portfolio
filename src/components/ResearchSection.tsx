import { FolderGit2, Lock, Orbit, Sparkles, Terminal } from 'lucide-react';

const RESEARCH_ITEMS = [
  {
    icon: Terminal,
    title: 'Independent Software Development',
    description:
      'Designing and shipping full-stack web services, Flutter mobile kits, Java desktop architectures, and relational database schemas from scratch.',
  },
  {
    icon: FolderGit2,
    title: 'Academic & Personal Projects',
    description:
      'Applying software engineering principles, data structures, and system design across FAST-NUCES coursework and open-source repositories.',
  },
  {
    icon: Sparkles,
    title: 'AI/ML Experimentation',
    description:
      'Training and evaluating classification and anomaly-detection models on financial transaction data and Cherenkov telescope datasets.',
  },
  {
    icon: Orbit,
    title: 'Satellite Anomaly Detection Research',
    description:
      'Exploring machine learning approaches for identifying telemetry anomalies and operational faults in orbital and space systems.',
  },
  {
    icon: Lock,
    title: 'Cybersecurity & Fraud Detection Engineering',
    description:
      'Building defensive backend security, real-time banking fraud detection architectures, Argon2id/JWT authentication, and tamper-evident audit logging.',
  },
];

export function ResearchSection() {
  return (
    <section id="research" className="border-b border-[#2E2E36] py-12 md:py-20">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-2 lg:col-span-4">
          <span className="font-mono text-xs font-medium text-[#D6C4A1]">
            ~/experience-and-research
          </span>
          <h2 className="font-headline text-[28px] font-semibold leading-[34px] text-[#F2EFE9] md:text-[36px] md:leading-[44px]">
            Experience &amp; Research Interests
          </h2>
          <p className="text-[15px] leading-[24px] text-[#ACA9A2]">
            Hands-on engineering built through independent development, academic coursework, and exploratory research.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-8">
          {RESEARCH_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex items-start gap-4 rounded-md border border-[#2E2E36] bg-[#18181C] p-6 transition-colors duration-150 hover:border-[#D6C4A1]/60"
              >
                <Icon className="mt-0.5 h-6 w-6 shrink-0 text-[#D6C4A1]" aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-[18px] font-semibold text-[#F2EFE9]">{item.title}</h3>
                  <p className="text-[15px] leading-[24px] text-[#ACA9A2]">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
