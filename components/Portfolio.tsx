"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from "lucide-react";
import { useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { projects } from "@/lib/projects";
import ProjectDevice from "./ProjectDevice";
import styles from "./portfolio.module.css";

const categories = ["All", ...new Set(projects.map((project) => project.category))];
const accents: Record<string, string> = {
  forma: "#ecc18c", stride: "#c2ed89", mono: "#ff986e", luma: "#b2a4ff", relay: "#7bdeea",
};
const number = (index: number) => String(index).padStart(2, "0");
const accent = (slug: string) => ({ "--accent": accents[slug] ?? "#84b7ff" }) as CSSProperties;

export default function Portfolio() {
  const [category, setCategory] = useState("All");
  const [active, setActive] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const shown = projects.filter((project) => category === "All" || category === project.category);
  const multiple = shown.length > 1;

  function goTo(index: number) {
    const rail = track.current;
    if (!rail) return;
    const next = (index + shown.length) % shown.length;
    const card = rail.children[next] as HTMLElement;
    // Skip intermediate cards when jumping directly or wrapping at either end.
    const animate = Math.abs(card.offsetLeft - rail.scrollLeft) <= rail.clientWidth + 20
      && !matchMedia("(prefers-reduced-motion: reduce)").matches;
    rail.scrollTo({ left: card.offsetLeft, behavior: animate ? "smooth" : "instant" });
  }

  function finishDrag(event: PointerEvent<HTMLDivElement>) {
    const gesture = drag.current;
    drag.current = null;
    if (!gesture?.moved) return;
    const rail = event.currentTarget;
    const delta = gesture.left - rail.scrollLeft;
    const cardWidth = (rail.children[1] as HTMLElement).offsetLeft;
    const start = Math.round(gesture.left / cardWidth);
    const direction = Math.abs(delta) > cardWidth * 0.12 ? -Math.sign(delta) : 0;
    // Re-enabling snap can change scrollLeft immediately in Chromium.
    delete rail.dataset.dragging;
    goTo(Math.min(shown.length - 1, Math.max(0, start + direction)));
  }

  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="shell">
        <div className={styles.heading}>
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title" id="projects-title">Built by QuntaX.</h2>
          </div>
          {multiple && (
            <div className={styles.controls}>
              <button type="button" aria-label="Previous project" onClick={() => goTo(active - 1)}><ArrowLeft /></button>
              <button type="button" aria-label="Next project" onClick={() => goTo(active + 1)}><ArrowRight /></button>
            </div>
          )}
        </div>
        <div className={styles.filters} role="group" aria-label="Project category">
          {categories.map((name) => (
            <button key={name} type="button" aria-pressed={category === name} onClick={() => {
              if (name === category) return;
              setCategory(name);
              setActive(0);
            }}>{name}</button>
          ))}
        </div>
        <div
          key={category}
          role="region"
          aria-label="Project showcase"
          aria-roledescription="carousel"
          className={styles.track}
          ref={track}
          tabIndex={multiple ? 0 : undefined}
          onScroll={({ currentTarget: rail }) => {
            if (!multiple) return;
            const width = (rail.children[1] as HTMLElement).offsetLeft;
            if (width) setActive(Math.max(0, Math.min(shown.length - 1, Math.round(rail.scrollLeft / width))));
          }}
          onKeyDown={(event) => {
            if (!multiple || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
            event.preventDefault();
            event.currentTarget.focus({ preventScroll: true });
            if (event.key === "Home") goTo(0);
            else if (event.key === "End") goTo(shown.length - 1);
            else goTo(active + (event.key === "ArrowLeft" ? -1 : 1));
          }}
          onDragStart={(event) => {
            if ((event.target as Element).closest("[data-project]")) event.preventDefault();
          }}
          onPointerDown={(event) => {
            if (!multiple || event.pointerType !== "mouse" || event.button !== 0
                || !(event.target as Element).closest("[data-project]")) return;
            drag.current = { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false };
          }}
          onPointerMove={(event) => {
            const rail = event.currentTarget;
            const gesture = drag.current;
            if (!gesture || !event.buttons) return;
            const dx = event.clientX - gesture.x;
            // Wait until the pointer actually moves so ordinary clicks still open the demo.
            if (!gesture.moved && Math.abs(dx) < 6) return;
            if (!gesture.moved) {
              rail.setPointerCapture(event.pointerId);
              gesture.moved = true;
              rail.dataset.dragging = "true";
            }
            rail.scrollLeft = gesture.left - dx;
          }}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={() => { if (!drag.current?.moved) drag.current = null; }}
        >
          {shown.map((project, index) => (
            <article
              className={styles.card}
              key={project.slug}
              aria-label={`${index + 1} of ${shown.length}: ${project.title}`}
              style={accent(project.slug)}
              inert={active !== index}
            >
              <div className={styles.copy}>
                <span className={styles.label}>Concept project · {project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul className={styles.tags}>
                  {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <div className={styles.actions}>
                  <Link href={`/projects/${project.slug}`} aria-label={`Case study: ${project.title}`}>Case study <ArrowUpRight size={17} /></Link>
                  <Link href={`/projects/${project.slug}/preview`} aria-label={`Live preview: ${project.title}`}><Play size={14} /> Live preview</Link>
                </div>
              </div>
              <ProjectDevice project={project} />
            </article>
          ))}
        </div>
        <div className={multiple ? styles.progress : "sr-only"}>
          {multiple && (
            <div role="group" aria-label="Jump to project" className={styles.index}>
              {shown.map((project, index) => (
                <button type="button" key={project.slug} style={accent(project.slug)}
                  aria-label={`Show ${project.title}`} aria-pressed={active === index} onClick={() => goTo(index)}>
                  <span>{number(index + 1)}</span>
                  <strong>{project.title}</strong>
                </button>
              ))}
            </div>
          )}
          <span aria-live="polite" aria-atomic="true" className="sr-only">
            {shown[active]?.title}, project {number(active + 1)} / {number(shown.length)}
          </span>
        </div>
      </div>
    </section>
  );
}
