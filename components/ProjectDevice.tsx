"use client";

import { useId, useState, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, AudioLines, Box, Heart, Zap } from "lucide-react";
import type { Project } from "@/lib/projects";
import s from "./device.module.css";

type State = {
  selected: number;
  change?: (index: number) => void;
};

function Switch({ labels, selected, change }: State & { labels: string[] }) {
  return (
    <div className={s.options}>
      {labels.map((label, index) => change
        ? <button key={label} type="button" aria-pressed={index === selected} onClick={() => change(index)}>{label}</button>
        : <span key={label} data-selected={index === selected}>{label}</span>)}
    </div>
  );
}

function Forma({ selected, change }: State) {
  const id = useId();
  const scene = [
    { title: "House 09", city: "Lanzarote, Spain", color: "#debc93", sky: "#627e8b", tilt: 0 },
    { title: "Gallery 12", city: "Porto, Portugal", color: "#f8efde", sky: "#576b82", tilt: 14 },
    { title: "Pavilion 17", city: "Kyoto, Japan", color: "#c09573", sky: "#805653", tilt: -12 },
  ][selected];
  return (
    <div className={s.forma}>
      <svg aria-hidden="true" viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" key={selected}>
        <defs>
          <linearGradient id={id + "sky"} x2=".2" y2="1">
            <stop stopColor={scene.sky} /><stop offset=".82" stopColor="#f5e7c8" />
          </linearGradient>
          <linearGradient id={id + "wall"} x2="1" y2=".2">
            <stop stopColor={scene.color} /><stop offset="1" stopColor="#f9e3c3" />
          </linearGradient>
          <linearGradient id={id + "glass"} x2="0" y2="1">
            <stop stopColor="#181817" /><stop offset="1" stopColor="#524637" />
          </linearGradient>
        </defs>
        <rect width="800" height="500" fill={`url(#${id}sky)`} />
        <circle cx={175 + selected * 60} cy={142 - selected * 28} r="39" fill="#fffce6" opacity=".92" />
        <path fill="#827468" d="M0 310 75 285 125 295 202 265 353 330H0Z" opacity=".45" />
        <path fill="#625848" d="M0 310 98 302 140 309 240 291 342 330H0Z" opacity=".6" />
        <path fill="#bda78d" d="M0 313H800V500H0Z" />
        <g transform={`translate(${-scene.tilt * 2} 0) skewX(${scene.tilt})`}>
          <path fill="#76604b" d="M239 201 523 64V332L239 319Z" />
          <path fill="#181713" d="M239 222 523 117 821 198 818 251 523 222 239 319Z" />
          <path fill={`url(#${id}wall)`} d="M523 64 910 170V227L523 166Z" />
          <path fill="#322d26" d="M239 201 523 64 523 166 239 246Z" />
          <path fill={`url(#${id}glass)`} d="M356 241 573 212 905 251V317L573 326 356 322Z" />
          {Array.from({ length: 18 }, (_, index) => (
            <path key={index} d={`M${362 + 29 * index} ${Math.abs(index - 7) * 4 + 212}v112`} stroke="#12110e" strokeWidth="5" />
          ))}
          <path fill="#594a3a" d="M239 246 357 213V320L239 326Z" />
          <path fill="#241e17" d="M239 246 357 213V266Z" />
          <path fill="#8e7356" d="M556 206 589 210V333H556Z" />
          <path fill={scene.color} d="M573 208 590 210V333H573Z" />
          <path fill={`url(#${id}wall)`} d="M189 321 576 324 934 314V341L568 363 189 331Z" />
          <path fill="#513e2b" d="M189 331 568 363 932 341 932 373 516 399Z" />
          <path fill="#392a1e" opacity=".5" d="M190 331 519 399 436 405 43 340Z" />
        </g>
        <path fill="#203237" d="M0 351 800 443V500H0Z" />
        <path fill="#738180" d="M0 356 800 449V500H0Z" />
      </svg>
      <div className={s.topline}><strong>forma.</strong><span>Architecture &amp; interiors</span></div>
      <div className={s.formaFoot}>
        <div aria-live="polite"><small>0{selected + 1} / 03 · {scene.city}</small><strong>{scene.title}</strong></div>
        <div className={s.formaArrows}>
          {change ? (
            <>
              <button aria-label="Previous building" type="button" onClick={() => change((selected + 2) % 3)}><ArrowLeft /></button>
              <button aria-label="Next building" type="button" onClick={() => change((selected + 1) % 3)}><ArrowRight /></button>
            </>
          ) : <><span><ArrowLeft /></span><span><ArrowRight /></span></>}
        </div>
      </div>
    </div>
  );
}

