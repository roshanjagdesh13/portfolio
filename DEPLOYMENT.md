# 🚀 Deployment Guide

Complete guide for deploying your Interactive Technology Universe portfolio.

## Pre-Deployment Checklist

- [ ] Update personal information in `src/data/profile.ts`
- [ ] Add your projects to `src/data/projects.ts`
- [ ] Update skills in `src/data/interests.ts`
- [ ] Place your CV PDF in `public/Roshan_Jagdesh_CV.pdf`
- [ ] Add profile photo to `public/profile.jpg` (optional)
- [ ] Test production build locally: `npm run build && npm run preview`
- [ ] Verify all links work (GitHub, LinkedIn, email)
- [ ] Check responsive design on mobile devices

## Build for Production

```bash
npm run build
```

This creates an optimized production bundle in the `dist/` directory.

## Deployment Options

### Option 1: Vercel (Recommended) ⭐

**Why Vercel?**
- Zero-configuration deployment
- Automatic HTTPS
- Global CDN
- Instant rollbacks
- Perfect for Vite + React projects

**Steps:**

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Production deployment:**
   ```bash
   vercel --prod
   ```

**GitHub Integration:**
- Connect your repository to Vercel
- Automatic deployments on git push
- Preview deployments for pull requests

**Custom Domain:**
- Add your domain in Vercel dashboard
- Automatic SSL certificate
- Configure DNS records

### Option 2: Netlify

**Steps:**

1. **Install Netlify CLI:**
   ```bash
   npm i -g netlify-cli
   ```

2. **Login:**
   ```bash
   netlify login
   ```

3. **Deploy:**
   ```bash
   netlify deploy
   ```

4. **Production:**
   ```bash
   netlify deploy --prod
   ```

**Configuration:**

Create `netlify.toml`:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option 3: GitHub Pages

**Steps:**

1. **Install gh-pages:**
   ```bash
   npm install -D gh-pages
   ```

2. **Add deploy script to `package.json`:**
   ```json
   {
     "scripts": {
       "deploy": "npm run build && gh-pages -d dist"
     }
   }
   ```

3. **Update `vite.config.ts`:**
   ```typescript
   export default defineConfig({
     base: '/repository-name/',
     // ... rest of config
   });
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Select `gh-pages` branch
   - Save

### Option 4: Cloudflare Pages

**Steps:**

1. **Login to Cloudflare Dashboard**
2. **Go to Pages → Create a project**
3. **Connect your GitHub repository**
4. **Build settings:**
   - Build command: `npm run build`
   - Build output directory: `dist`
5. **Deploy**

**Benefits:**
- Global edge network
- Unlimited bandwidth
- Fast deployments
- Free SSL

### Option 5: AWS S3 + CloudFront

**For production-grade hosting:**

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Create S3 bucket:**
   - Enable static website hosting
   - Upload `dist/` contents
   - Configure bucket policy for public access

3. **Create CloudFront distribution:**
   - Point to S3 bucket
   - Enable HTTPS
   - Configure custom domain

4. **DNS configuration:**
   - Point domain to CloudFront

### Option 6: Self-Hosted (VPS)

**Nginx configuration:**

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /var/www/portfolio/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Gzip compression
    gzip on;
    gzip_types text/css application/javascript image/svg+xml;
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|svg|ico)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

**HTTPS with Let's Encrypt:**
```bash
sudo certbot --nginx -d your-domain.com
```

## Environment Variables

If you need environment variables:

Create `.env`:
```env
VITE_API_URL=https://api.example.com
```

Access in code:
```typescript
const apiUrl = import.meta.env.VITE_API_URL;
```

## Performance Optimization

### 1. Enable Compression

Most hosting platforms enable gzip/brotli automatically.

### 2. CDN Configuration

Ensure static assets are served from CDN:
- JavaScript chunks
- CSS files
- Images and fonts

### 3. Caching Headers

Configure appropriate cache headers:
- HTML: `no-cache` (always check for updates)
- JS/CSS: `max-age=31536000` (1 year, with hashed filenames)
- Images: `max-age=31536000`

### 4. Lazy Loading

Large components are already code-split. Monitor bundle sizes:
```bash
npm run build
```

## Analytics Integration (Optional)

### Google Analytics

Add to `index.html` before `</head>`:
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Vercel Analytics

```bash
npm i @vercel/analytics
```

Add to `src/main.tsx`:
```typescript
import { inject } from '@vercel/analytics';
inject();
```

## Monitoring

### Uptime Monitoring
- UptimeRobot (free)
- Pingdom
- StatusCake

### Performance Monitoring
- Vercel Analytics
- Lighthouse CI
- WebPageTest

## Troubleshooting

### Build Fails

1. **Clear cache:**
   ```bash
   rm -rf node_modules dist package-lock.json
   npm install
   npm run build
   ```

2. **Check Node version:**
   ```bash
   node --version  # Should be 18+
   ```

### Routing Issues (404 on refresh)

Configure your hosting platform for SPA routing:
- All routes should serve `index.html`
- Configure redirects/rewrites

**Vercel:** Automatically handled

**Netlify:** Add `_redirects` file in `public/`:
```
/*    /index.html   200
```

**Nginx:** Use `try_files` directive (see above)

### Assets Not Loading

Check `base` path in `vite.config.ts`:
```typescript
export default defineConfig({
  base: '/',  // or '/subdirectory/' for GitHub Pages
  // ...
});
```

## Domain Configuration

### Custom Domain

1. **Purchase domain** from:
   - Namecheap
   - Google Domains
   - Cloudflare Registrar

2. **Configure DNS records:**

**For Vercel:**
```
Type: A
Name: @
Value: 76.76.21.21

Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

**For Cloudflare Pages:**
```
Type: CNAME
Name: @
Value: your-project.pages.dev
```

3. **Wait for propagation** (up to 48 hours, usually minutes)

## Post-Deployment

### Verification Checklist

- [ ] Site loads without errors
- [ ] All 3D animations work smoothly
- [ ] Navigation between views works
- [ ] Contact links (email, GitHub, LinkedIn) work
- [ ] CV download works
- [ ] Mobile responsiveness
- [ ] Cross-browser testing (Chrome, Firefox, Safari)
- [ ] Lighthouse score > 90
- [ ] No console errors

### Share Your Portfolio

- Add link to GitHub repository README
- Share on LinkedIn
- Update CV with portfolio link
- Add to job applications

## Continuous Deployment

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 20
      - run: npm install
      - run: npm run build
      - uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## Security

- **HTTPS:** Always enforce HTTPS
- **Headers:** Configure security headers:
  - X-Content-Type-Options: nosniff
  - X-Frame-Options: DENY
  - X-XSS-Protection: 1; mode=block

Most modern hosting platforms configure these automatically.

## Support

Need help? Check:
- [Vite Documentation](https://vitejs.dev)
- [Vercel Documentation](https://vercel.com/docs)
- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)

---

**Your portfolio is ready to impress! 🚀**
