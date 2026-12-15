import { architectureNotes } from "./data/architectureNotes";
import { lazy, StrictMode, Suspense, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowRight, ArrowUpRight, Moon, Sun } from "lucide-react";
import { CURATED_PROJECTS } from "./data/projects";
import { PROFILE } from "./data/profile";
import { studies } from "./data/caseStudies";
import { useGitHubRepos } from "./hooks/useGitHubRepos";
import { LocaleProvider, LanguageControl } from "./components/LanguageControl";
import { ProjectVisual } from "./components/ProjectVisual";
import { useLocale } from "./locales";
import { projectSummary } from "./data/projectTranslations";
import "./index.css";
import "./exhibition.css";

const ProjectDemo = lazy(() => import("./components/ProjectDemo"));
const id =
  document.documentElement.dataset.project ??
  new URLSearchParams(location.search).get("project");
const known = CURATED_PROJECTS.find((project) => project.id === id);
const images: Record<string, [string, string]> = {
  "ai-lab-magic": ["magic.webp", "MAGIC model comparison in Streamlit"],
  "paktransparent-app": [
    "citizen.webp",
    "Citizen dashboard mobile design reference",
  ],
};

function ProjectPage() {
  const { language, t } = useLocale();
  const { autoProjects, syncState } = useGitHubRepos(
    PROFILE.githubUsername,
    CURATED_PROJECTS,
    !known && Boolean(id),
  );
  const project = known ?? autoProjects.find((item) => item.id === id);
  const [open, setOpen] = useState(false);
  const [stage, setStage] = useState(0);
  useEffect(() => {
    if (!open) return;
    const demo = document.getElementById("project-demo");
    demo?.focus({ preventScroll: true });
    demo?.scrollIntoView({ block: "start" });
  }, [open]);
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.theme === "dark";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    document.documentElement.classList.toggle("night", dark);
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {
      /* Storage unavailable. */
    }
  }, [dark]);
  useEffect(() => {
    if (!project) return;
    document.title = project.title + " · Roshan Jagdesh";
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", projectSummary(project, language));
  }, [project, language]);
  const study = project ? studies[project.id] : undefined;
  const image = project ? images[project.id] : undefined;
  return (
    <>
      <header className="case-nav">
        <div className="wrap bar">
          <a href={"./?lang=" + language + "#projects"}>
            <ArrowLeft /> {t("back")}
          </a>
          <div className="row">
            <LanguageControl />
            <button
              className="theme"
              aria-label={dark ? "Light mode" : "Dark mode"}
              aria-pressed={dark}
              onClick={() => setDark((value) => !value)}
            >
              {dark ? <Sun /> : <Moon />}
            </button>
          </div>
        </div>
      </header>
      <main className="wrap case-main">
        {!project ? (
          <section>
            <h1>
              {id && syncState === "syncing"
                ? t("projects") + "…"
                : t("projectUnavailable")}
            </h1>
          </section>
        ) : (
          <>
            <section
              className={"case-hero case-" + (study?.mode ?? "repository")}
            >
              <div>
                <small>
                  {t(
                    project.visibility === "Public"
                      ? "public"
                      : project.visibility === "Private"
                        ? "private"
                        : "collaboration",
                  )}
                </small>
                <h1 dir="auto">{project.title}</h1>
                <p>{projectSummary(project, language)}</p>
                <div className="row">
                  {study && (
                    <button
                      className="primary"
                      onClick={() => setOpen((value) => !value)}
                      aria-expanded={open}
                      aria-controls="project-demo"
                    >
                      {t("demo")} <ArrowRight />
                    </button>
                  )}
                  {project.visibility !== "Private" && (
                    <a className="outline" href={project.githubUrl}>
                      {t("source")} <ArrowUpRight />
                    </a>
                  )}
                  {project.liveUrl?.startsWith("https://") && (
                    <a href={project.liveUrl}>
                      {t("site")} <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
              <figure className="case-art">
                {image ? (
                  <img src={"./assets/" + image[0]} alt={image[1]} />
                ) : (
                  <ProjectVisual project={project} />
                )}
                <figcaption lang="en">
                  {image ? image[1] : "Conceptual illustration"}
                </figcaption>
              </figure>
            </section>
            {study && (
              <section id="project-demo" tabIndex={-1} hidden={!open}>
                {open && (
                  <Suspense fallback={<p role="status">{t("demo")}…</p>}>
                    <ProjectDemo project={project} study={study} />
                  </Suspense>
                )}
              </section>
            )}
            {study && (
              <section className="architecture">
                <h2>{t("workflow")}</h2>
                <div className="architecture-stages" lang="en" dir="ltr">
                  {study.stages.map((item, index) => (
                    <button
                      className="outline"
                      key={item}
                      aria-pressed={index === stage}
                      onClick={() => setStage(index)}
                    >
                      <span>{index + 1}</span>
                      {item}
                    </button>
                  ))}
                </div>
                <div
                  className="architecture-output"
                  role="status"
                  key={stage}
                  lang="en"
                  dir="ltr"
                >
                  {architectureNotes[project.id]?.[stage] ?? study.challenge}
                </div>
              </section>
            )}
            <section className="split case-evidence">
              <div>
                <h2>{t("features")}</h2>
                <ul lang="en" dir="ltr">
                  {project.highlights.map((item) => (
                    <li key={item}>{item.replaceAll("`", "")}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h2>{t("technology")}</h2>
                <div className="tags">
                  {project.technologies.map((item) => (
                    <span key={item} dir="ltr">
                      {item}
                    </span>
                  ))}
                </div>
                {study && (
                  <>
                    <h3>{t("challenge")}</h3>
                    <p lang="en" dir="ltr">
                      {study.challenge}
                    </p>
                    <h3>{t("next")}</h3>
                    <p lang="en" dir="ltr">
                      {study.next}
                    </p>
                  </>
                )}
              </div>
            </section>
          </>
        )}
      </main>
    </>
  );
}
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <LocaleProvider>
      <ProjectPage />
    </LocaleProvider>
  </StrictMode>,
);
