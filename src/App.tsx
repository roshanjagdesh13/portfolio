import { useReveal } from "./hooks/useReveal";
import { TechIcon } from "./components/TechIcon";
import { memo, useState, useEffect, useRef, type PointerEvent } from "react";
import {
  Moon,
  Sun,
  Menu,
  X,
  ArrowUpRight,
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  CodeXml,
  Orbit,
} from "lucide-react";
import { PROFILE as me } from "./data/profile";
import { CURATED_PROJECTS, type ProjectItem } from "./data/projects";
import { TECHNICAL_INTERESTS } from "./data/interests";
import { useGitHubRepos } from "./hooks/useGitHubRepos";
import { ContactSection } from "./components/ContactSection";
import { RESEARCH_ITEMS } from "./components/ResearchSection";
import { SKILL_CARDS } from "./components/SkillsSection";
import { Work, Details, Modal } from "./components/Work";
const links = ["Home", "Projects", "Skills", "About", "Contact"];
function Header() {
  const [dark, toggle] = useState(() => {
    try {
      return localStorage.theme === "dark";
    } catch {
      return false;
    }
  });
  const [menu, show] = useState(false);
  const [active, set] = useState("Home");
  useEffect(() => {
    document.documentElement.classList.toggle("night", dark);
    try {
      localStorage.theme = dark ? "dark" : "light";
    } catch {
      /* Storage disabled */
    }
  }, [dark]);
  useEffect(() => {
    function update() {
      const current = links
        .filter(
          (l) =>
            (document.getElementById(l.toLowerCase())?.getBoundingClientRect()
              .top ?? Infinity) < 150,
        )
        .pop();
      set(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
          ? "Contact"
          : current || "Home",
      );
    }
    update();
    window.addEventListener("scroll", update);
    return () => window.removeEventListener("scroll", update);
  }, []);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") show(false);
      }}
    >
      <div className="scroll-progress" aria-hidden="true" />
      <div className="wrap bar">
        <a
          className="logo"
          href="#home"
          aria-label="RJ. Roshan Jagdesh home"
          onClick={() => show(false)}
        >
          RJ<span>.</span>
        </a>
        <nav className={menu ? "shown" : ""}>
          {links.map((l) => (
            <a
              key={l}
              aria-current={l === active ? "location" : undefined}
              href={"#" + l.toLowerCase()}
              onClick={() => show(false)}
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="row">
          <button
            className="theme"
            aria-label="Dark mode"
            aria-pressed={dark}
            onClick={() => toggle(!dark)}
          >
            {dark ? <Sun /> : <Moon />}
          </button>
          <a className="solid" href="#contact" onClick={() => show(false)}>
            Let's talk <ArrowUpRight />
          </a>
          <button
            className="menu"
            aria-label="Menu"
            aria-expanded={menu}
            onClick={() => show(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
const Hero = memo(function Hero() {
  const scene = useRef<HTMLDivElement>(null);
  const bounds = useRef<DOMRect>(null);
  function trackPointer(event: PointerEvent<HTMLElement>) {
    if (!bounds.current || !scene.current) return;
    const rect = bounds.current;
    scene.current.style.setProperty(
      "--parallax-x",
      ((event.clientX - rect.left) / rect.width - 0.5) * 36 + "px",
    );
    scene.current.style.setProperty(
      "--parallax-y",
      ((event.clientY - rect.top) / rect.height - 0.5) * 28 + "px",
    );
  }
  return (
    <section
      id="home"
      onPointerEnter={(event) => {
        if (
          event.pointerType === "mouse" &&
          !matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          bounds.current = event.currentTarget.getBoundingClientRect();
        }
      }}
      onPointerMove={trackPointer}
      onPointerLeave={() => {
        bounds.current = null;
        scene.current?.style.removeProperty("--parallax-x");
        scene.current?.style.removeProperty("--parallax-y");
      }}
    >
      <div className="intro">
        <small className="status">
          <i aria-hidden="true" /> {me.availability}
        </small>
        <h1>
          <span className="name-line">
            <span>Roshan</span>
          </span>
          <span className="name-line">
            <span>
              Jagdesh<span className="name-period">.</span>
            </span>
          </span>
        </h1>
        <strong>Software Developer</strong>
        <p>
          I'm a Computer Science student at FAST-NUCES Peshawar building
          full-stack applications and machine learning systems. I’m seeking
          internships and remote roles where I can contribute to meaningful
          software projects and grow as a developer.
        </p>
        <div className="row">
          <a className="primary" href="#projects">
            View projects <ArrowDown />
          </a>
          <a className="outline" download href={me.cvPath}>
            Download CV <Download />
          </a>
        </div>
        <div className="row socials">
          <a href={me.githubUrl} aria-label="GitHub">
            <Github />
          </a>
          <a href={me.linkedinUrl} aria-label="LinkedIn">
            <Linkedin />
          </a>
          <a href="#contact" aria-label="Contact me">
            <Mail />
          </a>
          <span />
          <MapPin />
          {me.location}
        </div>
      </div>
      <div className="portrait" ref={scene} aria-hidden="true">
        <div className="portrait-halo" />
        <div className="photo">
          <img
            fetchPriority="high"
            width="473"
            height="473"
            src={me.photoPath}
            alt=""
          />
        </div>
        <div className="orbit" />
        <div className="orbit second" />
        <b>
          <CodeXml />
        </b>
        <em>✦</em>
        <em>✦</em>
      </div>
    </section>
  );
});
function Count({ value }: { value: number }) {
  const [n, set] = useState(value);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let start = 0;
    function tick(t: number) {
      const f = Math.min(1, (t - start) / 800);
      set(Math.round(f * value));
      if (f < 1) frame = requestAnimationFrame(tick);
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        observer.disconnect();
        start = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    observer.observe(document.querySelector("#results")!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);
  return <>{n.toLocaleString("en-US")}</>;
}
export default function App() {
  const [modal, open] = useState<ProjectItem | "cv" | null>(null);
  const { autoProjects } = useGitHubRepos(me.githubUsername, CURATED_PROJECTS);
  const projects = [...CURATED_PROJECTS, ...autoProjects];
  const main = useReveal<HTMLElement>("[data-reveal]:not(.card)");
  return (
    <>
      <a href="#home" className="skip">
        Skip navigation
      </a>
      <Header />
      <main className="wrap" ref={main}>
        <Hero />
        <Work projects={projects} open={open} />
        <section id="skills">
          <small>Toolbox</small>
          <h2 data-reveal>
            Technical skills<span>.</span>
          </h2>
          <div className="skills">
            {SKILL_CARDS.map(({ title, items, icon: Icon }, i) => (
              <article
                className="skill"
                data-reveal
                key={title}
                style={{ animationDelay: (i % 3) * 90 + "ms" }}
              >
                <Icon />
                <h3>{title}</h3>
                <div className="tags">
                  {items.map((item) => (
                    <span key={item}>
                      <TechIcon name={item} />
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="split">
          <div data-reveal>
            <small>Background</small>
            <h2>
              About me<span>.</span>
            </h2>
            <p className="opportunity">
              I’m open to internships, remote software development roles, and
              collaboration on meaningful software projects.
            </p>
            {me.aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <button className="outline" onClick={() => open("cv")}>
              Preview CV <ArrowUpRight />
            </button>
          </div>
          <div>
            <h3>Education</h3>
            {me.education.map((ed) => (
              <article className="study" data-reveal key={ed.degree}>
                <small>{ed.duration}</small>
                <h3>{ed.degree}</h3>
                {ed.institution} · {ed.location}
                <p>{ed.detail}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="research">
          <small>Independent & academic work</small>
          <h2 data-reveal>
            Experience & research<span>.</span>
          </h2>
          <div id="results">
            {[
              [19020, "MAGIC telescope events"],
              [150, "Interactive WebXR cells"],
              [37, "Codeforces solutions"],
            ].map(([n, label]) => (
              <div key={label}>
                <h2>
                  <Count value={Number(n)} />
                </h2>
                {label}
              </div>
            ))}
          </div>
          <div className="split">
            <div>
              {RESEARCH_ITEMS.map(({ title, description, icon: Icon }) => (
                <article key={title} data-reveal>
                  <h3>
                    <Icon /> {title}
                  </h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
            <div>
              <h3>Explore by interest</h3>
              {TECHNICAL_INTERESTS.map((t) => (
                <details key={t.id} data-reveal>
                  <summary>{t.title}</summary>
                  <p>{t.description}</p>
                  {projects
                    .filter((p) => p.interests.includes(t.id))
                    .map((p) => (
                      <button
                        className="related"
                        key={p.id}
                        onClick={() => open(p)}
                      >
                        {p.title} <ArrowUpRight />
                      </button>
                    ))}
                </details>
              ))}
              <a className="outline" href="./universe.html">
                <Orbit /> Explore the interactive universe
              </a>
            </div>
          </div>
        </section>
        <ContactSection onOpenCv={() => open("cv")} />
      </main>
      <footer className="wrap bar">
        © {new Date().getFullYear()} {me.name}
        <a href="#home">Back to top ↑</a>
      </footer>
      {modal && (
        <Modal close={() => open(null)}>
          {modal === "cv" ? (
            <>
              <h2 id="detail">Curriculum vitae</h2>
              <a href={me.cvPath} target="_blank" rel="noreferrer">
                Open PDF ↗
              </a>{" "}
              ·{" "}
              <a download href={me.cvPath}>
                Download CV ↓
              </a>
              <iframe title="Roshan Jagdesh CV" src={me.cvPath} />
            </>
          ) : (
            <Details project={modal} />
          )}
        </Modal>
      )}
    </>
  );
}
