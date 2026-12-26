"use client";
import { useRef, useEffect } from "react";
import styles from "./hero.module.css";

const hues = [
  ["#447aff", "#96edff", "#7952ff"],
  ["#14bbde", "#d7ffff", "#17ffbd"],
  ["#f46ba8", "#ffd394", "#ff5764"],
];

// A field of flowing, layered light paths. Use a single canvas and move the
// two control points instead of animating dozens of filtered DOM elements.
export default function Trails({
  active,
  finish,
}: {
  active: boolean;
  finish: number;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const phase = useRef(0);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const [a, b, c] = hues[finish];
    let width = 0,
      height = 0,
      request = 0,
      previous = 0,
      aim = 0,
      shift = 0;
    let gradient: CanvasGradient;
    function draw() {
      if (!ctx || !width) return;
      ctx.clearRect(0, 0, width, height);
      const t = phase.current;
      const mobile = width <= 760;
      const center = mobile ? 0.73 : 0.62;
      const intensity = mobile ? 0.52 : 1;
      const pulse = Math.sin(t * 0.7);
      const layers = mobile ? 24 : 40;
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < layers; i++) {
        const r = i / layers - 0.5;
        const wave = Math.cos(t * 0.55 + r * 4);
        ctx.beginPath();
        ctx.moveTo(-12, height * (center + 0.18 + r * 0.18));
        ctx.bezierCurveTo(
          width * 0.38,
          height * (center + 0.41 + 0.14 * pulse - r * 0.34),
          width * (0.54 + shift * 0.05),
          height *
            (center +
              intensity * (0.06 + wave * 0.12 + shift * 0.12 + r * 0.51)),
          width + 12,
          height * (center + intensity * (r * 0.44 - 0.28 + 0.055 * pulse)),
        );
        ctx.lineWidth = i % 11 === 0 ? 1.1 : 0.65;
        ctx.strokeStyle = gradient;
        ctx.globalAlpha =
          (i % 11 === 0 ? 0.6 : 0.28) * (0.44 + 0.56 * Math.cos(2.7 * r));
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const scale = Math.min(devicePixelRatio, 1.5);
      canvas.width = width * scale;
      canvas.height = height * scale;
      ctx!.scale(scale, scale);
      gradient = ctx!.createLinearGradient(0, 0, width, 0);
      gradient.addColorStop(0, a + "00");
      gradient.addColorStop(0.24, a + "1e");
      gradient.addColorStop(0.55, a + "af");
      gradient.addColorStop(0.72, b);
      gradient.addColorStop(1, c + "80");
      draw();
    }
    function frame(now: number) {
      if (now - previous >= 32) {
        phase.current += Math.min(60, now - previous) * 0.001;
        shift += (aim - shift) * 0.07;
        previous = now;
        draw();
      }
      request = requestAnimationFrame(frame);
    }
    function move(e: PointerEvent) {
      aim = e.clientY / innerHeight - 0.5;
    }
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    if (active) {
      request = requestAnimationFrame(frame);
      window.addEventListener("pointermove", move);
    }
    return () => {
      observer.disconnect();
      cancelAnimationFrame(request);
      window.removeEventListener("pointermove", move);
    };
  }, [active, finish]);
  return <canvas aria-hidden="true" className={styles.trails} ref={ref} />;
}
