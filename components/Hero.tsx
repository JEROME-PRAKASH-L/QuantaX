"use client";
import dynamic from "next/dynamic";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowRight,
  Pause,
  Play,
  MoveHorizontal,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Trails from "./Trails";
import styles from "./hero.module.css";

const Crystal = dynamic(() => import("./Crystal"), { ssr: false });
const finishes = ["Chrome", "Hologram", "Stardust"];

export default function Hero() {
  const [visible, show] = useState(true);
  const [gl, enable] = useState(false);
  const [loaded, ready] = useState(false);
  const [still, pause] = useState(false);
  const [finish, setFinish] = useState(0);
  const control = useRef({ turn: 0, velocity: 0, held: false });
  const gesture = useRef({ x: 0, start: 0, when: 0, moved: false });

  useEffect(() => {
    const pref = matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotion = () => pause(pref.matches);
    pref.addEventListener("change", updateMotion);
    updateMotion();
    enable(!!document.createElement("canvas").getContext("webgl2"));
    const observer = new IntersectionObserver(([e]) => show(e.isIntersecting));
    observer.observe(document.getElementById("home")!);
    return () => {
      observer.disconnect();
      pref.removeEventListener("change", updateMotion);
    };
  }, []);
  return (
    <section
      id="home"
      className={styles.home}
      data-tone={finish}
      data-rest={still || !visible}
    >
      <div className="sky" aria-hidden="true">
        {Array.from({ length: 118 }, (_, i) => (
          <i
            key={i}
            style={{
              left: ((i * 73.729) % 100).toFixed(3) + "%",
              top: ((i * i * 0.551) % 100).toFixed(3) + "%",
              opacity: ((i % 8) + 1) / 10,
              width: i % 9 ? 1 : 3,
              animationDelay: -i * 0.237 + "s",
            }}
          />
        ))}
      </div>
      <Trails active={!still && visible} finish={finish} />
      <div className={"scene" + (still ? " paused" : "")}>
        <div className={styles.halo} />
        <div className="ring" />
        <div className="ring second" />
        {!loaded && <div className="fallback" aria-hidden="true" />}
        {gl && (
          <Crystal
            visible={visible}
            still={still}
            ready={() => ready(true)}
            control={control}
            finish={finish}
          />
        )}
        <button
          className={styles.handle}
          aria-label="Change X finish. Drag or use the left and right arrows to rotate."
          onPointerDown={(event) => {
            if (!event.isPrimary || event.button !== 0) return;
            gesture.current = {
              x: event.clientX,
              start: event.clientX,
              when: event.timeStamp,
              moved: false,
            };
            event.currentTarget.setPointerCapture(event.pointerId);
            control.current.held = true;
            control.current.velocity = 0;
          }}
          onPointerMove={(event) => {
            if (
              !event.currentTarget.hasPointerCapture(event.pointerId) ||
              !control.current.held
            )
              return;
            const drag = gesture.current;
            if (Math.abs(event.clientX - drag.start) > 5) drag.moved = true;
            if (!gl || still || !drag.moved) return;
            const delta =
              ((event.clientX - drag.x) * 5) / event.currentTarget.clientWidth;
            control.current.turn += delta;
            control.current.velocity = Math.max(
              -8,
              Math.min(
                8,
                (delta * 1000) / Math.max(10, event.timeStamp - drag.when),
              ),
            );
            drag.x = event.clientX;
            drag.when = event.timeStamp;
          }}
          onLostPointerCapture={(event) => {
            control.current.held = false;
            if (event.timeStamp - gesture.current.when > 100)
              control.current.velocity = 0;
          }}
          onClick={(event) => {
            if (event.detail === 0 || !gesture.current.moved)
              setFinish((f) => (f + 1) % finishes.length);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              const step = event.key === "ArrowRight" ? 1 : -1;
              if (gl && !still) control.current.turn += (step * Math.PI) / 6;
              else
                setFinish(
                  (f) => (f + step + finishes.length) % finishes.length,
                );
            }
          }}
        />
      </div>
      <div className="shell hero">
        <div className="copy">
          <p className="label">
            <i /> Software Solutions
          </p>
          <h1>
            <span className={styles.line}>We Engineer</span>{" "}
            <span className={styles.line}>
              the <em>Future.</em>
            </span>
          </h1>
          <p className="intro">
            QuntaX transforms ambitious ideas into exceptional websites,
            intelligent applications, and scalable software solutions.
          </p>
          <div className="actions">
            <a className="primary" href="#contact">
              Let’s Build Together <ArrowUpRight size={19} />
            </a>
            <a href="#projects">
              Explore Our Work <ArrowRight size={18} />
            </a>
          </div>
        </div>
        <div className="base">
          <a href="#about">
            <ArrowDown size={17} />
            Scroll to explore
          </a>
          <div className={styles.tools}>
            {loaded && !still && (
              <span className={styles.hint}>
                <MoveHorizontal size={16} />
                Drag to rotate
              </span>
            )}
            <div className={styles.palette} role="group" aria-label="X finish">
              {finishes.map((name, i) => (
                <button
                  key={name}
                  aria-label={name}
                  aria-pressed={finish === i}
                  onClick={() => setFinish(i)}
                >
                  <i />
                  <span>{name}</span>
                </button>
              ))}
            </div>
            <button
              onClick={() => pause(!still)}
              aria-label={still ? "Play animation" : "Pause animation"}
            >
              {still ? <Play size={15} /> : <Pause size={15} />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
