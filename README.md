# Roshan Jagdesh

[Visit the portfolio](https://roshanjagdesh13.github.io/portfolio/) · [Interactive Universe](https://roshanjagdesh13.github.io/portfolio/universe.html)

Computer Science student at FAST-NUCES Peshawar working on full-stack applications, machine learning and backend systems.

![Desktop portfolio in Chrome](docs/desktop.jpg)

<details>
<summary>Mobile screenshot</summary>
<img src="docs/mobile.jpg" width="390" alt="Mobile portfolio in Chrome">
</details>

## Features

- Four featured projects, category filters and keyboard-accessible project dialogs. Project cards use illustrations. MAGIC includes a real model comparison screenshot and PakTransparent includes a labeled mobile design reference from the source repositories.
- Curated project data remains available if the public GitHub API is offline. Additional public repositories are cached for 15 minutes.
- Search by interest through the expandable research topics, preview the CV or download the PDF.
- Light and dark themes, reduced motion support, animated project statistics and responsive navigation.
- A separate interactive skills universe keeps the canvas, Framer Motion and Tailwind styles off the main page.

## Local development

Use Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Run `npm run lint` for TypeScript checks. Run `npm run build` to type-check and generate both HTML entries in `dist/`. Serve that build with `npm run preview`.

## Maintenance

The site uses React 19, TypeScript, Vite, Lucide and locally hosted Manrope. Edit personal information and project records in `src/data/`. Keep the portrait and CV in `public/`. Refresh the README screenshots and social preview when the layout changes.

The form opens a draft in the visitor's email application by default. To use a public JSON form endpoint, set `VITE_CONTACT_ENDPOINT` at build time. It must accept POST requests with name, email and message fields. Never place secrets in client variables.

## Deployment

GitHub Actions installs locked dependencies, type-checks, builds and publishes only `dist/` on pushes to main. Pages uses GitHub Actions as the deployment source. Relative asset paths support the repository subdirectory and root hosting.
