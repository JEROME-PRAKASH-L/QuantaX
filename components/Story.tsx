"use client";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import Approach from "./Approach";
import Orb from "./Orb";
import styles from "./story.module.css";
import { ArrowRight, ArrowLeft, ArrowUp, ArrowDown } from "lucide-react";
import stack from "@/lib/stack.json";
import { services } from "@/lib/services";
import { projects } from "@/lib/projects";
import { Signal } from "./Signal";
import s from "./journey.module.css";

const stages = [
  ["Discovery", "We interview your team and map where users get stuck."],
  [
    "Strategy",
    "Together we choose the first release, set a budget and agree on success metrics.",
  ],
  [
    "UI/UX Design",
    "We test a clickable prototype with the people who will use it.",
  ],
  [
    "Development",
    "We build in short iterations and share working demos for feedback.",
  ],
  [
    "Testing",
    "We check accessibility, performance and critical user journeys across devices.",
  ],
  [
    "Deployment",
    "We migrate data, release the product and monitor the rollout.",
  ],
  [
    "Support & Growth",
    "We track usage, fix issues and plan improvements with your team.",
  ],
];
export function About() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>(".section-title").forEach((el) => {
        gsap.from(el, {
          y: 35,
          opacity: 0.12,
          rotationX: -15,
          duration: 0.68,
          scrollTrigger: { trigger: el, start: "top 97%" },
        });
      });
      gsap.from(".stat", {
        innerText: 0,
        snap: { innerText: 1 },
        duration: 1,
        scrollTrigger: { trigger: ".stats" },
      });
    });
    return () => media.revert();
  }, []);
  return (
    <section id="about" className={`shell section ${styles.about}`}>
      <Orb />
      <p className="eyebrow">About QuntaX</p>
      <h2 className="section-title">
        Turning Complexity
        <br />
        Into <em>Possibility.</em>
      </h2>
      <div className="columns">
        <div>
          <h3>Our mission</h3>At QuntaX, we combine creativity, engineering, and
          emerging technologies to build digital products that solve everyday
          problems.
        </div>
        <div>
          <h3>Our vision</h3>Give growing teams access to the same quality of
          software as the largest companies in their industry.
        </div>
        <div>
          <h3>Our values</h3>We share progress early, explain trade-offs in
          plain language and take responsibility for what we ship.
        </div>
      </div>
      <div className="columns stats">
        {[
          [services.length, "Services", "#services"],
          [projects.length, "Concept projects", "#projects"],
          [stack.length, "Core technologies", "#stack"],
        ].map(([n, s, url]) => (
          <a href={String(url)} key={s}>
            <b className="stat">{n}</b>
            {s} <ArrowRight size={16} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
const quotes = [
  [
    "We used to reconcile orders across three spreadsheets. Now the whole team works from one screen.",
    "Maya Chen",
    "Fieldwork",
  ],
  [
    "The prototype helped us spot a confusing step in checkout before we wrote a line of code.",
    "Leo Kim",
    "Forma",
  ],
  [
    "Each Friday we could try the latest build and decide what mattered most for the next release.",
    "Ava Ellis",
    "Northline",
  ],
];
function Process() {
  const [active, select] = useState(0);
  const rail = useRef<HTMLOListElement>(null);
  const display = useRef<HTMLDivElement>(null);

  // Ease the focus point down the page to keep the first and final stages
  // beside the sculpture at the two ends of its sticky range.
  const marker = (i: number) =>
    window.innerWidth > 760 || window.innerHeight <= 545
      ? Math.min(218, Math.max(195, window.innerHeight * 0.25)) +
        i * Math.min(46, window.innerHeight * 0.052)
      : 80 + display.current!.offsetHeight + 60;

  useEffect(() => {
    const list = rail.current!;
    const sync = () => {
      const bounds = list.getBoundingClientRect();
      if (bounds.bottom < 0 || bounds.top > window.innerHeight) return;
      const rows = Array.from(list.children) as HTMLElement[];
      const next = rows.findIndex(
        (row, i) => bounds.top + row.offsetTop + row.offsetHeight > marker(i),
      );
      select(next < 0 ? rows.length - 1 : next);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    const size = new ResizeObserver(sync);
    size.observe(list);
    size.observe(display.current!);
    return () => {
      window.removeEventListener("scroll", sync);
      size.disconnect();
    };
  }, []);

  function goTo(i: number) {
    const rect = rail.current!.children[i].getBoundingClientRect();
    window.scrollBy({
      top: rect.top + rect.height / 2 - marker(i),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }

  return (
    <section
      id="process"
      className={`section shell ${s.process}`}
      aria-labelledby="process-heading"
    >
      <div className={s.panel}>
        <div className={s.heading}>
          <p className="eyebrow">Our process</p>
          <h2 id="process-heading" className="section-title">
            From Vision
            <br />
            to Reality.
          </h2>
        </div>
        <div className={s.display} ref={display}>
          <Signal stage={active} />
          <div className={s.caption}>
            <span>0{active + 1} / 07</span>
            <strong aria-live="polite">{stages[active][0]}</strong>
            <button
              aria-label="Previous stage"
              disabled={active === 0}
              onClick={() => goTo(active - 1)}
            >
              <ArrowUp size={18} />
            </button>
            <button
              aria-label="Next stage"
              disabled={active === stages.length - 1}
              onClick={() => goTo(active + 1)}
            >
              <ArrowDown size={18} />
            </button>
          </div>
        </div>
      </div>
      <ol className={s.rail} ref={rail}>
        {stages.map(([title, body], i) => (
          <li key={title} className={i <= active ? s.lit : undefined}>
            <button
              aria-current={active === i ? "step" : undefined}
              onClick={() => goTo(i)}
            >
              <span className={s.number}>0{i + 1}</span>
              <span className={s.stageTitle}>{title}</span>
              <span className={s.description}>{body}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Journey() {
  const reduced = useReducedMotion();
  const swipe = useRef(0);
  const [index, choose] = useState(0),
    [tech, focus] = useState(0);
  const [quote, name, company] = quotes[index];
  const angle = tech < 6 ? tech * 60 : (tech - 6) * 45;
  return (
    <>
      <Process />
      <section id="stack" className="section shell split">
        <div>
          <p className="eyebrow">Technology universe</p>
          <h2 className="section-title">Our stack.</h2>
          <div className={s.tech} aria-live="polite">
            <h3 key={tech}>{stack[tech][0]}</h3>
            {stack[tech][2]}
          </div>
        </div>
        <div className="orbit">
          <div className="universe">
            <div className="core" />
            <div
              aria-hidden="true"
              className={s.beam}
              key={tech}
              style={{ width: tech < 6 ? "25%" : "44%", rotate: angle + "deg" }}
            />
            {stack.map(([name, path], i) => {
              const a = 2 * Math.PI * (i < 6 ? i / 6 : (i - 6) / 8),
                r = i < 6 ? 25 : 44;
              return (
                <button
                  key={name}
                  aria-label={name}
                  aria-pressed={i === tech}
                  onPointerEnter={() => focus(i)}
                  onFocus={() => focus(i)}
                  onClick={() => focus(i)}
                  style={{
                    left: (50 + r * Math.cos(a)).toFixed(3) + "%",
                    top: (50 + r * Math.sin(a)).toFixed(3) + "%",
                  }}
                >
                  {path ? (
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d={path} />
                    </svg>
                  ) : (
                    name
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>
      <Approach />
      <section
        className={`section shell quotes ${styles.quotes}`}
        aria-roledescription="carousel"
        aria-label="Sample testimonials"
        onTouchStart={(e) => (swipe.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - swipe.current;
          if (Math.abs(dx) > 65) choose((i) => (i + (dx > 0 ? 2 : 1)) % 3);
        }}
      >
        <p className="eyebrow">Testimonials · Sample content</p>
        <motion.div
          key={index}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          aria-live="polite"
        >
          <span>★★★★★</span>
          <blockquote>“{quote}”</blockquote>
          <b>{name}</b> · {company}
        </motion.div>
        <button
          aria-label="Previous testimonial"
          onClick={() => choose((index + 2) % 3)}
        >
          <ArrowLeft />
        </button>
        <button
          aria-label="Next testimonial"
          onClick={() => choose((index + 1) % 3)}
        >
          <ArrowRight />
        </button>
      </section>
    </>
  );
}
