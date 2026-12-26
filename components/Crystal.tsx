"use client";
import * as T from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";

const shape = new T.Shape();
const corners = [
  [-1.18, 1.22],
  [-0.48, 1.22],
  [0, 0.53],
  [0.52, 1.22],
  [1.21, 1.22],
  [0.37, 0.05],
  [1.22, -1.22],
  [0.49, -1.22],
  [0, -0.49],
  [-0.54, -1.22],
  [-1.24, -1.22],
  [-0.39, 0.02],
];
corners.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
shape.closePath();
const vertexShader = `
 varying vec3 p,n,v;
 void main(){
  p=position;
  n=normalMatrix*normal;
  vec4 view=modelViewMatrix*vec4(position,1.);
  v=view.xyz;
  gl_Position=projectionMatrix*view;
 }`;
const fragmentShader = `
 varying vec3 p,n,v;
 uniform float t,layer,fade,holo;
 float band(float x,float a,float w){return exp(-abs(x-a)/w);}
 void main(){
  float grain=fract(sin(dot(floor(p.xy*190.),vec2(35.13,76.39)))*4265.);
  if(fade>grain)discard;
  vec3 N=normalize(n);
  vec3 r=reflect(normalize(v),N);
  float x=p.x,y=p.y;
  float l=r.y*.52-r.x*.36+.36*y+.22*x+.22*sin(x*2.3-y*1.4+t)+.08*sin(y*3.+x*2.);
  float m=abs(x)-.69*abs(y);
  vec3 blue=mix(vec3(.02,.31,1.),vec3(.53,.20,1.),smoothstep(-.35,1.5,x-y*.56));
  vec3 c=vec3(.019,.036,.095)+blue*.045;
  c+=blue*(band(l,.13,.078)+.65*band(l,-.6,.12)+band(m,.415,.043));
  c+=vec3(.76,.87,1.)*(band(l,.42,.072)+band(l,.13,.014)+band(l,-.69,.032));
  c+=vec3(.42,.68,1.)*smoothstep(.62,.98,l);
  c+=vec3(.76,.87,1.)*band(m,-.43,.036);
  c+=vec3(.6,.8,1.)*(band(m,.328,.006)+band(abs(y),1.18,.008))*.72;
  c+=blue*band(l,-.21,.035)*.65;
  c+=vec3(.8,.85,1.)*band(l,-.22,.005)*.65;
  float edge=1.-abs(dot(normalize(v),N));
  c+=blue*edge*1.7+vec3(.67,.86,1.)*band(edge,.32,.085);
  if(layer>.5)c=blue*(.65+.38*sin(l*12.))+vec3(.45,.75,1.)*band(l,.25,.14);
  if(layer>1.5)c*=.36;
  if(holo>0.001){
    float scan=.5+.5*cos(125.*y-7.*t);
    float beam=band(y,1.46*sin(t*1.65),.048);
    float lines=pow(scan,4.);
    vec3 teal=mix(vec3(.025,.56,1.),vec3(.12,1.,.64),.5+.5*sin(2.*x+1.5*y+t));
    vec3 signal=teal*(.12+lines*.6+beam*.82+edge*1.7+band(m,.39,.04));
    signal+=vec3(.6,.9,1.)*(.34*c.b+band(edge,.32,.1)+band(abs(y),1.18,.008));
    c=mix(c,signal,holo);
  }
  gl_FragColor=vec4(c,1.);
 }`;

// The same particles form a solid silhouette, flare when the finish changes,
// and separate on scroll. The GPU moves them, keeping the buffers immutable.
const dustVertex = `
 uniform float t,spread,heat,size;
 attribute vec3 seed;
 varying vec3 tint;
 void main(){
   vec3 p=position;
   float wave=sin(p.y*5.+p.x*3.-t*1.9);
   p+=vec3(seed.xy*.012,seed.z*.045)*wave;
   p+=spread*(seed*vec3(1.6,1.4,1.15)+position*.33);
   vec4 mv=modelViewMatrix*vec4(p,1.);
   gl_Position=projectionMatrix*mv;
   float glow=.54+.46*sin(seed.x*51.+t*2.5+p.x);
   gl_PointSize=clamp(size*(.7+glow*1.3)/-mv.z,1.,6.);
   vec3 fire=mix(vec3(1.,.12,.25),vec3(1.,.76,.3),.5+.5*wave);
   tint=mix(vec3(.28,.6,1.),fire,heat)*(.38+.75*glow);
 }`;
