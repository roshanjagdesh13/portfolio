import { Code2, Cpu, Database, Globe, Smartphone, Terminal } from 'lucide-react';

export const SKILL_CARDS = [
  {
    title: 'Programming',
    icon: Code2,
    items: ['C', 'C++', 'Python', 'Java', 'C#'],
  },
  {
    title: 'Web Development',
    icon: Globe,
    items: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React', 'Vite', 'Tailwind CSS', 'PHP'],
  },
  {
    title: 'Mobile & 3D',
    icon: Smartphone,
    items: ['Flutter', 'Dart', 'Three.js', 'WebXR', 'Unity'],
  },
  {
    title: 'AI / ML & Data',
    icon: Cpu,
    items: ['scikit-learn', 'TensorFlow / Keras', 'Streamlit', 'Plotly', 'Chart.js'],
  },
  {
    title: 'Databases & Backend',
    icon: Database,
    items: ['SQL', 'MySQL', 'PostgreSQL', 'Redis', 'FastAPI', 'REST APIs', 'Firebase'],
  },
  {
    title: 'Tools & Environment',
    icon: Terminal,
    items: ['Git', 'GitHub', 'Ubuntu Linux', 'Docker', 'VS Code', 'Android Studio'],
  },
];
