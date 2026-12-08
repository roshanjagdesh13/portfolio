import { FolderGit2, Lock, Orbit, Sparkles, Terminal } from 'lucide-react';

const RESEARCH_ITEMS = [
  {
    icon: Terminal,
    color: '#67DF70',
    title: 'Independent Software Development',
    description:
      'Designing and shipping full-stack web services, Flutter mobile kits, Java desktop architectures, and relational database schemas from scratch.',
  },
  {
    icon: FolderGit2,
    color: '#7BD0FF',
    title: 'Academic & Personal Projects',
    description:
      'Applying software engineering principles, data structures, and system design across FAST-NUCES coursework and open-source repositories.',
  },
  {
    icon: Sparkles,
    color: '#CEBDFF',
    title: 'AI/ML Experimentation',
    description:
      'Training and evaluating classification and anomaly-detection models on financial transaction data and Cherenkov telescope datasets.',
  },
  {
    icon: Orbit,
    color: '#7BD0FF',
    title: 'Satellite Anomaly Detection Research',
    description:
      'Exploring machine learning approaches for identifying telemetry anomalies and operational faults in orbital and space systems.',
  },
  {
    icon: Lock,
    color: '#67DF70',
    title: 'Cybersecurity & Fraud Detection Engineering',
    description:
      'Building defensive backend security, real-time banking fraud detection architectures, Argon2id/JWT authentication, and tamper-evident audit logging.',
  },
];

export function ResearchSection() {
  return (
    <section id="research" className="border-b border-[#3E4A3C] py-12 md:py-20">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="flex flex-col gap-2 lg:col-span-4">
          <span className="font-mono text-xs font-medium text-[#CEBDFF]">
            ~/experience-and-research
          </span>
          <h2 className="font-headline text-[28px] font-semibold leading-[34px] text-[#DDE5D8] md:text-[36px] md:leading-[44px]">
            Experience &amp; Research Interests
          </h2>
          <p className="text-[15px] leading-[24px] text-[#BDCAB8]">
            Hands-on engineering built through independent development, academic coursework, and exploratory research.
          </p>
        </div>

        <div className="flex flex-col gap-4 lg:col-span-8">
          {RESEARCH_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="flex items-start gap-4 rounded-md border border-[#3E4A3C] bg-[#1B2119] p-6"
              >
                <Icon className="mt-0.5 h-6 w-6 shrink-0" style={{ color: item.color }} aria-hidden="true" />
                <div className="flex flex-col gap-1">
                  <h3 className="text-[18px] font-semibold text-[#DDE5D8]">{item.title}</h3>
                  <p className="text-[15px] leading-[24px] text-[#BDCAB8]">{item.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