const dustFragment = `
 uniform float opacity;
 varying vec3 tint;
 void main(){
   float a=1.-smoothstep(.15,.5,length(gl_PointCoord-.5));
   gl_FragColor=vec4(tint,opacity*a);
 }`;
type Props = {
  still: boolean;
  control: React.RefObject<{ turn: number; velocity: number; held: boolean }>;
  finish: number;
};
const layers = [0.14, 0.066, -0.112, -0.184, -0.33].map((z, i) => ({
  z,
  config: {
    depth: [0.105, 0.027, 0.144, 0.03, 0.092][i],
    bevelSegments: 8,
    bevelSize: i % 2 ? 0.023 : 0.048,
    bevelThickness: i % 2 ? 0.014 : 0.04,
  },
}));

function Model({ still, finish, control }: Props) {
  const group = useRef<T.Group>(null!),
    body = useRef<T.Group>(null!),
    cloud = useRef<T.Points>(null!);
  const input = useRef({
    x: 0,
    y: 0,
    time: 0,
    angle: 0,
    heat: 0,
    holo: 0,
    burst: 0,
    finish,
  });
  const mats = useMemo(
    () =>
      [0, 1, 2, 1, 0].map(
        (layer) =>
          new T.ShaderMaterial({
            vertexShader,
            fragmentShader,
            uniforms: {
              layer: { value: layer },
              t: { value: 0 },
              fade: { value: 0 },
              holo: { value: 0 },
            },
          }),
      ),
    [],
  );
  const particleMaterial = useMemo(
    () =>
      new T.ShaderMaterial({
        vertexShader: dustVertex,
        fragmentShader: dustFragment,
        uniforms: {
          t: { value: 0 },
          spread: { value: 0 },
          heat: { value: 0 },
          opacity: { value: 0 },
          size: { value: 8 },
        },
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    [],
  );
  const [positions, seeds] = useMemo(() => {
    const coords = [],
      values = [];
    const outline = shape.getPoints();
    while (coords.length < 18000 * 3) {
      const p = new T.Vector2(
        (Math.random() - 0.5) * 2.5,
        (Math.random() - 0.5) * 2.44,
      );
      let inside = false;
      for (let i = 1; i < outline.length; i++) {
        const a = outline[i - 1],
          b = outline[i];
        if (
          a.y > p.y !== b.y > p.y &&
          p.x < ((b.x - a.x) * (p.y - a.y)) / (b.y - a.y) + a.x
        )
          inside = !inside;
      }
      if (!inside) continue;
      coords.push(p.x, p.y, (Math.random() - 0.5) * 0.54);
      values.push(
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
        Math.random() * 2 - 1,
      );
    }
    return [new Float32Array(coords), new Float32Array(values)];
  }, []);
  useEffect(() => {
    function move(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      input.current.x = e.clientX / innerWidth - 0.5;
      input.current.y = e.clientY / innerHeight - 0.5;
    }
    window.addEventListener("pointermove", move);
    return () => {
      window.removeEventListener("pointermove", move);
      mats.forEach((m) => m.dispose());
      particleMaterial.dispose();
    };
  }, [mats, particleMaterial]);
  useFrame(({ size, viewport }, delta) => {
    const state = input.current,
      drag = control.current;
    const dt = Math.min(delta, 0.05);
    if (!still) state.time += dt;
    const time = state.time;
    if (state.finish !== finish) {
      state.finish = finish;
      if (!still) state.burst = 1;
    }
    state.burst = still ? 0 : Math.max(0, state.burst - dt * 1.35);
    const burst = Math.sin(Math.PI * state.burst);
    const approach = (current: number, goal: number, rate: number) =>
      still ? goal : T.MathUtils.damp(current, goal, rate, dt);
    state.holo = approach(state.holo, finish === 1 ? 1 : 0, 7);
    state.heat = approach(state.heat, finish === 2 ? 1 : 0, 7);
    const scroll = still
      ? 0
      : T.MathUtils.smoothstep(scrollY / innerHeight, 0.03, 0.63);
    const g = group.current;
    if (!still) {
      if (!drag.held) {
        drag.turn += drag.velocity * dt;
        drag.velocity *= Math.exp(-4.9 * dt);
        // Settle on the closest face after releasing the model.
        if (Math.abs(drag.velocity) < 0.15) {
          const face = Math.round(drag.turn / Math.PI) * Math.PI;
          drag.turn = T.MathUtils.damp(drag.turn, face, 2.6, dt);
        }
      }
      state.angle = T.MathUtils.damp(
        state.angle,
        drag.turn,
        drag.held ? 24 : 12,
        dt,
      );
      const entrance = Math.exp(-time * 4);
      g.rotation.x = approach(g.rotation.x, 0.135 + state.y * 0.47, 6);
      g.rotation.y =
        -0.42 +
        state.angle +
        Math.sin(time * 0.53) * 0.15 +
        scroll +
        0.33 * burst -
        0.95 * entrance;
      g.rotation.z = -0.095 + Math.sin(time * 0.45) * 0.045 + 0.22 * entrance;
      g.position.y = Math.sin(time * 1.2) * 0.055;
      body.current.rotation.y = approach(
        body.current.rotation.y,
        state.x * 0.56,
        5,
      );
      cloud.current.rotation.y = body.current.rotation.y;
      g.scale.setScalar(1 - 0.13 * burst - 0.15 * scroll - 0.14 * entrance);
    } else if (!time) g.rotation.set(0.13, -0.36, -0.095);
    const fade = Math.max(state.heat, scroll);
    const scatter = Math.min(1, scroll + 0.2 * burst);
    body.current.visible = fade < 0.999;
    mats.forEach((m, i) => {
      m.uniforms.t.value = time * 0.46;
      m.uniforms.holo.value = state.holo;
      m.uniforms.fade.value = fade;
      body.current.children[i].position.z =
        layers[i].z * (1 + burst * 0.8 + state.holo * 0.35);
    });
    cloud.current.visible = state.heat > 0.001 || scatter > 0;
    const u = particleMaterial.uniforms;
    u.t.value = time;
    u.spread.value = scatter;
    u.heat.value = state.heat;
    u.size.value = Math.min(12, (size.width * viewport.dpr) / 88);
    u.opacity.value =
      Math.min(
        1,
        Math.sin(scroll * Math.PI) * 0.82 + state.heat * 0.9 + burst * 0.36,
      ) *
      (1 - scroll * scroll);
  });
  return (
    <group ref={group}>
      <group ref={body}>
        {layers.map(({ z, config }, i) => (
          <mesh key={i} position-z={z} material={mats[i]}>
            <extrudeGeometry args={[shape, config]} />
          </mesh>
        ))}
        {[
          [1.44, 0.78, 0.25],
          [-1.48, -0.35, 0.44],
          [1.2, -1.45, 0.3],
          [-0.58, 1.51, -0.2],
          [1.65, -0.49, -0.4],
          [-1.44, 0.55, -0.2],
        ].map(([x, y, z], i) => (
          <Float
            key={i}
            speed={still ? 0 : 1.6}
            rotationIntensity={2}
            floatIntensity={0.5}
          >
            <mesh position={[x, y, z]} rotation={[i, 1, i]} material={mats[0]}>
              <octahedronGeometry args={[i % 2 ? 0.055 : 0.095]} />
            </mesh>
          </Float>
        ))}
      </group>
      <points ref={cloud} material={particleMaterial} frustumCulled={false}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-seed" args={[seeds, 3]} />
        </bufferGeometry>
      </points>
    </group>
  );
}
export default function Crystal({
  visible,
  ready,
  ...props
}: Props & { visible: boolean; ready: () => void }) {
  return (
    <Canvas
      aria-hidden="true"
      frameloop={props.still || !visible ? "demand" : "always"}
      dpr={[1, 1.7]}
      camera={{ position: [0, 0, 5], fov: 41 }}
      gl={{ alpha: true, antialias: true }}
      onCreated={() => requestAnimationFrame(ready)}
    >
      <Model {...props} />
    </Canvas>
  );
}
