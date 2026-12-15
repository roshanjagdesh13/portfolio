# Roshan Jagdesh

[Live portfolio](https://roshanjagdesh13.github.io/portfolio/) · [Example case study](https://roshanjagdesh13.github.io/portfolio/project-ai-lab-magic.html) · [Interactive Universe](https://roshanjagdesh13.github.io/portfolio/universe.html)

Roshan is a Computer Science student at FAST-NUCES Peshawar who builds full-stack applications and machine learning systems. He is open to internships, remote roles and software collaboration.

![Desktop portfolio](docs/desktop.jpg)

[Mobile screenshot](docs/mobile.jpg)

## Explore the portfolio

- Thirteen shareable case studies cover applied ML, full-stack software, civic technology, Java architecture and algorithm practice.
- Interactive architectural stages explain project behavior. The lazy-loaded demonstrations include a CSS 3D cube, an annotated Codeforces calculation and a model comparison based on results published in the MAGIC repository.
- Demonstrations use labeled sample data where applicable. The MAGIC image is an application screenshot, and the PakTransparent mobile image is a design reference. Other previews are conceptual illustrations.
- Select a technology in the skills section to see related projects. The public GitHub sync keeps the archive discoverable and falls back to curated data if the API is unavailable.
- English is the default. The home page and case studies have localized navigation, recruiter summaries, contact labels and curated project summaries in Urdu, Hindi, Arabic, German, French, Spanish and Simplified Chinese. Urdu and Arabic use right-to-left layout. Detailed technical notes, some UI labels and the separate Universe remain in English.
- Light and dark themes, keyboard controls and reduced-motion preferences are supported.

## Run locally

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
npm run lint
npm run build
npm run preview
```

The site uses React, TypeScript, Vite, a self-hosted Manrope font and Lucide icons. The optional Universe uses Framer Motion and Tailwind CSS. The project demonstrations use browser primitives and load on demand. WebP variants reduce image transfer while the original files remain available at their previous paths.

## Maintain and deploy

- Edit project facts in `src/data/projects.ts`, case study stages in `src/data/caseStudies.ts` and professional information in `src/data/profile.ts`.
- Edit translations in `src/locales.ts`, `src/data/languages.ts` and `src/data/projectTranslations.ts`.
- Vite emits static language landing pages, project pages, a sitemap and robots directives. Development uses the shared project page with a query parameter.
- The contact form opens a draft by default. A public JSON endpoint can be set at build time through `VITE_CONTACT_ENDPOINT`. Never place credentials in client-side environment variables.
- Pushes to `main` run linting and the production build before publishing `dist/` to GitHub Pages.

Run "npm run test:build" after the build to verify deployment paths, the sitemap, and page metadata. Pull requests run the same checks without deploying.
