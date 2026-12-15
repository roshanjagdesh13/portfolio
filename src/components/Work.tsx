import { projectLink } from "../projectLink";
import { useLocale } from "../locales";
import { projectSummary } from "../data/projectTranslations";
import { useReveal } from "../hooks/useReveal";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { ArrowUpRight, X } from "lucide-react";
import { PROJECT_CATEGORIES, type ProjectItem } from "../data/projects";
import { ProjectVisual } from "./ProjectVisual";

export function Modal({
  close,
  children,
}: {
  close: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.showModal();
    return () => el.close();
  }, []);
  return (
    <dialog
      ref={ref}
      aria-labelledby="detail"
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <article>
        <button className="close" aria-label="Close" onClick={close}>
          <X />
        </button>
        {children}
      </article>
    </dialog>
  );
}
function Tags({ items }: { items: string[] }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
export function Work({ projects }: { projects: ProjectItem[] }) {
  const { t, language } = useLocale();
  const [filter, set] = useState("Featured");
  const filtered = projects.filter((p) =>
    filter === "Featured"
      ? p.tier === "flagship"
      : filter === "All" || p.categories.some((c) => c === filter),
  );
  const grid = useReveal<HTMLDivElement>(
    ".card",
    filtered.map((project) => project.id).join(","),
  );
  return (
    <section id="projects">
      <div className="bar" data-reveal>
        <div>
          <small>{t("projects")}</small>
          <h2>
            {t("portfolio")}
            <span>.</span>
          </h2>
        </div>
        <label>
          {t("filter")}{" "}
          <select value={filter} onChange={(e) => set(e.target.value)}>
            {["Featured", ...PROJECT_CATEGORIES].map((c) => (
              <option key={c} value={c}>
                {t(c.toLowerCase())}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid" key={filter} ref={grid}>
        {filtered.map((p, i) => (
          <a
            key={p.id}
            className={"card card-" + p.visualType}
            data-reveal
            style={{ animationDelay: Math.min(i, 5) * 70 + "ms" }}
            href={projectLink(p)}
          >
            <div className="art">
              <ProjectVisual project={p} />
              <span className="preview-action" aria-hidden="true">
                {t("overview")} <ArrowUpRight />
              </span>
            </div>
            <div className="copy">
              <small>
                {p.visibility === "Private" ? t("private") : p.categories[0]}
              </small>
              <h3>
                {p.title.split(" — ")[0]} <ArrowUpRight />
              </h3>
              <p>
                {language === "en" ? p.subtitle : projectSummary(p, language)}
              </p>
              <Tags items={p.technologies.slice(0, 4)} />
            </div>
          </a>
        ))}
      </div>
      {filter !== "All" && (
        <button
          className="outline more"
          onClick={() => {
            set("All");
            location.hash = "projects";
            document.querySelector("#projects")?.scrollIntoView();
          }}
        >
          {t("view")} ({projects.length})
        </button>
      )}
    </section>
  );
}
