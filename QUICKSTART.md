# 🚀 Quick Start Guide

Get the Interactive Technology Universe running in minutes.

## Prerequisites

- **Node.js** 18+ (recommended: 20.x)
- **npm** 9+

Check your versions:
```bash
node --version
npm --version
```

## Installation

```bash
# Clone the repository (if applicable)
git clone https://github.com/roshanjagdesh13/roshan-portfolio-final.git
cd roshan-portfolio-final

# Install dependencies
npm install
```

## Development

Start the development server:

```bash
npm run dev
```

The portfolio will open at `http://localhost:5173`

### Hot Module Replacement

Changes to your code will automatically reload in the browser. No manual refresh needed!

## Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Type-check TypeScript code |

## Project Structure

```
roshan-portfolio-final/
├── src/
│   ├── components/universe/    # 3D interactive components
│   ├── config/                 # Character & environment configs
│   ├── data/                   # Personal data & projects
│   ├── types/                  # TypeScript definitions
│   ├── App.tsx                 # Main application
│   ├── main.tsx               # Entry point
│   └── index.css              # Global styles
├── public/                     # Static assets (CV, images)
├── index.html                  # HTML entry point
├── package.json               # Dependencies
├── vite.config.ts             # Vite configuration
└── tsconfig.json              # TypeScript configuration
```

## Customization

### Update Personal Information

Edit `src/data/profile.ts`:
- Name, role, education
- Contact details
- Social links
- About paragraphs

### Add/Edit Projects

Edit `src/data/projects.ts`:
- Add new projects to `CURATED_PROJECTS` array
- Include title, description, technologies
- Add GitHub URLs

### Modify Skills

Edit `src/data/interests.ts`:
- Update technical interests
- Modify focus areas
- Add technologies

### Customize Characters

Edit `src/config/characters.ts`:
- Change character positions
- Update colors
- Modify names and descriptions

### Configure Project Environments

Edit `src/config/environments.ts`:
- Assign projects to environments
- Customize colors per project

## Building for Production

```bash
npm run build
```

Output will be in `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

Preview the production build at `http://localhost:4173`

## Deployment

### Option 1: Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Option 2: Netlify

```bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# Production deployment
netlify deploy --prod
```

### Option 3: Manual Hosting

After running `npm run build`, upload the `dist/` folder to any static hosting service:
- GitHub Pages
- Cloudflare Pages
- AWS S3 + CloudFront
- Any web server

## Troubleshooting

### Port Already in Use

```bash
# Use a different port
npm run dev -- --port 3000
```

### Build Errors

```bash
# Clean node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Type Errors

```bash
# Check TypeScript errors
npm run lint
```

## Performance Tips

- Keep 3D geometries simple
- Optimize particle counts in environments
- Use lazy loading for heavy components
- Test on average hardware, not just high-end machines

## Browser Support

- **Chrome/Edge** 90+
- **Firefox** 88+
- **Safari** 15+

WebGL support required for 3D features. Fallback UI provided for unsupported browsers.

## Need Help?

- Check [README.md](./README.md) for detailed documentation
- Review existing code comments
- Test in development mode first

## Next Steps

1. ✅ Install dependencies
2. ✅ Start dev server
3. ✏️ Customize personal data
4. 🎨 Adjust colors and styling
5. 🚀 Build and deploy

---

**Happy coding! 🎉**
