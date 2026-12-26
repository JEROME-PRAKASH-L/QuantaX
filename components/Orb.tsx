"use client";

import { useEffect, useRef } from "react";
import styles from "./story.module.css";

// Project the same spherical grid at different longitudes. Bright curves
// travel above the surface while the back hemisphere recedes into shadow.
export default function Orb() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      t = 0,
      last = 0,
      visible = false,
      pitch = 0.3,
      targetPitch = 0.3,
      spin = 0,
      targetSpin = 0;
    const parent = canvas.closest("section")!;
    const tau = 2 * Math.PI;
    const radius = 159,
      center = 215;
    const dots: [number, number, number][] = [];
    for (let row = 1; row < 54; row++) {
      const lat = (Math.PI * row) / 54;
      const m = Math.round(110 * Math.sin(lat));
      for (let j = 0; j < m; j++) {
        const longitude = (tau * j) / m;
        dots.push([
          Math.sin(lat) * Math.cos(longitude),
          Math.cos(lat),
          Math.sin(lat) * Math.sin(longitude),
        ]);
      }
    }
    const color = ctx.createLinearGradient(90, 50, 360, 380);
    color.addColorStop(0, "#92fbff");
    color.addColorStop(0.47, "#457aff");
    color.addColorStop(1, "#b580ff");
    function draw(now: number) {
      if (!ctx) return;
      frame = 0;
      if (!visible) return;
      const dt = Math.min(0.06, (now - last) / 1000);
      if (!reduced.matches) {
        frame = requestAnimationFrame(draw);
        if (dt < 0.03) return;
        t += dt;
        spin += (targetSpin - spin) * 0.07;
        pitch += (targetPitch - pitch) * 0.07;
      }
      last = now;
      ctx.setTransform(2, 0, 0, 2, 0, 0);
      ctx.clearRect(0, 0, 430, 430);
      const c = Math.cos(t * 0.19 + spin),
        s = Math.sin(t * 0.19 + spin);
      const cp = Math.cos(pitch),
        sp = Math.sin(pitch);
      ctx.fillStyle = color;
      for (const [a, b, d] of dots) {
        const u = d * c - a * s;
        const x = a * c + d * s,
          y = b * cp - u * sp,
          z = b * sp + u * cp;
        const r = radius * (1 + z * 0.05),
          size = (z + 1) * 0.95 + 0.6;
        ctx.globalAlpha = z < 0 ? 0.12 : 0.93 - z * 0.5;
        ctx.fillRect(center + x * r, center + y * r, size, size);
      }
      ctx.globalAlpha = 1;
      ctx.strokeStyle = color;
      for (let i = 0; i < 3; i++) {
        ctx.save();
        ctx.translate(center, center);
        ctx.rotate(
          0.52 + i * 1.02 + spin * 0.28 + Math.sin(t * 0.22 + i) * 0.15,
        );
        const a = 191 + i * 6,
          b = 42 + i * 13 + pitch * 15;
        ctx.beginPath();
        ctx.ellipse(0, 0, a, b, 0, 0, tau);
        ctx.lineWidth = 0.85;
        ctx.globalAlpha = 0.42;
        ctx.stroke();
        ctx.globalAlpha = 1;
        const phi = t * (0.67 + i * 0.1) + 2 * i;
        ctx.beginPath();
        ctx.ellipse(0, 0, a, b, 0, phi - 0.36, phi);
        ctx.lineWidth = 1.7;
        ctx.stroke();
        ctx.fillStyle = "white";
        ctx.shadowBlur = 15;
        ctx.shadowColor = "#75cdff";
        ctx.beginPath();
        ctx.arc(a * Math.cos(phi), b * Math.sin(phi), 3, 0, tau);
        ctx.fill();
        ctx.restore();
      }
    }
    const request = () => {
      if (!frame && visible) frame = requestAnimationFrame(draw);
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      request();
    });
    io.observe(canvas);
    function aim(e: PointerEvent) {
      if (reduced.matches) return;
      const rect = canvas.getBoundingClientRect();
      targetSpin = (e.clientX - rect.left) / rect.width - 0.5;
      targetPitch = (e.clientY - rect.top) / rect.height - 0.3;
    }
    const reset = () => {
      targetSpin = 0;
      targetPitch = 0.3;
    };
    parent.addEventListener("pointermove", aim);
    parent.addEventListener("pointerleave", reset);
    reduced.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      parent.removeEventListener("pointermove", aim);
      parent.removeEventListener("pointerleave", reset);
      reduced.removeEventListener("change", request);
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className={styles.orb}
      width={860}
      height={860}
      aria-hidden="true"
    />
  );
}
