# Roshan Jagdesh — Developer Portfolio

Personal developer portfolio for **Roshan Jagdesh**, BS Computer Science student at FAST-NUCES Peshawar (2023–Present).

**Live on Vercel:** https://roshanjagdesh.vercel.app/

## Tech Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS v4**
- **Lucide React** for UI icons
- **GitHub REST API Auto-Sync** (`src/hooks/useGitHubRepos.ts`) to automatically feature newly published public repositories from `@roshanjagdesh13`

## Project Structure

```text
├── public/
│   ├── assets/                 # Project SVG previews
│   ├── profile.jpg             # Portrait photo
│   └── Roshan_Jagdesh_CV.pdf   # Official CV
├── src/
│   ├── components/             # UI sections, modals, and SVG project visuals
│   ├── data/                   # CV, technical interests, and project catalog
│   ├── hooks/                  # GitHub public repository auto-sync hook
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example                # Optional contact form endpoint configuration
├── vercel.json                 # Vercel SPA rewrites and security headers
├── package.json
└── vite.config.ts
```

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:5173` in your browser.

### Optional Contact Form Endpoint

By default, the validated contact form opens a pre-filled `mailto:` draft to `roshanbheel160@gmail.com`. To submit directly via Formspree or Web3Forms:

1. Copy `.env.example` to `.env.local`
2. Set `VITE_CONTACT_ENDPOINT=https://formspree.io/f/your-form-id`

## Production Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub (or import it in Vercel).
2. Keep the default **Vite** preset:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Optionally add `VITE_CONTACT_ENDPOINT` under **Project Settings → Environment Variables**.
4. Deploy — `vercel.json` handles SPA routing and security headers automatically.