function Stride(props: State) {
  const [distance, time, pace, bpm] = [
    ["8.26", "41:18", "5:00", "149"],
    ["5.04", "29:20", "5:49", "136"],
    ["10.1", "48:08", "4:46", "157"],
  ][props.selected];
  return (
    <div className={s.stride}>
      <div className={s.topline}><Zap fill="currentColor" />stride.</div>
      <small>Session overview</small>
      <div aria-live="polite">
        <strong>{distance}<small> km</small></strong>
        <div className={s.pace} key={props.selected}>
          {Array.from({ length: 32 }, (_, i) =>
            <i key={i} style={{ height: `${66 + Math.sin(i * .6 + props.selected) * 25 + Math.cos(i * 8.2) * 8}%` }} />)}
        </div>
        <div className={s.runStats}><span>Time<b>{time}</b></span><span>Pace / km<b>{pace}</b></span><span><Heart /> BPM<b>{bpm}</b></span></div>
      </div>
      <Switch labels={["Mon", "Wed", "Fri"]} {...props} />
    </div>
  );
}

function Headphones({ selected }: State) {
  const id = useId();
  const [light, medium, dark] = [
    ["#fffdf6", "#aaa79d", "#44413d"],
    ["#717273", "#292930", "#080808"],
    ["#cddffc", "#607bb5", "#223263"],
  ][selected];
  const fill = (key: string) => `url(#${id + key})`;
  return (
    <svg viewBox="0 0 400 450" aria-hidden="true" key={selected}>
      <defs>
        <linearGradient id={id + "band"} x2="1" y2=".2">
          <stop stopColor={dark} /><stop offset=".19" stopColor={light} /><stop offset=".55" stopColor={medium} /><stop offset=".84" stopColor={light} /><stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={id + "metal"} x2=".9" y2=".7">
          <stop stopColor={medium} /><stop offset=".28" stopColor={light} /><stop offset=".64" stopColor={medium} /><stop offset="1" stopColor={dark} />
        </linearGradient>
        <linearGradient id={id + "pad"} x2=".8" y2=".5">
          <stop stopColor="#070709" /><stop offset=".72" stopColor="#393939" /><stop offset="1" stopColor="#151517" />
        </linearGradient>
      </defs>
      <g transform="rotate(16 200 228)">
        <path d="M57 283V188C57 -7 343 -7 343 188V273" fill="none" stroke="#232222" strokeWidth="34" />
        <path d="M47 270V172C47 -24 354 -24 354 172V277" fill="none" stroke={fill("band")} strokeWidth="21" />
        <g transform="rotate(-13 97 313)">
          <rect x="29" y="211" width="108" height="181" rx="50" fill={fill("metal")} />
          <ellipse cx="133" cy="301" rx="58" ry="97" fill={fill("pad")} />
          <ellipse cx="145" cy="301" rx="35" ry="72" fill="#101010" />
        </g>
        <g transform="rotate(10 280 302)">
          <rect x="204" y="222" width="132" height="191" rx="62" fill={fill("pad")} />
          <rect x="244" y="209" width="133" height="200" rx="66" fill={fill("metal")} />
          <rect x="265" y="217" width="110" height="184" rx="54" fill={fill("band")} />
          <rect x="269" y="221" width="105" height="176" rx="52" fill={fill("metal")} />
          <path d="M307 319V297L322 312 337 297V319" fill="none" stroke={dark} strokeWidth="4" opacity=".8" />
        </g>
      </g>
    </svg>
  );
}

