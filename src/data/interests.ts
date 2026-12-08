export type InterestId =
  | 'software-engineering'
  | 'ai-ml'
  | 'cybersecurity'
  | 'backend'
  | 'space-tech';

export interface TechnicalInterest {
  id: InterestId;
  code: string;
  title: string;
  shortLabel: string;
  accent: string;
  tagline: string;
  description: string;
  focusAreas: string[];
  technologies: string[];
  statusNote: string;
}

export const TECHNICAL_INTERESTS: TechnicalInterest[] = [
  {
    id: 'software-engineering',
    code: 'SYS-01',
    title: 'Software Engineering',
    shortLabel: 'Software Eng.',
    accent: '#67DF70',
    tagline: 'Modular architecture, OOP design, validation, and testable systems.',
    description:
      'Applying software design patterns, clean state management, and structured testing across desktop Java systems, cross-platform mobile kits, and interactive TypeScript applications.',
    focusAreas: [
      'Object-Oriented Design & Repository Pattern',
      'Role-Based Access & Input Validation',
      'Modular Frontend & Mobile Architecture',
      'Full-Stack & 3D Web Engineering',
    ],
    technologies: ['Java', 'TypeScript', 'C++', 'Dart / Flutter', 'React', 'Git & GitHub'],
    statusNote: 'Core foundation across FAST-NUCES coursework and multi-language repositories.',
  },
  {
    id: 'ai-ml',
    code: 'NEURAL-02',
    title: 'Artificial Intelligence & Machine Learning',
    shortLabel: 'AI / ML',
    accent: '#CEBDFF',
    tagline: 'Anomaly detection, classification pipelines, and explainable risk models.',
    description:
      'Building supervised and unsupervised ML pipelines using scikit-learn and TensorFlow/Keras—from financial transaction anomaly scoring to high-energy cosmic-ray event classification.',
    focusAreas: [
      'Isolation Forest & Random Forest Classification',
      'GridSearchCV Tuning & Stratified Evaluation',
      'Feature Engineering & Imbalanced Oversampling',
      'Interactive Model Inference Apps (FastAPI / Streamlit)',
    ],
    technologies: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'Streamlit', 'Plotly', 'FastAPI'],
    statusNote: 'Applied in Finomaly Banking Security and MAGIC Gamma Telescope Classification.',
  },
  {
    id: 'backend',
    code: 'CORE-03',
    title: 'Backend Development',
    shortLabel: 'Backend',
    accent: '#7BD0FF',
    tagline: 'REST APIs, relational data modeling, caching, and Linux environments.',
    description:
      'Designing structured relational schemas, RESTful APIs, authentication layers, and real-time event pipelines backed by PostgreSQL, MySQL, Redis, and Ubuntu Linux.',
    focusAreas: [
      'Relational Schema Design (MySQL / PostgreSQL)',
      'FastAPI & Express.js Service Endpoints',
      'Redis Caching & WebSocket Notifications',
      'Ubuntu Linux & Docker Containerization',
    ],
    technologies: ['FastAPI', 'PostgreSQL', 'MySQL', 'Redis', 'PHP', 'Docker', 'Ubuntu Linux'],
    statusNote: 'Powers Finomaly, FeedbackHub SQL database, and Ttech / PakTransparent service layers.',
  },
  {
    id: 'cybersecurity',
    code: 'SEC-04',
    title: 'Cybersecurity',
    shortLabel: 'Cybersecurity',
    accent: '#67DF70',
    tagline: 'Defensive engineering, fraud telemetry, auth hardening, and audit integrity.',
    description:
      'Focusing on real-time banking fraud detection, Argon2id password hashing, JWT session protection, rate limiting, and tamper-evident audit logging.',
    focusAreas: [
      'Real-Time Fraud & Behavioral Anomaly Detection',
      'Argon2id Hashing & JWT Session Management',
      'Rate Limiting & Account Lockout Protection',
      'Tamper-Resistant Audit Trails & RBAC',
    ],
    technologies: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Pydantic', 'JWT', 'RBAC'],
    statusNote: 'Implemented in Finomaly — AI Banking Fraud Detection.',
  },
  {
    id: 'space-tech',
    code: 'ORBIT-05',
    title: 'Space Technology',
    shortLabel: 'Space Tech',
    accent: '#7BD0FF',
    tagline: 'Astrophysics signal classification and orbital telemetry exploration.',
    description:
      'Combining machine learning and astrophysics data pipelines—demonstrated by classifying ground-based Cherenkov gamma-ray telescope showers in MAGIC Gamma Telescope Classification.',
    focusAreas: [
      'Cherenkov Gamma-Ray vs. Hadron Classification (MAGIC)',
      'High-Dimensional Hillas Shower Feature Analysis',
      'ROC-AUC Model Benchmarking & Evaluation',
      'Containerized ML Pipeline Deployment',
    ],
    technologies: ['Python', 'scikit-learn', 'TensorFlow / Keras', 'Streamlit', 'Plotly', 'Docker'],
    statusNote: 'Grounded in MAGIC Gamma Telescope Classification (AI_LAB_Project).',
  },
];
