export type CharacterId =
  | 'cybersecurity'
  | 'ai-ml'
  | 'software-engineering'
  | 'backend'
  | 'space-tech'
  | 'quantum-computing';

export interface UniverseCharacter {
  id: CharacterId;
  code: string;
  name: string;
  roleTitle: string;
  environmentName: string;
  tagline: string;
  description: string;
  experienceSummary: string;
  skills: string[];
  interactiveLabel: string;
  projectIds: string[];
}

export const UNIVERSE_CHARACTERS: UniverseCharacter[] = [
  {
    id: 'cybersecurity',
    code: 'UNIT-01 // SEC',
    name: 'Cyber Sentinel',
    roleTitle: 'Cybersecurity',
    environmentName: 'Encrypted Defense & Risk Lab',
    tagline: 'Encrypted files, digital locks, RBAC shields & real-time fraud defense.',
    description:
      'Focused on defensive engineering, Argon2id/bcrypt credential hardening, JWT session security, rate limiting, and real-time banking transaction risk scoring.',
    experienceSummary:
      'Engineered Finomaly Banking Security with Isolation Forest + Random Forest anomaly detection, Argon2id hashing, account lockout, and tamper-resistant audit logs.',
    skills: ['Argon2id & JWT', 'RBAC', 'Rate Limiting', 'Audit Logging', 'Anomaly Detection', 'Pydantic Validation'],
    interactiveLabel: 'Cipher & Shield Monitor',
    projectIds: ['finomaly'],
  },
  {
    id: 'ai-ml',
    code: 'UNIT-02 // NEURAL',
    name: 'Neural AI Unit',
    roleTitle: 'AI & Machine Learning',
    environmentName: 'Neural Network & Classification Bay',
    tagline: 'Neural networks, feature engineering & predictive model evaluation.',
    description:
      'Building supervised and unsupervised machine-learning pipelines with scikit-learn and TensorFlow/Keras, from fraud risk scoring to cosmic-ray shower classification.',
    experienceSummary:
      'Trained Random Forest (0.9327 ROC-AUC), Keras MLP, RBF SVM, and Isolation Forest models with GridSearchCV, stratified splits, and interactive Streamlit/FastAPI inference.',
    skills: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'Isolation Forest', 'Random Forest', 'Streamlit & Plotly'],
    interactiveLabel: 'Neural Activation Simulator',
    projectIds: ['finomaly', 'ai-lab-magic'],
  },
  {
    id: 'software-engineering',
    code: 'UNIT-03 // ARCH',
    name: 'Systems Architect',
    roleTitle: 'Software Engineering',
    environmentName: 'Holographic Code & Architecture Studio',
    tagline: 'Floating code, modular OOP architecture, TypeScript & cross-platform apps.',
    description:
      'Applying clean architecture, OOP design patterns, state management, and automated smoke testing across Java desktop systems, Flutter mobile kits, WebXR 3D apps, and React platforms.',
    experienceSummary:
      'Built layered Java Swing architectures (FYP Management System), Zustand-powered civic web apps, Three.js WebXR puzzles, and collaborative React 19 + TypeScript platforms.',
    skills: ['C / C++', 'Java', 'TypeScript', 'React', 'Dart / Flutter', 'Three.js / WebXR', 'Git & GitHub'],
    interactiveLabel: 'Architecture Layer Inspector',
    projectIds: [
      'finomaly',
      'ai-lab-magic',
      'pakistan-transparent-web',
      '3d-cube-puzzle-webxr',
      'paktransparent-app',
      'feedbackhub',
      'fyp-management-system',
      'ttech-collab',
      'ttechsolutionz-website',
      'solve-it',
    ],
  },
  {
    id: 'backend',
    code: 'UNIT-04 // CORE',
    name: 'Core Operator',
    roleTitle: 'Backend Development',
    environmentName: 'Server, Database & API Control Grid',
    tagline: 'Servers, relational databases, REST APIs & connected network nodes.',
    description:
      'Designing structured SQL schemas, FastAPI/PHP/Express endpoints, Redis caching layers, and Linux-based service workflows.',
    experienceSummary:
      'Built PostgreSQL + Redis + FastAPI backends in Finomaly, MySQL relational schemas in FeedbackHub, Firebase/Express integrations in Ttech, and 8 service modules in PakTransparent.',
    skills: ['FastAPI', 'PostgreSQL', 'MySQL', 'Redis', 'PHP', 'REST APIs', 'Ubuntu Linux', 'Docker'],
    interactiveLabel: 'API & Database Node Router',
    projectIds: ['finomaly', 'paktransparent-app', 'feedbackhub', 'ttech-collab'],
  },
  {
    id: 'space-tech',
    code: 'UNIT-05 // ORBIT',
    name: 'Orbital Explorer',
    roleTitle: 'Space Technology',
    environmentName: 'Spacecraft & Telemetry Command Deck',
    tagline: 'Spacecraft telemetry, Cherenkov gamma-ray classification & orbital systems.',
    description:
      'Applying machine learning to astrophysics and space-inspired telemetry—classifying Cherenkov gamma-ray telescope showers and prototyping satellite anomaly detection concepts.',
    experienceSummary:
      'Built the MAGIC Gamma Telescope Classifier on 19,020 Monte Carlo Cherenkov shower events and exploring AI-assisted satellite telemetry anomaly detection.',
    skills: ['Python', 'scikit-learn', 'Hillas Feature Analysis', 'ROC-AUC Evaluation', 'Docker', 'Telemetry Analysis'],
    interactiveLabel: 'Orbital Telemetry Console',
    projectIds: ['ai-lab-magic'],
  },
  {
    id: 'quantum-computing',
    code: 'UNIT-06 // QUBIT',
    name: 'Quantum Researcher',
    roleTitle: 'Quantum Computing',
    environmentName: 'Quantum Particle & Circuit Chamber',
    tagline: 'Quantum superposition circuits, entanglement & computational physics.',
    description:
      'Exploratory research interest in quantum gates, superposition, entanglement, and how quantum algorithms intersect with classical computer science and cryptography.',
    experienceSummary:
      'Exploratory study area alongside BS Computer Science coursework at FAST-NUCES Peshawar (no fabricated quantum repositories claimed).',
    skills: ['Linear Algebra', 'Probability Theory', 'Quantum Gates (H, CNOT)', 'Python', 'Algorithmic Complexity'],
    interactiveLabel: 'Interactive Qubit Circuit Lab',
    projectIds: [],
  },
];
