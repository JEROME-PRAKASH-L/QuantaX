"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import s from "./footer-wordmark.module.css";

export default function FooterWordmark() {
  const mark = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = mark.current!;
    const letters = Array.from(el.children) as HTMLElement[];
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let touchTimer = 0;
    let point: PointerEvent | null = null;

    function render() {
      frame = 0;
      if (!point || reduced.matches) return;
      const rect = el.getBoundingClientRect();
      const x = point.clientX - rect.left;
      const y = (point.clientY - rect.top) / rect.height;
      // Use the untransformed centers so the moving face can't affect the pointer.
      const centers = letters.map(
        (node) => node.offsetLeft + node.offsetWidth / 2,
      );
      el.style.setProperty("--light-y", y * 100 + "%");
      letters.forEach((node, i) => {
        const offset = x - centers[i];
        const distance = offset / (rect.width / letters.length);
        const weight = Math.exp(-distance * distance * 0.8);
        node.style.setProperty("--light-x", offset + "px");
        node.style.setProperty("--lift", -weight * 0.075 + "em");
        node.style.setProperty("--pitch", (0.5 - y) * weight * 26 + "deg");
        node.style.setProperty("--yaw", distance * weight * 16 + "deg");
      });
    }
    function follow(event: PointerEvent) {
      if (reduced.matches) return;
      window.clearTimeout(touchTimer);
      point = event;
      if (!frame) frame = requestAnimationFrame(render);
    }
    function reset() {
      point = null;
      el.style.removeProperty("--light-y");
      letters.forEach((node) => {
        for (const prop of ["--light-x", "--lift", "--pitch", "--yaw"]) {
          node.style.removeProperty(prop);
        }
      });
    }
    function leave(event: PointerEvent) {
      if (event.pointerType === "mouse") reset();
    }
    function release(event: PointerEvent) {
      if (event.pointerType !== "mouse")
        touchTimer = window.setTimeout(reset, 420);
    }
    el.addEventListener("pointerdown", follow);
    el.addEventListener("pointermove", follow);
    el.addEventListener("pointerleave", leave);
    el.addEventListener("pointercancel", reset);
    el.addEventListener("pointerup", release);
    reduced.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(touchTimer);
      el.removeEventListener("pointerdown", follow);
      el.removeEventListener("pointermove", follow);
      el.removeEventListener("pointerleave", leave);
      el.removeEventListener("pointercancel", reset);
      el.removeEventListener("pointerup", release);
      reduced.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={mark} className={s.word} role="img" aria-label="QuntaX">
      {Array.from("QuntaX", (letter, i) => (
        <span
          key={letter}
          aria-hidden="true"
          style={{ "--delay": -i * 0.56 + "s" } as CSSProperties}
        >
          <span>{letter}</span>
        </span>
      ))}
    </div>
  );
}
