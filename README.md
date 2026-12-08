# Roshan Jagdesh | Portfolio

A fast, responsive personal portfolio website for **Roshan Jagdesh**, a BS Computer Science student at FAST-NUCES Peshawar. It presents his projects in AI, backend and full-stack development, along with skills, education and contact details.

**Live site:** https://roshanjagdesh.vercel.app/

---

## Highlights

- Clean, professional layout with a sticky header and smooth section navigation
- Light and dark themes: follows the visitor's system setting, with a manual toggle
- Featured projects with category filters (All, AI/ML, Frontend, Full-stack)
- Custom illustrations for each project, drawn as lightweight SVGs
- Fully responsive from mobile to desktop
- Accessible: keyboard focus styles, semantic HTML, reduced-motion support
- No build step and no dependencies, so it loads quickly and deploys anywhere

## Featured projects

| Project | Summary | Stack |
| --- | --- | --- |
| **Finomaly** | AI-powered banking fraud detection combining machine learning, rule-based detection and behavioral analytics, with explainable alerts and audit logging | Python, FastAPI, scikit-learn, React, TypeScript, PostgreSQL, Redis |
| **Pakistan Transparent** | Civic-tech platform for budget visibility, complaint submission and project tracking, including QR-based access to project status | TypeScript, React, Zustand, Vite, Tailwind CSS |
| **FeedbackHub** | Feedback management system with user and admin interfaces, ratings, status tracking and a Chart.js analytics dashboard | PHP, MySQL, JavaScript, HTML5, CSS3, Chart.js |

## Tech stack

HTML5, CSS3 (custom properties, grid, flexbox) and vanilla JavaScript. Typography is the Inter font from Google Fonts. Hosted on Vercel.

## Project structure

```
.
├── index.html                 # The whole site (markup, styles, scripts)
├── profile.jpg                # Profile photo
├── Roshan_Jagdesh_CV.pdf      # Resume linked from the header
├── vercel.json                # Vercel config (clean URLs, security headers)
└── assets/
    ├── finomaly.svg
    ├── pakistan-transparent.svg
    └── feedbackhub.svg
```

## Run locally

No installation is needed. Either open `index.html` in a browser, or serve the folder:

```bash
# Option 1: Python
python3 -m http.server 3000

# Option 2: Node.js
npx serve .
```

Then visit `http://localhost:3000`.

## Deploy to Vercel

1. Push this project to a GitHub repository, with `index.html` at the top level.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Set **Application Preset** to `Other` and leave the Build Command, Output Directory, Install Command and Environment Variables empty.
4. Click **Deploy**.

Every push to the main branch redeploys the site automatically.

## Customize

- **Text and links:** edit `index.html`. Sections are labelled About, Skills, Projects, Education and Contact.
- **Profile photo:** replace `profile.jpg` with a square image of the same name.
- **Project images:** replace the files in `assets/`, keeping the same names.
- **Project buttons:** point each "Code" button to its repository, and add a "Live Demo" link once a project is deployed.
- **Colors:** change the variables at the top of the `<style>` block (`--brand`, `--ink`, `--bg` and others).

## Contact

**Roshan Jagdesh**, BS Computer Science, FAST-NUCES Peshawar

- Email: [roshanbheel160@gmail.com](mailto:roshanbheel160@gmail.com)
- Phone: +92 341 3467134
- GitHub: [github.com/roshanjagdesh13](https://github.com/roshanjagdesh13)
- LinkedIn: [linkedin.com/in/roshan-jagdesh](https://linkedin.com/in/roshan-jagdesh)
- Location: Peshawar, Pakistan

&copy; 2026 Roshan Jagdesh. All rights reserved.
