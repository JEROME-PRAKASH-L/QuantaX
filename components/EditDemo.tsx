"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw } from "lucide-react";
import s from "./edit-demo.module.css";

const palettes = {
  Original: ["#20334d", "#e1b298", "#fff3cb", "#615b6c", "#343952", "#151e32"],
  Neon: ["#180944", "#ff487e", "#ffdf89", "#81338b", "#39136a", "#0a0c30"],
  Arctic: ["#09184e", "#31ceea", "#deffff", "#3376a1", "#12366c", "#06142f"],
};
type Look = keyof typeof palettes;
const shots = ["Dusk", "Drift", "Afterglow"];
const shotAt = (time: number) => Math.min(2, Math.floor(time / 4));

// Continuous camera motion across three shots. Each frame is a function of
// time so scrubbing backward renders exactly the same scene as playback.
function paint(canvas: HTMLCanvasElement, time: number, look: Look) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const [night, sky, sun, ...ridge] = palettes[look];
  const w = canvas.width,
    h = canvas.height,
    shot = shotAt(time);
  const phase = time / 4 - shot;
  const horizon = h * [0.63, 0.54, 0.65][shot];
  const cx = w / 2 + h * (phase - 0.5) * [0.29, -0.18, 0.09][shot];
  const cy = h * [0.44, 0.33, 0.43][shot] - phase * h * 0.05;
  const radius = h * [0.17, 0.105, 0.21][shot];
  const bg = ctx.createLinearGradient(0, 0, 0, horizon);
  bg.addColorStop(0, night);
  bg.addColorStop(1, sky);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, w, h);
  for (let i = 0; i < 95; i++) {
    ctx.globalAlpha = 0.48 + 0.32 * Math.sin(i + time * 2);
    ctx.fillStyle = sun;
    ctx.fillRect(((i * 0.618034) % 1) * w, (i * i * 13.42) % (h * 0.42), 2, 2);
  }
  ctx.globalAlpha = 1;
  const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius * 2.5);
  halo.addColorStop(0, sun);
  halo.addColorStop(1, sun + "00");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.arc(cx, cy, radius, 0, Math.PI * 2);
  ctx.fill();
  ridge.forEach((color, i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, h);
    for (let x = 0; x < w + 4; x += 3) {
      const t = x / h + time * 0.024 * (i + 1) ** 2 + shot * 4;
      const peak =
        Math.sin(7 * t) +
        0.35 * Math.sin(24 * t) +
        0.12 * Math.sin(69 * t) +
        0.06 * Math.cos(139 * t);
      const valley = Math.min(1, (Math.abs(x - cx) / h) * 1.7);
      ctx.lineTo(
        x,
        horizon + h * (0.065 * i - 0.095 - 0.22 * valley + 0.065 * peak),
      );
    }
    ctx.lineTo(w, h);
    ctx.fill();
  });
  const lake = ctx.createLinearGradient(0, horizon, 0, h);
  lake.addColorStop(0, ridge[1]);
  lake.addColorStop(1, night);
  ctx.fillStyle = lake;
  ctx.fillRect(0, horizon, w, h - horizon);
  for (let i = 0; i < 200; i++) {
    const z = i / 200,
      y = horizon + (h - horizon) * z * z;
    const x = cx + h * 0.05 * Math.sin(i * 17 + time * 2) * (1 + z);
    const length =
      h * (0.02 + 0.17 * (1 + Math.sin(i * 13 - time * 3))) * (0.3 + z);
    ctx.fillStyle = i % 3 ? sky : sun;
    ctx.globalAlpha = 0.65 * (1 - z);
    ctx.fillRect(x - length / 2, y, length, 1 + z * 2);
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "600 29px sans-serif";
  ctx.globalAlpha = Math.min(1, 0.3 + phase * 6);
  ctx.shadowColor = night;
  ctx.shadowBlur = 9;
  ctx.fillText(
    shots[shot].toUpperCase().split("").join("  "),
    w / 2,
    h * (0.85 + 0.035 * Math.exp(-phase * 12)),
  );
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
}
export default function EditDemo() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [look, grade] = useState<Look>("Neon");
  const [vertical, crop] = useState(false);
  const [time, seek] = useState(0);
  const [playing, play] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    play(!motion.matches);
    const stopMotion = () => {
      if (motion.matches) play(false);
    };
    motion.addEventListener("change", stopMotion);
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(canvas.current!);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stopMotion);
    };
  }, []);
  useEffect(() => {
    if (!playing || !visible) return;
    let last = performance.now(),
      id = 0;
    function tick(now: number) {
      if (now - last >= 32) {
        const dt = Math.min(100, now - last) / 1000;
        seek((t) => (t + dt) % 12);
        last = now;
      }
      id = requestAnimationFrame(tick);
    }
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [playing, visible]);
  useEffect(() => paint(canvas.current!, time, look), [time, look, vertical]);
  return (
    <section
      id="edit"
      className={s.demo}
      aria-label="Interactive video editing demo"
    >
      <div className={s.studio}>
        <div className={s.viewer}>
          <canvas
            ref={canvas}
            width={vertical ? 405 : 1280}
            height={720}
            aria-label="Animated mountain sunset reflected on a lake"
          />
        </div>
        <div className={s.cuts} role="group" aria-label="Jump to shot">
          {shots.map((shot, i) => (
            <button
              key={shot}
              aria-current={shotAt(time) === i ? "step" : undefined}
              onClick={() => seek(i * 4)}
            >
              {shot}
              <span
                style={{ scale: Math.max(0, Math.min(1, time / 4 - i)) + " 1" }}
              />
            </button>
          ))}
        </div>
      </div>
      <div className={s.tools}>
        <p className="eyebrow">Interactive preview</p>
        <h2>Try the edit.</h2>
        <p>
          Scrub through three shots. Change the color grade or reframe the scene
          for a vertical reel.
        </p>
        <div className={s.group} role="group" aria-label="Color grade">
          {(Object.keys(palettes) as Look[]).map((key) => (
            <button
              key={key}
              aria-pressed={look === key}
              onClick={() => grade(key)}
            >
              {key}
            </button>
          ))}
        </div>
        <div className={s.group} role="group" aria-label="Frame format">
          <button aria-pressed={!vertical} onClick={() => crop(false)}>
            16:9 Landscape
          </button>
          <button aria-pressed={vertical} onClick={() => crop(true)}>
            9:16 Reel
          </button>
        </div>
        <div className={s.controls}>
          <button
            aria-label={playing ? "Pause preview" : "Play preview"}
            onClick={() => play(!playing)}
          >
            {playing ? <Pause /> : <Play />}
          </button>
          <button
            aria-label="Restart preview"
            onClick={() => {
              seek(0);
              play(true);
            }}
          >
            <RotateCcw />
          </button>
          <span>{time.toFixed(1)} / 12.0 s</span>
        </div>
        <input
          aria-label="Preview position in seconds"
          type="range"
          min="0"
          max="12"
          step=".01"
          aria-valuetext={
            shots[shotAt(time)] + ", " + time.toFixed(2) + " seconds"
          }
          value={time}
          onChange={(e) => {
            play(false);
            seek(e.target.valueAsNumber);
          }}
        />
      </div>
    </section>
  );
}
