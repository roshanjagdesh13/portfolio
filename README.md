# Roshan Jagdesh | Portfolio

My personal portfolio website.

## Where it's live

**https://roshanjagdesh.vercel.app/**

The site is hosted on Vercel. Opening the link above shows the latest version.

## How it runs

The site is a static website made with plain HTML, CSS and JavaScript. There is no framework, no build step and no server code.

- The whole site lives in `index.html`, with the profile photo (`profile.jpg`), project images (`assets/`) and resume (`Roshan_Jagdesh_CV.pdf`) next to it.
- This GitHub repository is connected to Vercel. When I push a change to the main branch, Vercel picks it up and updates the live site automatically within a minute.
- Vercel serves the files exactly as they are. `vercel.json` only adds clean URLs and a few security headers.
- The only outside resource is the Inter font, loaded from Google Fonts.

### Vercel settings

| Setting | Value |
| --- | --- |
| Application Preset | Other |
| Root Directory | `./` |
| Build Command | empty |
| Output Directory | empty |
| Install Command | empty |
| Environment Variables | none |

### Run it on my computer

Open `index.html` in a browser, or start a small local server from the project folder:

```bash
python3 -m http.server 3000
```

Then go to `http://localhost:3000`.

## Contact

roshanbheel160@gmail.com
