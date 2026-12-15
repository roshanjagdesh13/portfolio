import { useEffect, useRef } from "react";

export function useReveal<T extends HTMLElement>(
  selector: string,
  revision?: string,
) {
  const container = useRef<T>(null);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("arrived");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -32px 0px", threshold: 0.08 },
    );
    container.current
      ?.querySelectorAll(selector + ":not(.arrived)")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [revision, selector]);
  return container;
}
