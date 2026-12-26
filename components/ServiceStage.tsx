"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import styles from "./services.module.css";

// Keep every model server-renderable, with only the shared lighting and tilt interactive.
export default function ServiceStage({ color, children }: { color: string; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = stage.current!;
    const card = element.closest("a");
    const host: HTMLElement = card ?? element;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      delete host.dataset.tracking;
      host.style.removeProperty("--sx");
      host.style.removeProperty("--sy");
    };
    let pointerX = 0, pointerY = 0;
    const update = () => {
      frame = 0;
      const rect = host.getBoundingClientRect();
      const unit = (v: number) => Math.min(1, Math.max(0, v)).toFixed(3);
      host.style.setProperty("--sx", unit((pointerX - rect.left) / rect.width));
      host.style.setProperty("--sy", unit((pointerY - rect.top) / rect.height));
      host.dataset.tracking = "";
    };
    const tilt = (event: PointerEvent) => {
      if (event.pointerType === "touch" || motion.matches) return;
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      element.style.setProperty("--running", entry.isIntersecting ? "running" : "paused");
      // Reveal once. Cards remain visible without JS or for keyboard focus.
      if (entry.isIntersecting && card && !motion.matches) card.dataset.entered = "";
      if (!entry.isIntersecting) reset();
    });
    observer.observe(host);
    host.addEventListener("pointerenter", tilt);
    host.addEventListener("pointermove", tilt);
    host.addEventListener("pointerleave", reset);
    host.addEventListener("pointercancel", reset);
    motion.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      reset();
      host.removeEventListener("pointerenter", tilt);
      host.removeEventListener("pointermove", tilt);
      host.removeEventListener("pointerleave", reset);
      host.removeEventListener("pointercancel", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return (
    <div ref={stage} aria-hidden="true" className={styles.stage} style={{ "--hue": color } as CSSProperties}>
      <div className={styles.tilt}>
        <div className={styles.float}>{children}</div>
      </div>
    </div>
  );
}
