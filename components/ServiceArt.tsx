import type { CSSProperties } from "react";
import type { Service } from "@/lib/services";
import ServiceStage from "./ServiceStage";
import s from "./services.module.css";

function Browser() {
  return (
    <div className={s.browser}>
      <div className={s.chrome}><i /><i /><i /><b /></div>
      <div className={s.website}>
        <div className={s.lines}><i /><i /><i /><i /></div>
        <div className={s.planet} />
      </div>
      <div className={s.code}>
        <svg viewBox="0 0 46 28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 7 5 14l8 7M33 7l8 7-8 7M26 4l-6 20" />
        </svg>
      </div>
    </div>
  );
}

function Phone() {
  return (
    <div className={s.phone}>
      <div className={s.screen}>
        <div className={s.halo} />
        <div className={s.track}><i /><i /></div>
        <div className={s.player}>
          <svg viewBox="0 0 84 20" fill="currentColor">
            <path d="M6 6h2v8H6zm10 0v8l-8-4zM78 6h-2v8h2zm-10 0v8l8-4z" />
            <circle cx="42" cy="10" r="10" />
            <path d="M40 6v8l6-4Z" fill="#412492" />
          </svg>
        </div>
      </div>
    </div>
  );
}

function Cuboid({ style }: { style?: CSSProperties }) {
  return (
    <div className={s.cuboid} style={style}>
      <i /><i /><i /><i /><i /><i />
    </div>
  );
}

function Cubes() {
  return (
    <div className={s.cubes}>
      <div className={s.wires}><i /><i /><i /></div>
      {["translate3d(-40px,0,37px)", "translate3d(40px,0,37px)", "translate3d(0,0,-37px)", "translate3d(0,-67px,0)"].map((transform) => (
        <Cuboid key={transform} style={{ transform }} />
      ))}
    </div>
  );
}

// Layered node rings project into a single coordinate system, so every edge stays attached.
const nodes = Array.from({ length: 18 }, (_, i) => {
  const angle = i * Math.PI / 6;
  const radius = i < 12 ? 78 : 43;
  const phase = angle * (i < 12 ? 1 : 2) + 0.22;
  return [(100 + radius * Math.sin(phase)).toFixed(2), (100 + radius * Math.cos(phase)).toFixed(2)];
});

