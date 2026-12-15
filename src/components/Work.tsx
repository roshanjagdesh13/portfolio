import { useReveal } from "../hooks/useReveal";
import { useState, useRef, useEffect, type ReactNode } from "react";
import { ArrowUpRight, X, Github } from "lucide-react";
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
export function Details({ project: p }: { project: ProjectItem }) {
  return (
    <>
      <small>
        {p.visibility} {p.license}
      </small>
      <h2 id="detail">{p.title}</h2>
      <p>{p.description}</p>
      {p.id === "ai-lab-magic" && (
        <a href="./assets/magic.png" target="_blank" rel="noreferrer">
          <img
            className="evidence"
            src="./assets/magic.png"
            alt="MAGIC model comparison screen, open full size"
          />
        </a>
      )}
      {p.id === "paktransparent-app" && (
        <figure>
          <a href="./assets/citizen.png" target="_blank" rel="noreferrer">
            <img
              className="evidence"
              src="./assets/citizen.png"
              alt="Citizen dashboard design, open full size"
            />
          </a>
          <figcaption>Mobile design reference</figcaption>
        </figure>
      )}
      <Tags items={p.technologies} />
      <ul>
        {p.highlights.map((h) => (
          <li key={h}>{h.replaceAll("`", "")}</li>
        ))}
      </ul>
      <div className="row">
        {p.visibility !== "Private" && (
          <a className="primary" href={p.githubUrl}>
            <Github /> View repository
          </a>
        )}
        {p.liveUrl?.startsWith("https://") && (
          <a href={p.liveUrl}>
            Project website <ArrowUpRight />
          </a>
        )}
      </div>
    </>
  );
}
export function Work({
  projects,
  open,
}: {
  projects: ProjectItem[];
  open: (p: ProjectItem) => void;
}) {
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
          <small>Portfolio</small>
          <h2>
            Selected projects<span>.</span>
          </h2>
        </div>
        <label>
          Filter projects{" "}
          <select value={filter} onChange={(e) => set(e.target.value)}>
            {["Featured", ...PROJECT_CATEGORIES].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
      </div>
      <div className="grid" key={filter} ref={grid}>
        {filtered.map((p, i) => (
          <button
            key={p.id}
            className="card"
            data-reveal
            style={{ animationDelay: Math.min(i, 5) * 70 + "ms" }}
            onClick={() => open(p)}
          >
            <div className="art">
              <ProjectVisual project={p} />
              <span className="preview-action" aria-hidden="true">
                View project <ArrowUpRight />
              </span>
            </div>
            <div className="copy">
              <small>
                {p.visibility === "Private"
                  ? "Private project"
                  : p.categories[0]}
              </small>
              <h3>
                {p.title.split(" — ")[0]} <ArrowUpRight />
              </h3>
              <p>{p.subtitle}</p>
              <Tags items={p.technologies.slice(0, 4)} />
            </div>
          </button>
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
          View all projects ({projects.length})
        </button>
      )}
    </section>
  );
}
