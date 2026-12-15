import type { InterestId } from "./interests";

export type ProjectCategory =
  | "AI & Machine Learning"
  | "Software Engineering"
  | "Web & Mobile Development"
  | "Cybersecurity"
  | "Database Systems"
  | "3D / WebXR"
  | "Competitive Programming";

export const PROJECT_CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "AI & Machine Learning",
  "Software Engineering",
  "Web & Mobile Development",
  "Cybersecurity",
  "Database Systems",
  "3D / WebXR",
  "Competitive Programming",
];

export type ProjectVisualType =
  | "svg-file"
  | "magic-gamma"
  | "webxr-cube"
  | "flutter-kit"
  | "java-fyp"
  | "ttech-web"
  | "codeforces"
  | "leetcode"
  | "solve-it"
  | "ttech-private"
  | "github-auto";

export type ProjectEnvironmentType =
  | "finomaly-cyber"
  | "gamma-particle"
  | "civic-governance"
  | "webxr-spatial"
  | "sql-analytics"
  | "system-architecture"
  | "web-platform"
  | "code-archive";

export interface ProjectItem {
  id: string;
  repoFullName?: string;
  title: string;
  subtitle: string;
  tier: "flagship" | "engineering" | "algorithms";
  environmentType?: ProjectEnvironmentType;
  visibility: "Public" | "Private" | "Collaboration";
  license?: string;
  description: string;
  highlights: string[];
  technologies: string[];
  categories: ProjectCategory[];
  interests: InterestId[];
  githubUrl: string;
  liveUrl?: string;
  visualType: ProjectVisualType;
  visualAsset?: string;
  metricsBadge?: string;
  isAutoSynced?: boolean;
  updatedAt?: string;
}

