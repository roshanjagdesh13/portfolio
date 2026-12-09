# 🌌 Roshan Jagdesh — Interactive Technology Universe

[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://reactjs.org/)
[![Three.js](https://img.shields.io/badge/Three.js-0.187-black?logo=three.js)](https://threejs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646cff?logo=vite)](https://vitejs.dev/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **A futuristic, interactive 3D portfolio experience where every skill is a character and every project has its own universe.**

[Live Demo](#) • [Documentation](#-documentation) • [Quick Start](#-quick-start) • [Features](#-core-concept--every-skill-has-its-own-character-and-environment)

---

# 🚀 Roshan Jagdesh — Interactive Technology Universe

An immersive, futuristic developer portfolio that transforms skills into interactive 3D characters and projects into unique visual environments.

## 🌟 Concept

Instead of a traditional portfolio with static sections and cards, this experience invites visitors to explore a **Technology Universe** where:

- **Every skill is a character** with unique animations and behaviors
- **Every project has its own environment** matching its technical domain
- **Interactive 3D scenes** create memorable exploration experiences
- **Smooth animations** guide users through different technical worlds

## 🎯 Features

### Interactive Skill Characters

Each technical skill is represented by an animated 3D character:

- **🛡️ Cyber Guardian** (Cybersecurity) — Defensive engineering specialist
- **🧠 Neural Architect** (AI/ML) — Intelligent systems researcher
- **🚀 Space Explorer** (Space Technology) — Astrophysics signal analyst
- **⚙️ Code Architect** (Software Engineering) — Systems design engineer
- **🗄️ Data Engineer** (Backend Development) — Infrastructure specialist

### Project Environments

Projects are displayed in custom environments based on their domain:

- **Space Station** — For satellite and astrophysics projects
- **Cyber Command Center** — For security and fraud detection systems
- **Neural Lab** — For AI/ML research projects
- **Data Center** — For database and backend systems
- **Civic Hub** — For government transparency platforms
- **Code Realm** — For software engineering projects

### Technical Stack

- **React 19** with TypeScript for type-safe component architecture
- **Three.js** + **React Three Fiber** for lightweight 3D rendering
- **Framer Motion** for smooth UI animations and transitions
- **GSAP** for advanced animation timelines
- **Tailwind CSS 4** for responsive styling
- **Vite 6** for optimized builds and fast development

## 🏗️ Architecture

```
src/
├── components/universe/     # Interactive 3D universe components
│   ├── IntroSequence.tsx           # Animated introduction
│   ├── UniverseScene.tsx           # Main 3D scene with characters
│   ├── SkillCharacter3D.tsx        # Individual skill characters
│   ├── SkillDetailView.tsx         # Skill deep-dive interface
│   ├── ProjectDetailView.tsx       # Project exploration view
│   ├── ProjectEnvironmentBackground.tsx  # Dynamic backgrounds
│   ├── UniverseNavigation.tsx      # Navigation UI
│   ├── ContactView.tsx             # Contact interface
│   └── AboutView.tsx               # About section
├── config/
│   ├── characters.ts        # Character definitions and positions
│   └── environments.ts      # Project environment configurations
├── data/
│   ├── interests.ts         # Technical skill data
│   ├── profile.ts           # Personal information
│   └── projects.ts          # Project portfolio
└── types/
    └── universe.ts          # TypeScript type definitions
```

## 🎨 Design Philosophy

### Premium Futuristic Aesthetic

- Aerospace technology inspiration
- Advanced scientific laboratory visuals
- Cybersecurity command center aesthetics
- Modern architectural interfaces
- Deep space and quantum computing themes

### Performance Optimized

- Lightweight 3D models and geometries
- Lazy-loaded assets
- Optimized particle systems
- Respects `prefers-reduced-motion`
- Smooth 60fps animations on average hardware

### Accessibility First

- Keyboard navigation support
- Screen reader compatible
- Clear focus indicators
- Reduced motion support
- Semantic HTML structure

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (recommended: 20.x)
- npm 9+

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type-check
npm run lint
```

### Development

The portfolio runs on `http://localhost:5173` by default.

Hot module replacement is enabled for instant feedback during development.

## 📦 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The project is configured with `vercel.json` for optimal deployment.

### Manual Build

```bash
npm run build
```

The production build will be in the `dist/` directory, ready to deploy to any static hosting service.

## 🎮 User Experience Flow

1. **Intro Animation** — Presents name, role, and university
2. **Universe View** — Interactive 3D space with floating skill characters
3. **Character Interaction** — Click characters to explore skills
4. **Skill Deep Dive** — View technologies, focus areas, and related projects
5. **Project Exploration** — Enter project-specific environments
6. **Navigation** — Easy access to About, Contact, CV, and social links

## 🔧 Customization

### Adding New Characters

Edit `src/config/characters.ts`:

```typescript
{
  id: 'new-skill',
  name: 'Character Name',
  code: 'CODE-XX',
  description: 'Character description',
  color: '#HEX',
  position: [x, y, z],
  characterType: 'type',
  animation: 'idle',
  icon: '🎯',
}
```

### Creating New Project Environments

Edit `src/config/environments.ts`:

```typescript
'project-id': {
  projectId: 'project-id',
  environmentType: 'environment-name',
  primaryColor: '#HEX',
  secondaryColor: '#HEX',
}
```

Add corresponding rendering logic in `ProjectEnvironmentBackground.tsx`.

## 📄 License

This portfolio design and codebase are created for Roshan Jagdesh.

Personal information, projects, and content © 2024 Roshan Jagdesh. All rights reserved.

Code architecture and components may be used as reference with attribution.

## 👨‍💻 About

**Roshan Jagdesh**  
BS Computer Science Student  
FAST-NUCES, Peshawar Campus (2023–Present)

Building AI-powered systems, secure backends, and interactive software.

- 🌐 GitHub: [@roshanjagdesh13](https://github.com/roshanjagdesh13)
- 💼 LinkedIn: [roshan-jagdesh](https://www.linkedin.com/in/roshan-jagdesh/)
- 📧 Email: roshanbheel160@gmail.com

---

**Built with passion for technology, design, and user experience.**

*The ultimate goal: Make visitors feel like they're exploring a futuristic technology universe rather than scrolling through another developer portfolio.*
