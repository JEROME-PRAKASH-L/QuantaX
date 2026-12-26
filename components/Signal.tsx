"use client";

import { useEffect, useRef } from "react";

// Each stage changes the ribbon's width, twist, height and orientation.
const profiles = [
  [0.39, 1, 0.14, 0.3],
  [0.29, 2, 0.48, 0.58],
  [0.44, 3, 0.24, 0.12],
  [0.36, 4, 0.36, 0.29],
  [0.31, 5, 0.18, 0.66],
  [0.34, 2, 0.6, -0.09],
  [0.46, 3, 0.31, -0.39],
];
const tau = Math.PI * 2;

export function Signal({ stage }: { stage: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef(stage);

  useEffect(() => {
    target.current = stage;
    // Reduced motion still needs one fresh frame when the user selects a stage.
    ref.current?.dispatchEvent(new Event("stagechange"));
  }, [stage]);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false,
      frame = 0,
      elapsed = 0,
      last = 0;
    let width = 0,
      height = 0,
      tilt = 0,
      turn = 0,
      x = 0,
      y = 0;
    let current = target.current;
    const render = (now: number) => {
      frame = 0;
      if (!visible || !width || !height) return;
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (reduced.matches) {
        current = target.current;
        tilt = turn = 0;
      } else {
        elapsed += dt;
        const ease = 1 - Math.exp(-6 * dt);
        current += (target.current - current) * ease;
        tilt += (y - tilt) * ease;
        turn += (x - turn) * ease;
      }
      const index = Math.floor(current);
      const a = profiles[index],
        b = profiles[index + 1] ?? a;
      const mix = current - index;
      const size = Math.min(height * 0.323, width * 0.3);
      const radius = a[0] + mix * (b[0] - a[0]);
      const angle = -0.38 + elapsed * 0.21 + current * 0.58 + turn;
      const pitch =
        a[3] + mix * (b[3] - a[3]) + tilt + Math.sin(elapsed * 0.7) * 0.18;
      const cs = Math.cos(angle),
        sn = Math.sin(angle);
      const cp = Math.cos(pitch),
        sp = Math.sin(pitch);
      const gradient = ctx.createLinearGradient(
        width * 0.2,
        height * 0.18,
        width * 0.8,
        height * 0.82,
      );
      gradient.addColorStop(0, "#66faff");
      gradient.addColorStop(0.38, "#317aff");
      gradient.addColorStop(0.63, "#654bff");
      gradient.addColorStop(1, "#e089ff");
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";
      ctx.strokeStyle = gradient;
      // Blend the two spatial waves, not the winding count, to keep loops closed.
      const count = 128;
      const slices = Array.from({ length: count }, (_, j) => {
        const t = (tau * j) / count;
        const waveA = a[1] * t + elapsed * 0.57,
          waveB = b[1] * t + elapsed * 0.57;
        const z =
          a[2] * Math.sin(waveA) * (1 - mix) + b[2] * Math.sin(waveB) * mix;
        const phase = 2 * t + z * 4 + elapsed * 0.45;
        return {
          x: Math.cos(t),
          y: Math.sin(t),
          z,
          cos: Math.cos(phase),
          sin: Math.sin(phase),
        };
      });
      const strands = 48;
      for (let k = 0; k < strands; k++) {
        const t = (tau * k) / strands;
        const dx = Math.cos(t) * radius,
          dy = Math.sin(t) * 0.13;
        ctx.globalAlpha = 0.46 + 0.28 * Math.cos(t - elapsed * 1.3);
        ctx.lineWidth = k % 12 === 0 ? 1.4 : 0.8;
        ctx.beginPath();
        for (const slice of slices) {
          const r = 0.94 + slice.cos * dx - slice.sin * dy;
          const z = slice.z + slice.sin * dx + slice.cos * dy;
          const u = slice.x * r,
            v = slice.y * r * cp - z * sp;
          const scale = size / (1 - (slice.y * r * sp + z * cp) * 0.24);
          ctx.lineTo(
            width / 2 + scale * (cs * u - sn * v),
            height / 2 + scale * (cs * v + sn * u),
          );
        }
        ctx.closePath();
        ctx.stroke();
      }
      if (!reduced.matches) frame = requestAnimationFrame(render);
    };
    const queue = () => {
      if (!frame && visible) frame = requestAnimationFrame(render);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      queue();
    });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      queue();
    });
    const move = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      x = e.offsetX / width - 0.5;
      y = e.offsetY / height - 0.5;
    };
    const reset = () => {
      x = y = 0;
    };
    resize.observe(canvas);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    canvas.addEventListener("stagechange", queue);
    reduced.addEventListener("change", queue);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      observer.disconnect();
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
      canvas.removeEventListener("stagechange", queue);
      reduced.removeEventListener("change", queue);
    };
  }, []);
  return <canvas aria-hidden="true" ref={ref} />;
}
