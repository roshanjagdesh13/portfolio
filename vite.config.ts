import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { CURATED_PROJECTS } from "./src/data/projects";
import {
  languages,
  pageDescriptions,
  rtl,
  type Language,
} from "./src/data/languages";

const site = "https://roshanjagdesh13.github.io/portfolio/";
const escape = (value: string) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll('"', "&quot;");
const localePath = (language: string) =>
  language === "en" ? "" : "lang-" + language + ".html";
function staticPages(): Plugin {
  return {
    name: "portfolio-static-pages",
    generateBundle: {
      order: "post",
      handler(_, bundle) {
        const home = bundle["index.html"];
        const project = bundle["project.html"];
        if (home?.type !== "asset" || project?.type !== "asset") return;
        const originalHome = String(home.source);
        const urls = ["universe.html"];
        const alternates = Object.keys(languages)
          .map(
            (language) =>
              '<link rel="alternate" hreflang="' +
              language +
              '" href="' +
              site +
              localePath(language) +
              '">',
          )
          .join("\n");
        const describe = (html: string, value: string) =>
          html.replace(
            /(<meta\s+name="description"\s+content=")[^"]+/,
            (_, start: string) => start + escape(value),
          );
        for (const code of Object.keys(languages) as Language[]) {
          const path = localePath(code);
          const url = site + path;
          const tags =
            alternates +
            '\n<link rel="alternate" hreflang="x-default" href="' +
            site +
            '">\n<link rel="canonical" href="' +
            url +
            '">\n<meta property="og:url" content="' +
            url +
            '">';
          const html = describe(originalHome, pageDescriptions[code])
            .replace(
              '<html lang="en">',
              '<html lang="' +
                code +
                '" dir="' +
                (rtl(code) ? "rtl" : "ltr") +
                '" data-locale="' +
                code +
                '">',
            )
            .replace(
              /(<meta\s+property="og:description"\s+content=")[^"]+/,
              (_, start: string) => start + escape(pageDescriptions[code]),
            )
            .replace("</head>", tags + "\n</head>");
          if (code === "en") home.source = html;
          else this.emitFile({ type: "asset", fileName: path, source: html });
          urls.push(path);
        }
        for (const item of CURATED_PROJECTS) {
          const path = "project-" + item.id + ".html";
          const image =
            item.id === "ai-lab-magic" ? "assets/magic.png" : "social.jpg";
          const url = site + path;
          const tags =
            '<link rel="canonical" href="' +
            url +
            '">\n<meta property="og:type" content="website">\n<meta property="og:url" content="' +
            url +
            '">\n<meta property="og:title" content="' +
            escape(item.title) +
            '">\n<meta property="og:description" content="' +
            escape(item.description) +
            '">\n<meta property="og:image" content="' +
            site +
            image +
            '">\n<meta name="twitter:card" content="summary_large_image">';
          const html = describe(String(project.source), item.description)
            .replace(
              '<html lang="en">',
              '<html lang="en" data-project="' + item.id + '">',
            )
            .replace(
              /<title>[^<]+/,
              "<title>" + escape(item.title) + " · Roshan Jagdesh",
            )
            .replace("</head>", tags + "\n</head>");
          this.emitFile({ type: "asset", fileName: path, source: html });
          urls.push(path);
        }
        this.emitFile({
          type: "asset",
          fileName: "robots.txt",
          source: "User-agent: *\nAllow: /\nSitemap: " + site + "sitemap.xml\n",
        });
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source:
            '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
            urls
              .map((path) => "<url><loc>" + site + path + "</loc></url>")
              .join("") +
            "</urlset>",
        });
      },
    },
  };
}
export default defineConfig({
  base: "./",
  plugins: [react(), tailwindcss(), staticPages()],
  build: {
    rollupOptions: { input: ["index.html", "universe.html", "project.html"] },
  },
});
