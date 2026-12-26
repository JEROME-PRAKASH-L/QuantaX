"use client";
import { useState, useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
const items = [
  "Home",
  "About",
  "Services",
  "Projects",
  "Our Process",
  "Contact",
];
const key = (s: string) => s.toLowerCase().replace("our ", "");
export default function Header() {
  const [open, set] = useState(false),
    [active, select] = useState("");
  const path = usePathname();
  const progress = useRef<HTMLDivElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const dismiss = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) set(false);
    };
    if (open) document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let smooth: Lenis | null = null;
    const syncMotion = () => {
      smooth?.destroy();
      smooth = motion.matches
        ? null
        : new Lenis({
            autoRaf: true,
            anchors: { offset: -85 },
            syncTouch: false,
          });
    };
    syncMotion();
    motion.addEventListener("change", syncMotion);

    function scroll() {
      const percent = Math.min(
        1,
        Math.max(
          0,
          scrollY /
            Math.max(1, document.documentElement.scrollHeight - innerHeight),
        ),
      );
      if (progress.current)
        progress.current.style.transform = "scaleX(" + percent + ")";
      const sections = items
        .map(key)
        .filter(
          (id) =>
            (document.getElementById(id)?.getBoundingClientRect().top ??
              Infinity) <
            innerHeight * 0.4,
        );
      select(sections.at(-1) || path.split("/")[1]);
    }
    function close(e: KeyboardEvent) {
      if (e.key === "Escape") set(false);
    }
    function move(e: PointerEvent) {
      if (motion.matches || e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const cursor = document.querySelector<HTMLElement>(".cursor")!;
      cursor.style.transform =
        "translate(" + e.clientX + "px," + e.clientY + "px)";
      const link = (e.target as Element).closest<HTMLElement>(".primary");
      if (link) {
        const r = link.getBoundingClientRect();
        link.style.translate =
          (e.clientX - r.left - r.width / 2) * 0.08 +
          "px " +
          (e.clientY - r.top - r.height / 2) * 0.14 +
          "px";
        link.onpointerleave = () => (link.style.translate = "");
      }
    }
    scroll();
    addEventListener("scroll", scroll);
    addEventListener("keydown", close);
    addEventListener("pointermove", move);
    return () => {
      smooth?.destroy();
      motion.removeEventListener("change", syncMotion);
      removeEventListener("scroll", scroll);
      removeEventListener("keydown", close);
      removeEventListener("pointermove", move);
    };
  }, [path]);
  return (
    <>
      <div id="top" />
      <i className="cursor" />
      <div ref={progress} className="scrollProgress" aria-hidden="true" />
      <header className="shell" ref={header}>
        <Link className="brand" onClick={() => set(false)} href="/#home">
          Qunta<span>X</span>
        </Link>
        <nav className={open ? "open" : ""}>
          {items.map((i) => (
            <Link
              key={i}
              aria-current={active === key(i) ? "location" : undefined}
              href={"/#" + key(i)}
              onClick={() => set(false)}
            >
              {i}
            </Link>
          ))}
        </nav>
        <Link href="/#contact" onClick={() => set(false)} className="start">
          Start a Project <ArrowUpRight size={17} />
        </Link>
        <button
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
    </>
  );
}
