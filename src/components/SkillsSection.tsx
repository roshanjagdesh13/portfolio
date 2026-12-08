import { Code2, Cpu, Database, Globe, Smartphone, Terminal } from 'lucide-react';

const SKILL_CARDS = [
  {
    title: 'Programming',
    icon: Code2,
    iconColor: '#67DF70',
    items: ['C', 'C++', 'Python', 'Java', 'C#'],
  },
  {
    title: 'Web Development',
    icon: Globe,
    iconColor: '#7BD0FF',
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'PHP'],
  },
  {
    title: 'Mobile & 3D',
    icon: Smartphone,
    iconColor: '#CEBDFF',
    items: ['Flutter', 'Dart', 'Three.js', 'WebXR', 'Unity'],
  },
  {
    title: 'AI / ML & Data',
    icon: Cpu,
    iconColor: '#67DF70',
    items: ['scikit-learn', 'TensorFlow / Keras', 'Streamlit', 'Plotly', 'Chart.js'],
  },
  {
    title: 'Databases & Backend',
    icon: Database,
    iconColor: '#7BD0FF',
    items: ['SQL', 'MySQL', 'PostgreSQL', 'Redis', 'FastAPI', 'REST APIs', 'Firebase'],
  },
  {
    title: 'Tools & Environment',
    icon: Terminal,
    iconColor: '#CEBDFF',
    items: ['Git', 'GitHub', 'Ubuntu Linux', 'Docker', 'VS Code', 'Android Studio'],
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-[#3E4A3C] py-12 md:py-20">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-xs font-medium text-[#67DF70]">~/tech-stack</span>
          <h2 className="font-headline text-[28px] font-semibold leading-[34px] text-[#DDE5D8] md:text-[36px] md:leading-[44px]">
            Technical Skills
          </h2>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <article
                key={card.title}
                className="flex h-full flex-col gap-4 rounded-md border border-[#3E4A3C] bg-[#1B2119] p-6"
              >
                <header className="flex items-center justify-between gap-2">
                  <h3 className="text-[18px] font-semibold text-[#DDE5D8]">{card.title}</h3>
                  <Icon className="h-5 w-5" style={{ color: card.iconColor }} aria-hidden="true" />
                </header>
                <div className="flex flex-wrap gap-2">
                  {card.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center rounded-sm border border-[#3E4A3C] bg-[#252C24] px-3 py-1 font-mono text-xs font-medium text-[#DDE5D8]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