function Network() {
  return (
    <div className={s.network}>
      <svg viewBox="0 0 200 200">
        <defs>
          <radialGradient id="qx-ai-node" cx="33%" cy="25%" r="75%">
            <stop stopColor="#ffffff" /><stop offset=".6" stopColor="#bfb9ff" /><stop offset="1" stopColor="#6650ff" />
          </radialGradient>
        </defs>
        <g stroke="#a3a8ff" strokeOpacity=".62" strokeWidth=".85" fill="none">
          {nodes.map(([x,y], i) => {
            const links = i < 12 ? [(i + 1) % 12, (i + 3) % 12, 12 + Math.floor(i / 2)] : [12 + (i + 1) % 6, 12 + (i + 2) % 6];
            return <path key={i} d={links.map(j => `M${x} ${y}L${nodes[j].join(" ")}`).join("")} />;
          })}
        </g>
        {nodes.map(([x,y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 3.4 : 5.3} fill="url(#qx-ai-node)" />)}
      </svg>
      <i />
    </div>
  );
}

function Layers() {
  return (
    <div className={s.layers}>
      <div /><div />
      <div>
        <svg viewBox="0 0 112 112" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="18" y="18" width="76" height="76" />
          <path d="M22 67Q36 28 56 56T90 43M29 29l54 54" />
          {[[18,18],[94,18],[18,94],[94,94],[56,56]].map(([x,y]) => <rect key={x+"-"+y} x={x-4} y={y-4} width="8" height="8" fill="#eef5ff" />)}
        </svg>
      </div>
    </div>
  );
}

function Bag() {
  return (
    <div className={s.bag}>
      <div className={s.handle} /><div className={s.handle} />
      <div className={s.side} />
      <div className={s.bagFront}>
        <svg viewBox="0 0 64 64" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" fill="none">
          <path d="M12 31q20 27 40 0M43 30l10-1 1 10" />
        </svg>
      </div>
    </div>
  );
}

function Cloud() {
  return (
    <div className={s.cloud}>
      <div className={s.server}><i /><i /><i /></div>
      <svg viewBox="0 0 168 100">
        <defs>
          <linearGradient id="qx-cloud-glass" x1=".1" y1="0" x2=".8" y2="1">
            <stop stopColor="#f8ffff" /><stop offset=".21" stopColor="#66daff" />
            <stop offset=".53" stopColor="#296ee1" /><stop offset=".83" stopColor="#152f77" /><stop offset="1" stopColor="#508aff" />
          </linearGradient>
          <path id="qx-cloud-outline" d="M37 91a30 30 0 0 1-3-60 26 26 0 0 1 32-13 36 36 0 0 1 64 21 26 26 0 0 1-2 52Z" />
        </defs>
        <use href="#qx-cloud-outline" transform="translate(6 7)" fill="#11438b" stroke="#62bfff" />
        <use href="#qx-cloud-outline" fill="url(#qx-cloud-glass)" stroke="#9ce7ff" strokeWidth="1.5" />
        <path d="M84 72V36M69 50l15-15 15 15" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </div>
  );
}

function Growth() {
  return (
    <div className={s.growth}>
      {[29,53,73,109].map((height, i) => <Cuboid key={height} style={{ height, animationDelay: (i * -0.4) + "s" }} />)}
      <svg viewBox="0 0 176 96" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
        <path d="M8 85 60 44 93 56 159 7M132 8l28-2-4 28" />
      </svg>
    </div>
  );
}

function Gears() {
  // Cut the teeth from a circular pitch, then extrude a second, darker face behind them.
  const teeth = Array.from({ length: 10 }, (_, index) => [0, .18, .5, .69].map((fraction, i) => {
    const angle = (index + fraction) * Math.PI / 5;
    const radius = i === 0 || i === 3 ? 38 : 48;
    return [(50 + radius * Math.cos(angle)).toFixed(2), (50 + radius * Math.sin(angle)).toFixed(2)].join(",");
  }).join(" ")).join(" ");
  return (
    <div className={s.gears}>
      {[0, 1].map(i => (
        <svg key={i} viewBox="-6 -6 115 115">
          <defs>
            <linearGradient id={"qx-gear-"+i} x1="0" y1="0" x2=".7" y2="1">
              <stop stopColor="#eeeaff" /><stop offset=".26" stopColor="#8261f2" />
              <stop offset=".6" stopColor="#33276d" /><stop offset=".86" stopColor="#6642d4" /><stop offset="1" stopColor="#bea9ff" />
            </linearGradient>
            <path id={"qx-cog-"+i} fillRule="evenodd" d={`M${teeth}Z M69 50a19 19 0 1 1-38 0 19 19 0 1 1 38 0`} />
          </defs>
          <use href={"#qx-cog-"+i} fill="#251764" stroke="#8364ff" transform="translate(3 5)" />
          <use href={"#qx-cog-"+i} fill={`url(#qx-gear-${i})`} stroke="#c5c4ff" strokeWidth="1.1" />
          <circle cx="50" cy="50" r="25" stroke="#c3b3ff" fill="none" />
        </svg>
      ))}
    </div>
  );
}

// A floating edit suite: live preview monitor, a reel of film behind it and a
// three-track timeline in front. Hovering scrubs the playhead (see --sx in ServiceStage).
const wave = Array.from({ length: 26 }, (_, i) => (0.35 + 0.65 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6))).toFixed(2));

function Film() {
  return (
    <div className={s.film}>
      <div className={s.reel} />
      <div className={s.monitor}>
        <div className={s.frame}>
          <i /><i /><i /><i />
          <b className={s.rec}>REC</b>
        </div>
        <svg className={s.play} viewBox="0 0 40 40">
          <circle cx="20" cy="20" r="19" fill="#ffffff2b" stroke="#fff" strokeOpacity=".7" />
          <path d="M16 12.5v15l12-7.5Z" fill="#fff" />
        </svg>
      </div>
      <div className={s.timeline}>
        <div className={s.tracks}>
          <div><i /><i /><i /></div>
          <div><i /><i /></div>
          <div className={s.wave}>
            {wave.map((h, i) => <i key={i} style={{ "--h": h, animationDelay: `${-i * 0.13}s` } as CSSProperties} />)}
          </div>
        </div>
        <b className={s.playhead} />
      </div>
    </div>
  );
}

const artwork = { browser: Browser, phone: Phone, cubes: Cubes, network: Network, layers: Layers, bag: Bag, cloud: Cloud, growth: Growth, gears: Gears, film: Film };

export default function ServiceArt({ service }: { service: Service }) {
  const ObjectArt = artwork[service.art];
  return <ServiceStage color={service.color}><ObjectArt /></ServiceStage>;
}