function Mono(props: State) {
  return (
    <div className={s.mono}>
      <div className={s.topline}><AudioLines /> MONO AUDIO</div>
      <div>
        <small>Wireless / 01</small>
        <strong>M—01</strong>
        <span aria-live="polite">{["Brushed silver", "Graphite black", "Glacier blue"][props.selected]} · $299</span>
      </div>
      <Headphones {...props} />
      <Switch labels={["Silver", "Black", "Blue"]} {...props} />
    </div>
  );
}

function Luma(props: State) {
  const answers = [
    ["What slows down first use?", "Four participants missed the import option on the setup screen.", "02, 05, 07, 08"],
    ["Why do people come back?", "Three teams return on Fridays to share a weekly report.", "01, 04, 06"],
    ["What should we test next?", "Try moving the import action above the blank workspace.", "02, 07"],
  ][props.selected];
  return (
    <div className={s.luma}>
      <div className={s.topline}>✧ Luma</div>
      <div className={s.orb}>
        {Array.from({ length: 22 }, (_, i) => <i key={i} style={{ transform: `rotate(${i * 8}deg) scaleY(.66)` }} />)}
      </div>
      <div aria-live="polite" className={s.answer}>
        <strong>{answers[0]}</strong>
        <p>{answers[1]}</p>
        <small>Interview notes · {answers[2]}</small>
      </div>
      <Switch labels={["First use", "Retention", "Next test"]} {...props} />
    </div>
  );
}

function Relay(props: State) {
  const windows = [
    ["1,248", "98.5%", [10, 8, 10, 6, 12, 24, 19, 15, 12, 22, 29, 32]],
    ["8,162", "97.9%", [21, 23, 24, 20, 25, 29, 32]],
    ["34,691", "98.2%", [15, 29, 27, 25, 24, 25, 11, 15, 29, 25, 27, 25, 17, 18, 20, 25, 27, 24, 19, 16, 19, 26, 20, 28, 33, 30, 25, 26, 28, 32]],
  ] as const;
  const values = windows[props.selected];
  return (
    <div className={s.relay}>
      <div className={s.topline}><Box /> Relay</div>
      <div className={s.report}>
        <div className={s.reportTop}>
          <strong>Dispatch overview</strong><Switch labels={["Day", "Week", "Month"]} {...props} />
        </div>
        <div aria-live="polite" className={s.metrics}>
          <span>Shipments <b>{values[0]}</b></span>
          <span>On-time delivery <b>{values[1]}</b></span>
        </div>
        <div className={s.plot} key={props.selected}>
          {values[2].map((height, i) => <i key={i} style={{ height: `${height * 2.8}%` }} />)}
        </div>
        <small>Shipment volume · {["Hourly", "Daily", "Daily"][props.selected]}</small>
      </div>
    </div>
  );
}

const demos: Record<string, React.ComponentType<State>> = {
  forma: Forma, stride: Stride, mono: Mono, luma: Luma, relay: Relay,
};

function tilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const node = event.currentTarget;
  const bounds = node.getBoundingClientRect();
  node.style.setProperty("--dx", `${((event.clientX - bounds.left) / bounds.width - .5) * 12}deg`);
  node.style.setProperty("--dy", `${((event.clientY - bounds.top) / bounds.height - .5) * -10}deg`);
}

export default function ProjectDevice({ project, interactive = false }: { project: Project; interactive?: boolean }) {
  const [selected, setSelected] = useState(0);
  const Demo = demos[project.slug];

  return (
    <div
      className={s.stage}
      data-project={project.slug}
      data-interactive={interactive}
      onPointerMove={interactive ? undefined : tilt}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty("--dx");
        currentTarget.style.removeProperty("--dy");
      }}
    >
      <div className={s.frame} data-format={project.format}>
        <div className={s.display} aria-hidden={!interactive}>
          <Demo selected={selected} change={interactive ? setSelected : undefined} />
        </div>
      </div>
      {!interactive && <Link className={s.previewLink} aria-label={`Open ${project.title} demo`} href={`/projects/${project.slug}/preview`}>
        <span><ArrowUpRight /></span>
      </Link>}
    </div>
  );
}