export const CURATED_PROJECTS: ProjectItem[] = [
  {
    id: "finomaly",
    repoFullName: "roshanjagdesh13/finomaly-banking-security",
    title: "Finomaly — AI Banking Fraud Detection",
    subtitle:
      "Real-time transaction risk scoring, anomaly detection & security telemetry",
    tier: "flagship",
    visibility: "Public",
    license: "MIT",
    description:
      "Production-grade banking fraud detection platform combining machine learning, rule-based detection, and behavioral analytics to score suspicious transactions in real time with full analyst investigation workflows.",
    highlights: [
      "Trained Isolation Forest (anomaly detection) and Random Forest (fraud classification) models with engineered transaction features.",
      "Implemented Argon2id password hashing, JWT authentication, rate limiting, account lockout, and parameterized ORM queries.",
      "Built explainable alert reason codes, role-based access control (RBAC), WebSocket live feeds, and tamper-resistant audit logging.",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "scikit-learn",
      "React",
      "TypeScript",
      "PostgreSQL",
      "Redis",
    ],
    categories: [
      "AI & Machine Learning",
      "Cybersecurity",
      "Software Engineering",
      "Database Systems",
    ],
    interests: ["ai-ml", "cybersecurity", "backend", "software-engineering"],
    githubUrl: "https://github.com/roshanjagdesh13/finomaly-banking-security",
    visualType: "svg-file",
    visualAsset: "/assets/finomaly.svg",
    metricsBadge: "ML + Security Architecture",
  },
  {
    id: "ai-lab-magic",
    repoFullName: "roshanjagdesh13/ai_lab_project",
    title: "MAGIC Gamma Telescope Classifier",
    subtitle:
      "Astrophysics cosmic-ray event classification & interactive ML bench",
    tier: "flagship",
    visibility: "Public",
    description:
      "Machine-learning system classifying ground-based Cherenkov telescope shower images into gamma rays (signal) or cosmic-ray hadrons (background) across 19,020 UCI MAGIC events, deployed inside an interactive Streamlit application.",
    highlights: [
      "Evaluated 4 models across 10 Hillas shower parameters with stratified 60/20/20 splits and in-fold RandomOverSampler.",
      "Random Forest achieved 0.9327 ROC-AUC (90.49% F1) and Neural Network (Keras MLP) reached 0.9289 ROC-AUC on held-out test events.",
      "Built a 6-page Streamlit app (Home, live Train with background runs, Plotly Explorer, Model Comparison, Predict, Batch CSV) + Docker compose.",
    ],
    technologies: [
      "Python",
      "scikit-learn",
      "TensorFlow / Keras",
      "Streamlit",
      "Plotly",
      "Docker",
    ],
    categories: ["AI & Machine Learning", "Software Engineering"],
    interests: ["ai-ml", "space-tech", "software-engineering"],
    githubUrl: "https://github.com/roshanjagdesh13/AI_LAB_Project",
    visualType: "magic-gamma",
    metricsBadge: "0.9327 ROC-AUC · 19,020 Events",
  },
  {
    id: "pakistan-transparent-web",
    title: "Pakistan Transparent — Civic Budget Platform",
    subtitle:
      "Public infrastructure transparency, QR tracking & citizen reporting",
    tier: "flagship",
    visibility: "Public",
    description:
      "Civic-tech web platform designed to improve transparency and public accountability in government development projects with citizen monitoring, budget visibility, and QR-based project status access.",
    highlights: [
      "Citizen-facing views for project tracking, budget vs. expenditure visibility, complaint submission, and progress updates.",
      "QR-code lookup workflow enabling direct inspection of public project budgets and field status.",
      "Structured frontend architecture with reusable service modules and centralized Zustand state management.",
    ],
    technologies: ["TypeScript", "React", "Zustand", "Vite", "Tailwind CSS"],
    categories: ["Web & Mobile Development", "Software Engineering"],
    interests: ["software-engineering"],
    githubUrl: "https://github.com/roshanjagdesh13/paktransparent-app",
    visualType: "svg-file",
    visualAsset: "/assets/pakistan-transparent.svg",
    metricsBadge: "Civic-Tech Web Platform",
  },
  {
    id: "3d-cube-puzzle-webxr",
    repoFullName: "roshanjagdesh13/3d-cube-puzzle-webxr",
    title: "3D Color Cube Puzzle — WebXR Game",
    subtitle:
      "Interactive 5×5×5 spatial puzzle with WebXR VR/AR & procedural audio",
    tier: "flagship",
    visibility: "Public",
    license: "MIT",
    description:
      "Cross-platform 3D puzzle game built around an interactive 5×5×5 cube grid (150 interactive cells) with PBR lighting, real-time shadows, ray-casting interaction, procedural Web Audio synthesis, and WebXR VR/AR readiness.",
    highlights: [
      "Implemented ray-casting polygon intersection testing, Z-depth face sorting, 360° smooth orbit drag, and 0.5x–3x zoom.",
      "Built an 8-color palette with keyboard shortcuts (1–8), move counter, completion detection, and procedural Web Audio API sound.",
      "Packaged with a responsive glassmorphic HUD and PWA support across desktop, mobile, and VR headsets.",
    ],
    technologies: [
      "Three.js",
      "WebXR",
      "C# / Unity",
      "JavaScript",
      "Web Audio API",
      "PWA",
    ],
    categories: ["3D / WebXR", "Software Engineering"],
    interests: ["software-engineering"],
    githubUrl: "https://github.com/roshanjagdesh13/3d-cube-puzzle-webxr",
    visualType: "webxr-cube",
    metricsBadge: "5×5×5 Grid · 150 Interactive Cells",
  },
  {
    id: "paktransparent-app",
    repoFullName: "roshanjagdesh13/paktransparent-app",
    title: "PakTransparent — Flutter Mobile Dev Kit",
    subtitle:
      "8 backend services, 8 state stores & 23 citizen/government screen specs",
    tier: "engineering",
    visibility: "Public",
    description:
      "Complete Flutter mobile engineering kit and backend logic layer for Pakistan Transparent, bridging authentication, project reporting, file uploads, and Urdu/English citizen workflows.",
    highlights: [
      "Structured 8 service modules, 3 type definition layers, 6 security/validation utilities, and 8 state management stores.",
      "Covers 23 reference UI screens across Authentication (8), Citizen App (11), and Government Audit App (4).",
      "Includes SHA-256 salted password hashing, AES encryption helpers, CSRF protection, rate limiting, and lockout logic.",
    ],
    technologies: [
      "Dart",
      "Flutter",
      "TypeScript",
      "REST APIs",
      "AES / SHA-256",
    ],
    categories: ["Web & Mobile Development", "Software Engineering"],
    interests: ["software-engineering", "backend"],
    githubUrl: "https://github.com/roshanjagdesh13/paktransparent-app",
    visualType: "flutter-kit",
    metricsBadge: "23 Screens · 8 Services",
  },
  {
    id: "feedbackhub",
    repoFullName: "roshanjagdesh13/feedbackhub-sql-database-project",
    title: "FeedbackHub — SQL Feedback Management",
    subtitle: "Role-separated feedback portal & MySQL analytics dashboard",
    tier: "engineering",
    visibility: "Public",
    description:
      "Database-driven web application built with PHP and MySQL to collect, categorize, rate, and resolve user feedback across separate user and administrator portals.",
    highlights: [
      "Secure registration and login backed by bcrypt password hashing and PHP session management.",
      "User workflow for 1–5 star ratings, category tagging, status tracking, and viewing admin response history.",
      "Admin analytics dashboard with multi-filter search, user metrics, and Chart.js data visualizations.",
    ],
    technologies: ["PHP", "MySQL", "JavaScript", "Chart.js", "HTML5", "CSS3"],
    categories: [
      "Database Systems",
      "Web & Mobile Development",
      "Software Engineering",
    ],
    interests: ["backend", "software-engineering"],
    githubUrl:
      "https://github.com/roshanjagdesh13/FeedbackHub-SQL-Database-Project",
    visualType: "svg-file",
    visualAsset: "/assets/feedbackhub.svg",
    metricsBadge: "MySQL + Chart.js Portal",
  },
  {
    id: "fyp-management-system",
    repoFullName: "roshanjagdesh13/fyp-management-system",
    title: "FYP Management System",
    subtitle:
      "Layered Java Swing architecture with RBAC, versioning & smoke tests",
    tier: "engineering",
    visibility: "Public",
    description:
      "Final Year Project Management System engineered in Java for Software Design & Architecture at FAST-NUCES Peshawar, separating UI, service, repository, security, notification, and local storage layers.",
    highlights: [
      "Clean layered architecture: `FypManagementFrame` (Swing UI), `ProjectService`, `VersionManager`, `InMemoryProjectRepository`, and `LocalFileStorage`.",
      "Enforces role-based permissions (`Role`, `AccessController`) and strict `InputValidator` rules across project lifecycle states.",
      "Verified via an automated assertion-based `CrudAndValidationSmokeTest` suite.",
    ],
    technologies: [
      "Java",
      "Java Swing",
      "OOP Architecture",
      "RBAC",
      "Smoke Testing",
    ],
    categories: ["Software Engineering"],
    interests: ["software-engineering"],
    githubUrl: "https://github.com/roshanjagdesh13/Fyp-management-system",
    visualType: "java-fyp",
    metricsBadge: "Layered Java + Smoke Tests",
  },
  {
    id: "ttech-collab",
    repoFullName: "khushal404das/ttech",
    title: "Ttech Solutions — Agency Platform",
    subtitle:
      "Collaborative TypeScript + React 19 SaaS website with Firebase & Express",
    tier: "engineering",
    visibility: "Collaboration",
    description:
      'Official website for Ttech Solutions ("Think. Transform. Trust.") built collaboratively with React 19, TypeScript, Vite 8, and Tailwind CSS 4—featuring interactive project estimation, SEO structured data, and inquiry pipelines.',
    highlights: [
      "Multi-page web experience (Home, Services, Work case studies, smart Contact & project estimator) with Framer Motion & GSAP.",
      "Integrated Firebase Firestore inquiry storage, Express.js API server, WhatsApp Business, and Email workflows.",
      "Configured with Schema.org JSON-LD structured data, sitemap/robots, and Cloudflare Wrangler deployment files.",
    ],
    technologies: [
      "TypeScript",
      "React 19",
      "Vite 8",
      "Tailwind CSS 4",
      "Firebase",
      "Express.js",
    ],
    categories: [
      "Web & Mobile Development",
      "Software Engineering",
      "Database Systems",
    ],
    interests: ["software-engineering", "backend"],
    githubUrl: "https://github.com/Khushal404das/Ttech",
    visualType: "ttech-web",
    metricsBadge: "React 19 · TypeScript · Firebase",
  },
  {
    id: "ttechsolutionz-website",
    repoFullName: "roshanjagdesh13/ttechsolutionz-website",
    title: "TtechSolutionz Website",
    subtitle: "TypeScript web architecture for digital agency presentation",
    tier: "engineering",
    visibility: "Private",
    description:
      "Private TypeScript web project focused on modern responsive layout structure, service presentation, and client-facing digital agency pages for TtechSolutionz.",
    highlights: [
      "Type-safe component structure authored in TypeScript.",
      "Maintained as a private repository on GitHub.",
    ],
    technologies: ["TypeScript", "Frontend Architecture"],
    categories: ["Web & Mobile Development"],
    interests: ["software-engineering"],
    githubUrl: "https://github.com/roshanjagdesh13/TtechSolutionz-website",
    visualType: "ttech-private",
    metricsBadge: "Private Repository",
  },
  {
    id: "solve-it",
    repoFullName: "roshanjagdesh13/solve-it",
    title: "Solve-it",
    subtitle: "MIT-licensed Python problem-solving & scripting repository",
    tier: "engineering",
    visibility: "Private",
    license: "MIT",
    description:
      "Private Python repository licensed under the MIT License, built for structured problem solving and modular Python scripting workflows.",
    highlights: [
      "Implemented in Python with clean, modular code organization.",
      "Licensed under the MIT License (private repository).",
    ],
    technologies: ["Python", "MIT License"],
    categories: ["Software Engineering"],
    interests: ["software-engineering"],
    githubUrl: "https://github.com/roshanjagdesh13/Solve-it",
    visualType: "solve-it",
    metricsBadge: "Python · MIT",
  },
  {
    id: "solved-codeforce",
    repoFullName: "roshanjagdesh13/solved-codeforce",
    title: "Solved Codeforces Archive",
    subtitle:
      "37 C++ competitive programming solutions across core algorithmic patterns",
    tier: "algorithms",
    visibility: "Public",
    description:
      "Public archive of 37 solved Codeforces problems implemented in C++, practicing greedy logic, number theory, strings, constructive algorithms, and fast implementation.",
    highlights: [
      "Includes solutions such as `Hit_the_Lottery.cpp`, `Sereja_and_Dima.cpp`, `Domino_piling.cpp`, `mex_rose.cpp`, and `sum_of_round_n.cpp`.",
      "Written in standard C++ with emphasis on time complexity and clean edge-case handling.",
    ],
    technologies: [
      "C++",
      "Algorithms",
      "Greedy & Math",
      "Competitive Programming",
    ],
    categories: ["Competitive Programming"],
    interests: [],
    githubUrl: "https://github.com/roshanjagdesh13/Solved-CodeForce",
    visualType: "codeforces",
    metricsBadge: "37 C++ Solutions",
  },
  {
    id: "solve-leetcode",
    repoFullName: "roshanjagdesh13/solveleetcode_with_rj",
    title: "SolveLeetCode with RJ",
    subtitle: "C++ interview preparation repository synced via LeetHub v2",
    tier: "algorithms",
    visibility: "Private",
    description:
      "Collection of LeetCode data structures and algorithms solutions in C++ for technical interview preparation, automatically tracked and synced via LeetHub v2.",
    highlights: [
      "Covers arrays, trees, graphs, dynamic programming, and core data structure drills in C++.",
      "Automated commit workflow powered by LeetHub v2.",
    ],
    technologies: ["C++", "Data Structures", "Algorithms", "LeetHub v2"],
    categories: ["Competitive Programming"],
    interests: [],
    githubUrl: "https://github.com/roshanjagdesh13/SolveLeetCode_with_RJ",
    visualType: "leetcode",
    metricsBadge: "C++ · LeetHub v2",
  },
  {
    id: "work",
    repoFullName: "roshanjagdesh13/work",
    title: "Machine Learning & Search Exercises",
    subtitle:
      "Python coursework covering outlier analysis, model evaluation and graph search",
    tier: "engineering",
    visibility: "Public",
    description:
      "Coursework scripts use Python to inspect data, compare classifiers, and trace different approaches to graph search.",
    highlights: [
      "Analyzes outliers using interquartile ranges and standard scores in pandas.",
      "Evaluates classifiers with a train/test split and reports accuracy or confusion-matrix results.",
      "Implements BFS, DFS, uniform-cost search, greedy best-first search and A* as separate exercises.",
    ],
    technologies: ["Python", "pandas", "scikit-learn", "NumPy", "Matplotlib"],
    categories: ["AI & Machine Learning", "Software Engineering"],
    interests: ["ai-ml", "software-engineering"],
    githubUrl: "https://github.com/roshanjagdesh13/work",
    visualType: "github-auto",
  },
];
