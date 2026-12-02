// Faint, finely detailed line-art science icons scattered around the name on
// the About page, so visitors see "computational biology" at a glance.
// Fourteen different subjects, each used once. Purely decorative: hidden from
// screen readers, ignores the pointer, and fades out before the bio text.
// Each icon is drawn in a 40 × 40 box.

import type { ReactNode } from "react";
import s from "../AppAcademic.module.scss";

const B = "#4285f4";
const R = "#ea4335";
const Y = "#fbbc04";
const G = "#34a853";

const MAIN = 1.05; // outline stroke
const MID = 0.75; // secondary stroke
const FINE = 0.5; // detail stroke
const FILL = "currentColor";

type P = [number, number];

function rng(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const gauss = (r: () => number) => (r() + r() + r() + r() - 2) / 1.15;
const f = (n: number) => n.toFixed(2);
const line = (pts: P[]) => pts.map((p, i) => `${i ? "L" : "M"}${f(p[0])} ${f(p[1])}`).join("");

function arrowTip(to: P, from: P, size = 1.2) {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const [dx, dy] = [(to[0] - from[0]) / len, (to[1] - from[1]) / len];
  const [nx, ny] = [-dy, dx];
  return `${f(to[0])},${f(to[1])} ${f(to[0] - dx * size * 1.7 + nx * size)},${f(to[1] - dy * size * 1.7 + ny * size)} ${f(to[0] - dx * size * 1.7 - nx * size)},${f(to[1] - dy * size * 1.7 - ny * size)}`;
}

const Dot = ({ x, y, r = 0.45, o }: { x: number; y: number; r?: number; o?: number }) => (
  <circle cx={f(x)} cy={f(y)} r={r} fill={FILL} fillOpacity={o} stroke="none" />
);

/* 1. DNA double helix ------------------------------------------------------ */
// Two turns with front/back strands, paired bases, and phosphate beads.

function Helix() {
  const amp = 8.6;
  const period = 18.5;
  const phase = (y: number) => (2 * Math.PI * (y - 1.5)) / period;
  const xA = (y: number) => 20 + amp * Math.sin(phase(y));
  const xB = (y: number) => 20 - amp * Math.sin(phase(y));
  const frontA = (y: number) => Math.cos(phase(y)) > 0;

  const runs = (x: (y: number) => number, isFront: (y: number) => boolean) => {
    const out: { pts: P[]; front: boolean }[] = [];
    for (let y = 1.5; y <= 38.51; y += 0.4) {
      const fr = isFront(y);
      const last = out[out.length - 1];
      if (!last || last.front !== fr) out.push({ pts: last ? [last.pts[last.pts.length - 1]] : [], front: fr });
      out[out.length - 1].pts.push([x(y), y]);
    }
    return out;
  };

  const strands = [...runs(xA, frontA), ...runs(xB, (y) => !frontA(y))].sort(
    (p, q) => Number(p.front) - Number(q.front)
  );

  const rungs: ReactNode[] = [];
  for (let y = 2.4; y < 38; y += 1.7) {
    const a = xA(y);
    const b = xB(y);
    if (Math.abs(a - b) < 2.6) continue;
    const mid = (a + b) / 2;
    const gap = Math.sign(b - a) * 0.35;
    const back = frontA(y) ? b : a;
    rungs.push(
      <g key={y.toFixed(1)}>
        <line x1={f(a)} y1={f(y)} x2={f(mid - gap)} y2={f(y)} strokeWidth={FINE} opacity={frontA(y) ? 0.95 : 0.55} />
        <line x1={f(mid + gap)} y1={f(y)} x2={f(b)} y2={f(y)} strokeWidth={FINE} opacity={frontA(y) ? 0.55 : 0.95} />
        <Dot x={a} y={y} r={0.42} o={frontA(y) ? 1 : 0.5} />
        <Dot x={b} y={y} r={0.42} o={frontA(y) ? 0.5 : 1} />
        <Dot x={back} y={y + 0.85} r={0.22} o={0.5} />
      </g>
    );
  }

  return (
    <>
      {strands.map((run, i) => (
        <g key={i}>
          <path d={line(run.pts)} strokeWidth={run.front ? 1.2 : 0.7} opacity={run.front ? 1 : 0.4} />
          {run.front && <path d={line(run.pts.map(([x, y]) => [x + 0.55, y] as P))} strokeWidth={0.3} opacity={0.5} />}
        </g>
      ))}
      {rungs}
    </>
  );
}

/* 2. Eukaryotic cell ------------------------------------------------------- */
// Membrane proteins, cytoskeleton, nucleus with pores and nucleolus, rough ER
// with ribosomes, Golgi stack, two mitochondria, centrioles, lysosome.

function Cell() {
  const proteins = Array.from({ length: 16 }, (_, i) => (i / 16) * Math.PI * 2 + 0.2);
  return (
    <>
      <circle cx="20" cy="20" r="17.6" strokeWidth={MAIN} />
      <circle cx="20" cy="20" r="16.7" strokeWidth={FINE} opacity={0.5} />
      {proteins.map((a, i) => (
        <line key={i} x1={f(20 + 17.6 * Math.cos(a))} y1={f(20 + 17.6 * Math.sin(a))} x2={f(20 + 18.7 * Math.cos(a))} y2={f(20 + 18.7 * Math.sin(a))} strokeWidth={i % 3 ? FINE : MID} />
      ))}
      <path d="M5.5 20L14.8 18.6M20 3.4L21 10.6M33.6 11.6L27.6 14.4M31.8 32.6L26.8 25.4M9.4 32L15.8 26" strokeWidth={0.35} opacity={0.35} />
      <circle cx="22" cy="17" r="6.6" strokeWidth={0.95} />
      <circle cx="22" cy="17" r="5.9" strokeWidth={FINE} opacity={0.55} strokeDasharray="1.1 0.55" />
      <circle cx="23.7" cy="15.4" r="1.9" fill={FILL} fillOpacity={0.55} strokeWidth={FINE} />
      {[[19.4, 14.2], [19.8, 18.8], [24.8, 19.6], [21.6, 21.4], [26, 16.6], [18.6, 16.6], [22.2, 12.6], [20.9, 16.4], [24.9, 13.2]].map(([x, y]) => (
        <Dot key={`${x}-${y}`} x={x} y={y} r={0.38} />
      ))}
      <path d="M12.2 11.4q1.8 -1.8 3.6 0t3.6 0M11.5 14.2q1.6 -1.6 3.2 0t3.1 0M12.3 17.1q1.5 -1.4 2.9 0t2.6 0" strokeWidth={FINE} />
      {[[13.1, 10.6], [14.9, 12.2], [16.7, 10.6], [12.3, 13.3], [14, 15], [15.6, 13.4], [13.1, 16.2], [14.6, 17.9]].map(([x, y]) => (
        <Dot key={`r${x}-${y}`} x={x} y={y} r={0.3} />
      ))}
      <path d="M12.8 30.2q3.7 -2.7 7.4 0M13.4 32.2q3.1 -2.2 6.2 0M14.1 34q2.5 -1.7 5 0" strokeWidth={MID} />
      {[[21.6, 29.4], [22.4, 31.6], [11.9, 31.6]].map(([x, y]) => (
        <circle key={`g${x}`} cx={x} cy={y} r={0.55} strokeWidth={FINE} />
      ))}
      {[
        { cx: 10.4, cy: 25.6, rot: 32 },
        { cx: 28.6, cy: 29.2, rot: -24 },
      ].map((m) => (
        <g key={m.cx} transform={`rotate(${m.rot} ${m.cx} ${m.cy})`}>
          <ellipse cx={m.cx} cy={m.cy} rx="4.3" ry="2.15" strokeWidth={0.85} />
          <ellipse cx={m.cx} cy={m.cy} rx="3.6" ry="1.55" strokeWidth={0.3} opacity={0.6} />
          <path d={`M${m.cx - 3.1} ${m.cy}l0.78 -1 0.78 2 0.78 -2 0.78 2 0.78 -2 0.78 2 0.78 -1`} strokeWidth={FINE} />
        </g>
      ))}
      <g transform="rotate(20 30.4 13)">
        <rect x="28.6" y="12.3" width="3.6" height="1.4" rx="0.4" strokeWidth={FINE} />
        <rect x="29.7" y="13.9" width="1.4" height="3.4" rx="0.4" strokeWidth={FINE} />
      </g>
      <circle cx="8.8" cy="17.4" r="1.6" strokeWidth={0.6} />
      <Dot x={8.4} y={17} r={0.3} />
      <Dot x={9.3} y={17.8} r={0.3} />
      {[[31.4, 21.6, 0.85], [32.4, 24.4, 0.6], [24.8, 34.2, 0.7], [17.6, 6.8, 0.6], [26.6, 7.6, 0.5]].map(([x, y, r]) => (
        <circle key={`v${x}-${y}`} cx={x} cy={y} r={r} strokeWidth={FINE} />
      ))}
    </>
  );
}

/* 3. Metaphase chromosome -------------------------------------------------- */
// Two sister chromatids with G-bands, inner grooves, telomeres, kinetochores.

function Chromosome() {
  const chromatid = (dx: number) =>
    `M${13.5 + dx} 6C${13.5 + dx} 2.6 ${19.5 + dx} 2.6 ${19.5 + dx} 6L${19 + dx} 16C${18.6 + dx} 17.8 ${18.6 + dx} 19.2 ${19 + dx} 21L${19.5 + dx} 34C${19.5 + dx} 37.4 ${13.5 + dx} 37.4 ${13.5 + dx} 34L${14 + dx} 21C${14.4 + dx} 19.2 ${14.4 + dx} 17.8 ${14 + dx} 16Z`;
  const bands: [number, number, number][] = [
    [5.6, 0.5, 0.4], [7.3, 1.1, 0.8], [9.3, 0.5, 0.45], [10.6, 0.8, 0.6], [12.6, 1.5, 0.85], [14.6, 0.5, 0.4],
    [22.4, 0.6, 0.45], [23.8, 1.2, 0.75], [25.9, 0.5, 0.4], [27.3, 1.7, 0.9], [29.8, 0.6, 0.5], [31.4, 1, 0.7], [33.3, 0.5, 0.4],
  ];
  return (
    <>
      {[0, 7].map((dx) => (
        <g key={dx}>
          <path d={chromatid(dx)} strokeWidth={MAIN} />
          {bands.map(([y, h, o]) => (
            <rect key={y} x={14.05 + dx} y={y} width={4.9} height={h} fill={FILL} fillOpacity={o} stroke="none" />
          ))}
          <path d={`M${16.5 + dx} 4.2V15.4M${16.5 + dx} 21.6V35.6`} strokeWidth={0.3} opacity={0.6} strokeDasharray="0.8 0.6" />
          <Dot x={16.5 + dx} y={3.4} r={0.5} o={0.8} />
          <Dot x={16.5 + dx} y={36.6} r={0.5} o={0.8} />
        </g>
      ))}
      <ellipse cx="20" cy="18.5" rx="2.4" ry="1.5" fill={FILL} fillOpacity={0.7} strokeWidth={FINE} />
      <rect x="11.6" y="17.7" width="1.6" height="1.6" rx="0.3" strokeWidth={FINE} />
      <rect x="26.8" y="17.7" width="1.6" height="1.6" rx="0.3" strokeWidth={FINE} />
      <path d="M8.5 18.5H11.6M28.4 18.5H31.5" strokeWidth={0.35} strokeDasharray="0.7 0.5" opacity={0.7} />
    </>
  );
}

/* 4. Small molecule -------------------------------------------------------- */
// Fused aromatic rings (ball-and-stick), double bonds, hydrogens, a wedge
// bond, and lone pairs on the heteroatoms.

function Molecule() {
  const c1: P = [12.2, 21.5];
  const c2: P = [12.2 + 7 * Math.sqrt(3), 21.5];
  const ring = (c: P): P[] =>
    Array.from({ length: 6 }, (_, k) => {
      const a = (Math.PI / 180) * (30 + 60 * k);
      return [c[0] + 7 * Math.cos(a), c[1] + 7 * Math.sin(a)];
    });
  const r1 = ring(c1);
  const r2 = ring(c2);
  const bonds: [P, P][] = [];
  for (let k = 0; k < 6; k++) {
    bonds.push([r1[k], r1[(k + 1) % 6]]);
    if (k !== 2) bonds.push([r2[k], r2[(k + 1) % 6]]);
  }
  const inner = (a: P, b: P, c: P): [P, P] => {
    const pull = (p: P): P => [p[0] + (c[0] - p[0]) * 0.22, p[1] + (c[1] - p[1]) * 0.22];
    const pa = pull(a);
    const pb = pull(b);
    return [
      [pa[0] + (pb[0] - pa[0]) * 0.16, pa[1] + (pb[1] - pa[1]) * 0.16],
      [pb[0] + (pa[0] - pb[0]) * 0.16, pb[1] + (pa[1] - pb[1]) * 0.16],
    ];
  };
  const doubles: [P, P][] = [inner(r1[0], r1[1], c1), inner(r1[2], r1[3], c1), inner(r1[4], r1[5], c1), inner(r2[0], r2[1], c2), inner(r2[3], r2[4], c2)];
  const outward = (p: P, c: P, len: number): P => {
    const d = Math.hypot(p[0] - c[0], p[1] - c[1]);
    return [p[0] + ((p[0] - c[0]) / d) * len, p[1] + ((p[1] - c[1]) / d) * len];
  };
  const hydrogens: [P, P][] = [
    [r1[3], c1], [r1[4], c1], [r1[5], c1], [r2[0], c2], [r2[1], c2],
  ];
  const top = r2[4];
  const chainA: P = [top[0] + 3.4, top[1] - 5.8];
  const chainB: P = [chainA[0] + 5.2, chainA[1] + 1.6];
  const methyl: P = [chainA[0] - 1.4, chainA[1] - 4.6];
  const low = r1[2];
  const sub: P = [low[0] - 4.4, low[1] + 6];
  const wedge = (a: P, b: P) => {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const [nx, ny] = [-(b[1] - a[1]) / len, (b[0] - a[0]) / len];
    return `${f(a[0])},${f(a[1])} ${f(b[0] + nx * 1.1)},${f(b[1] + ny * 1.1)} ${f(b[0] - nx * 1.1)},${f(b[1] - ny * 1.1)}`;
  };
  return (
    <>
      {bonds.map(([a, b], i) => (
        <line key={i} x1={f(a[0])} y1={f(a[1])} x2={f(b[0])} y2={f(b[1])} strokeWidth={0.95} />
      ))}
      {doubles.map(([a, b], i) => (
        <line key={`d${i}`} x1={f(a[0])} y1={f(a[1])} x2={f(b[0])} y2={f(b[1])} strokeWidth={FINE} />
      ))}
      {hydrogens.map(([p, c], i) => {
        const h = outward(p, c, 2.3);
        return (
          <g key={`h${i}`}>
            <line x1={f(p[0])} y1={f(p[1])} x2={f(h[0])} y2={f(h[1])} strokeWidth={0.4} opacity={0.75} />
            <circle cx={f(h[0])} cy={f(h[1])} r={0.55} strokeWidth={0.35} />
          </g>
        );
      })}
      <line x1={f(top[0])} y1={f(top[1])} x2={f(chainA[0])} y2={f(chainA[1])} strokeWidth={0.95} />
      <polygon points={wedge(chainA, methyl)} fill={FILL} stroke="none" />
      <line x1={f(chainA[0])} y1={f(chainA[1])} x2={f(chainB[0])} y2={f(chainB[1])} strokeWidth={0.95} />
      <line x1={f(chainA[0] + 0.5)} y1={f(chainA[1] - 1.5)} x2={f(chainB[0] + 0.3)} y2={f(chainB[1] - 1.3)} strokeWidth={FINE} />
      <line x1={f(low[0])} y1={f(low[1])} x2={f(sub[0])} y2={f(sub[1])} strokeWidth={0.95} />
      {[...r1, ...r2.filter((_, k) => k !== 2 && k !== 3), chainA, methyl].map((p, i) => (
        <Dot key={`a${i}`} x={p[0]} y={p[1]} r={1.05} />
      ))}
      {[chainB, sub].map((p, i) => (
        <g key={`o${i}`}>
          <circle cx={f(p[0])} cy={f(p[1])} r={2.1} strokeWidth={0.8} />
          <Dot x={p[0]} y={p[1]} r={0.55} />
          <Dot x={p[0] + (i ? -2.9 : 2.7)} y={p[1] - 1.1} r={0.28} />
          <Dot x={p[0] + (i ? -2.9 : 2.7)} y={p[1] + 0.1} r={0.28} />
          <Dot x={p[0] - 0.6} y={p[1] + (i ? 2.9 : -2.9)} r={0.28} />
          <Dot x={p[0] + 0.6} y={p[1] + (i ? 2.9 : -2.9)} r={0.28} />
        </g>
      ))}
    </>
  );
}

/* 5. Gene regulatory network ----------------------------------------------- */
// A hub transcription factor, activation arrows, one inhibition, a self-loop,
// weighted edges, and peripheral co-regulation links.

function Network() {
  const hub: P = [19.5, 20.5];
  const nodes: { p: P; r: number; filled: boolean; w: number; inhibit?: boolean }[] = [
    { p: [6.2, 7.6], r: 2.1, filled: true, w: 0.9 },
    { p: [19.4, 3.8], r: 1.6, filled: false, w: FINE },
    { p: [33.2, 8.2], r: 2.4, filled: true, w: 1.05 },
    { p: [37, 21.8], r: 1.5, filled: false, w: FINE },
    { p: [31.6, 34.4], r: 2, filled: true, w: 0.8, inhibit: true },
    { p: [19.8, 37.2], r: 1.4, filled: false, w: FINE },
    { p: [7.6, 33.6], r: 1.8, filled: true, w: 0.7 },
    { p: [3.2, 21], r: 1.5, filled: false, w: FINE },
  ];
  const toward = (from: P, to: P, r: number): P => {
    const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
    return [to[0] - ((to[0] - from[0]) / len) * (r + 0.7), to[1] - ((to[1] - from[1]) / len) * (r + 0.7)];
  };
  const side: [number, number, boolean][] = [[0, 1, true], [2, 3, false], [5, 6, true], [1, 2, false], [6, 7, true], [3, 4, false]];
  return (
    <>
      {nodes.map((n, i) => {
        const start = toward(n.p, hub, 3.3);
        const end = toward(hub, n.p, n.r);
        if (n.inhibit) {
          const len = Math.hypot(end[0] - start[0], end[1] - start[1]);
          const [dx, dy] = [(end[0] - start[0]) / len, (end[1] - start[1]) / len];
          return (
            <g key={i}>
              <line x1={f(start[0])} y1={f(start[1])} x2={f(end[0])} y2={f(end[1])} strokeWidth={n.w} />
              <line x1={f(end[0] - dy * 1.6)} y1={f(end[1] + dx * 1.6)} x2={f(end[0] + dy * 1.6)} y2={f(end[1] - dx * 1.6)} strokeWidth={1} />
            </g>
          );
        }
        return (
          <g key={i}>
            <line x1={f(start[0])} y1={f(start[1])} x2={f(end[0])} y2={f(end[1])} strokeWidth={n.w} />
            <polygon points={arrowTip(end, start, 0.95)} fill={FILL} stroke="none" />
          </g>
        );
      })}
      {side.map(([a, b, dashed]) => (
        <line key={`${a}-${b}`} x1={f(nodes[a].p[0])} y1={f(nodes[a].p[1])} x2={f(nodes[b].p[0])} y2={f(nodes[b].p[1])} strokeWidth={0.4} opacity={0.6} strokeDasharray={dashed ? "1 0.8" : undefined} />
      ))}
      <path d="M35.4 6.2A2.6 2.6 0 1 1 35.6 10.4" strokeWidth={0.5} />
      <polygon points={arrowTip([35.2, 10.2], [37.2, 10.8], 0.7)} fill={FILL} stroke="none" />
      {nodes.map((n, i) =>
        n.filled ? (
          <g key={`n${i}`}>
            <circle cx={n.p[0]} cy={n.p[1]} r={n.r} fill={FILL} stroke="none" />
            <circle cx={n.p[0] - n.r * 0.35} cy={n.p[1] - n.r * 0.35} r={n.r * 0.3} fill="#fff" fillOpacity={0.55} stroke="none" />
          </g>
        ) : (
          <g key={`n${i}`}>
            <circle cx={n.p[0]} cy={n.p[1]} r={n.r} strokeWidth={0.75} />
            <Dot x={n.p[0]} y={n.p[1]} r={0.35} />
          </g>
        )
      )}
      <circle cx={hub[0]} cy={hub[1]} r={3.3} strokeWidth={1.05} />
      <circle cx={hub[0]} cy={hub[1]} r={2.5} strokeWidth={0.3} opacity={0.6} />
      <circle cx={hub[0]} cy={hub[1]} r={1.4} fill={FILL} stroke="none" />
    </>
  );
}

/* 6. Single-cell embedding ------------------------------------------------- */
// Three clusters with density contours, velocity arrows on one cluster, axes
// with ticks, and a small legend.

const SCATTER = (() => {
  const r = rng(29);
  const clusters: [number, number, number, number][] = [
    [12.2, 26.6, 3.3, 2.5],
    [26.4, 13, 3.1, 2.3],
    [30, 28.4, 2.7, 2.1],
  ];
  return clusters.map(([cx, cy, sx, sy]) => ({
    cx,
    cy,
    sx,
    sy,
    pts: Array.from({ length: 22 }, () => [cx + gauss(r) * sx, cy + gauss(r) * sy, 0.4 + r() * 0.45] as [number, number, number]),
  }));
})();

function Scatter() {
  return (
    <>
      <path d="M4.6 36.4V3.6M4.6 36.4H37.4" strokeWidth={0.85} />
      <polygon points="4.6,1.8 3.6,4.2 5.6,4.2" fill={FILL} stroke="none" />
      <polygon points="39.2,36.4 36.8,35.4 36.8,37.4" fill={FILL} stroke="none" />
      {[10, 16, 22, 28, 34].map((v) => (
        <g key={v} strokeWidth={0.4}>
          <line x1={v} y1="36.4" x2={v} y2="37.5" />
          <line x1="3.5" y1={v - 4} x2="4.6" y2={v - 4} />
        </g>
      ))}
      {SCATTER.map((c, i) => (
        <g key={i}>
          <ellipse cx={c.cx} cy={c.cy} rx={c.sx * 2.3} ry={c.sy * 2.3} strokeWidth={0.4} strokeDasharray="1.1 0.8" opacity={0.65} />
          <ellipse cx={c.cx} cy={c.cy} rx={c.sx * 1.35} ry={c.sy * 1.35} strokeWidth={0.35} opacity={0.55} />
          {c.pts.map(([x, y, rad], j) => (
            <Dot key={j} x={x} y={y} r={rad} o={0.45 + (j % 4) * 0.15} />
          ))}
        </g>
      ))}
      {SCATTER[0].pts.slice(0, 7).map(([x, y], j) => (
        <g key={`v${j}`}>
          <line x1={f(x)} y1={f(y)} x2={f(x + 2.2)} y2={f(y - 1.9)} strokeWidth={0.35} />
          <polygon points={arrowTip([x + 2.4, y - 2.1], [x, y], 0.45)} fill={FILL} stroke="none" />
        </g>
      ))}
      {[0, 1, 2].map((k) => (
        <g key={`l${k}`}>
          <Dot x={30} y={3.2 + k * 2.2} r={0.6} o={0.5 + k * 0.25} />
          <line x1="31.4" y1={3.2 + k * 2.2} x2={34.8 - k * 0.6} y2={3.2 + k * 2.2} strokeWidth={0.35} opacity={0.6} />
        </g>
      ))}
    </>
  );
}

/* 7. Petri dish ------------------------------------------------------------ */
// Base and wall, see-through lid with highlight, agar, quadrant streak, and
// colonies of different sizes with halos.

function Petri() {
  const colonies: [number, number, number][] = [
    [11.6, 25.4, 2.2], [20.2, 28.6, 1.4], [27.6, 24.4, 2.6], [16.8, 22.8, 0.9], [23.8, 29.8, 0.8],
    [31.2, 27.4, 1.1], [14.6, 28.8, 0.7], [25, 22.4, 0.6], [8.6, 27.6, 0.5], [29.4, 30.2, 0.55],
  ];
  return (
    <>
      <path d="M3 25.6V29.2A17 7.4 0 0 0 37 29.2V25.6" strokeWidth={MAIN} />
      <ellipse cx="20" cy="25.6" rx="17" ry="7.4" strokeWidth={MAIN} />
      <ellipse cx="20" cy="25.9" rx="15" ry="6.2" strokeWidth={FINE} opacity={0.6} />
      <ellipse cx="20" cy="21.3" rx="17.6" ry="7.6" strokeWidth={MID} opacity={0.55} />
      <path d="M2.4 21.3V24.2M37.6 21.3V24.2" strokeWidth={MID} opacity={0.55} />
      <path d="M6.8 18.2Q12 15.2 19.5 15" strokeWidth={0.4} opacity={0.6} />
      <path d="M24 14.6Q28.4 14.8 31.6 16" strokeWidth={0.4} opacity={0.4} />
      <path d="M20 20V31.6M5.2 25.8H34.8" strokeWidth={0.3} opacity={0.35} strokeDasharray="0.9 0.7" />
      <path d="M7.4 24.4l1.3 1.1 1.3 -1.1 1.3 1.1 1.3 -1.1 1.3 1.1M22.4 21.6l1.2 1 1.2 -1 1.2 1 1.2 -1" strokeWidth={0.4} opacity={0.65} />
      {colonies.map(([x, y, r]) => (
        <g key={`${x}-${y}`}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.5} fill={FILL} fillOpacity={0.55} stroke="none" />
          <ellipse cx={x - r * 0.25} cy={y - r * 0.12} rx={r * 0.35} ry={r * 0.17} fill="#fff" fillOpacity={0.6} stroke="none" />
          {r > 1.2 && <ellipse cx={x} cy={y} rx={r + 1.3} ry={(r + 1.3) * 0.5} strokeWidth={0.4} strokeDasharray="0.8 0.6" opacity={0.7} />}
        </g>
      ))}
    </>
  );
}

/* 8. Erlenmeyer flask ------------------------------------------------------ */
// Cotton plug, neck rim, liquid with meniscus, stir bar, graduations, bubbles,
// and glass highlights.

function Flask() {
  return (
    <>
      <path d="M16.5 6.2V14.8L7.6 32.4C6.4 34.8 7.7 37 10.2 37H29.8C32.3 37 33.6 34.8 32.4 32.4L23.5 14.8V6.2" strokeWidth={MAIN} />
      <path d="M15.4 6.2H24.6" strokeWidth={MID} />
      <path d="M16.6 6.2C16 4.8 16.4 3 17.8 2.6C18.6 1.4 21.4 1.4 22.2 2.6C23.6 3 24 4.8 23.4 6.2Z" strokeWidth={MID} />
      <path d="M17.6 3.8Q19 3.2 20.2 4M19.8 2.8Q21.2 2.4 22.4 3.4M18 5.2Q19.6 4.6 21.6 5.2" strokeWidth={0.3} opacity={0.6} />
      <path d="M10.6 26.2Q20 28.3 29.4 26.2L32.4 32.4C33.6 34.8 32.3 37 29.8 37H10.2C7.7 37 6.4 34.8 7.6 32.4Z" fill={FILL} fillOpacity={0.14} stroke="none" />
      <path d="M10.6 26.2Q20 28.3 29.4 26.2" strokeWidth={0.8} />
      <path d="M11.4 25.6Q20 27.3 28.6 25.6" strokeWidth={0.3} opacity={0.5} />
      <rect x="16.8" y="34.4" width="6.4" height="1.5" rx="0.75" fill={FILL} fillOpacity={0.6} stroke="none" />
      {[[17, 18.4], [16.2, 20.2], [15.4, 22], [14.5, 23.8], [13.6, 25.6], [12.6, 27.6], [11.6, 29.6]].map(([x, y], i) => (
        <line key={y} x1={x} y1={y} x2={x + (i % 2 ? 1.4 : 2.6)} y2={y} strokeWidth={0.4} />
      ))}
      <path d="M24.8 17.2L30.8 29.2M26 16.8L27.2 19.2" strokeWidth={0.4} opacity={0.5} />
      {[[18, 32.2, 1], [22.6, 31, 0.75], [20, 29.6, 0.5], [25.6, 33.2, 0.55], [14.6, 32.8, 0.45], [20.8, 33.4, 0.35], [23.6, 28.8, 0.35]].map(([x, y, r]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={r} strokeWidth={0.4} />
      ))}
    </>
  );
}

/* 9. Compound microscope --------------------------------------------------- */
// Eyepiece, tube, revolving nosepiece with three objectives, stage with slide,
// specimen and clips, condenser, light, ridged focus knobs, arm and base.

function Microscope() {
  const ridges = Array.from({ length: 12 }, (_, i) => (i / 12) * Math.PI * 2);
  return (
    <>
      <path d="M9 35H31C32.8 35 33.6 36 33.6 37.6V38.4H6.4V37.6C6.4 36 7.2 35 9 35Z" strokeWidth={MAIN} />
      <path d="M8.4 36.6H31.6" strokeWidth={0.3} opacity={0.5} />
      <path d="M27.6 35V30.4C31.4 27.4 32.2 20.6 28.4 14.6" strokeWidth={1.5} />
      <path d="M28.4 33.4C29.6 31.8 30.4 30.4 30.6 29" strokeWidth={0.3} opacity={0.55} />
      <path d="M28.6 14.6L22.6 12.4" strokeWidth={1.15} />
      <circle cx="27.4" cy="14.2" r="0.45" strokeWidth={0.3} />
      <g transform="rotate(-24 19 10)">
        <rect x="16.2" y="2.8" width="5.6" height="13.6" rx="0.9" strokeWidth={MAIN} />
        <rect x="16.9" y="0.2" width="4.2" height="2.6" rx="0.6" strokeWidth={0.85} />
        <line x1="17.4" y1="1.1" x2="20.6" y2="1.1" strokeWidth={0.3} />
        <line x1="16.2" y1="6.4" x2="21.8" y2="6.4" strokeWidth={FINE} />
        <line x1="16.2" y1="12.6" x2="21.8" y2="12.6" strokeWidth={FINE} />
        <line x1="17.4" y1="7.4" x2="17.4" y2="11.6" strokeWidth={0.3} opacity={0.6} />
        <path d="M15.6 16.4H22.4L21.4 18.2H16.6Z" strokeWidth={0.85} />
      </g>
      <path d="M20.6 19.6L20.9 22.6M23.2 19.1L24.4 21.8M18.6 19.4L17.8 21.9" strokeWidth={1.05} />
      <path d="M20.4 22.6H21.4M24 21.6L24.8 21.2M17.4 21.8L18.2 22.1" strokeWidth={0.35} />
      <path d="M11.5 25.6H30.5" strokeWidth={1.6} />
      <rect x="15.4" y="24.2" width="8.6" height="0.9" rx="0.2" strokeWidth={0.4} />
      <ellipse cx="20.6" cy="24.65" rx="1.1" ry="0.3" fill={FILL} fillOpacity={0.6} stroke="none" />
      <path d="M13.6 25V23.4L16.2 23M27 25V23.4L24.4 23" strokeWidth={FINE} />
      <path d="M19 26.6H23L22.4 27.8H19.6Z" strokeWidth={0.5} />
      <path d="M21 27.8V28.6" strokeWidth={0.6} />
      <ellipse cx="21" cy="29.8" rx="2.2" ry="1.1" strokeWidth={0.8} />
      <path d="M19.4 31.6L18.6 33M21 31.9V33.4M22.6 31.6L23.4 33" strokeWidth={0.4} opacity={0.7} />
      <circle cx="29.6" cy="22.2" r="2.3" strokeWidth={0.9} />
      {ridges.map((a, i) => (
        <line key={i} x1={f(29.6 + 2.3 * Math.cos(a))} y1={f(22.2 + 2.3 * Math.sin(a))} x2={f(29.6 + 2.9 * Math.cos(a))} y2={f(22.2 + 2.9 * Math.sin(a))} strokeWidth={0.3} />
      ))}
      <circle cx="29.6" cy="22.2" r="1" strokeWidth={0.4} />
      <circle cx="30.6" cy="28.4" r="1.3" strokeWidth={0.75} />
      <circle cx="30.6" cy="28.4" r="0.5" strokeWidth={0.3} />
    </>
  );
}

/* 10. Clustered heatmap ---------------------------------------------------- */
// Expression blocks with row and column dendrograms and a colour key.

const HEAT = [
  [0.95, 0.85, 0.3, 0.15, 0.4, 0.3, 0.2],
  [0.85, 0.92, 0.25, 0.2, 0.35, 0.22, 0.15],
  [0.25, 0.3, 0.9, 0.78, 0.22, 0.15, 0.3],
  [0.15, 0.22, 0.82, 0.95, 0.3, 0.2, 0.25],
  [0.35, 0.2, 0.25, 0.3, 0.88, 0.9, 0.6],
  [0.3, 0.25, 0.2, 0.25, 0.8, 0.95, 0.7],
];

function Heatmap() {
  const cell = 3.5;
  const step = 3.9;
  const x0 = 9.2;
  const y0 = 12;
  const cx = (j: number) => x0 + j * step + cell / 2;
  const cy = (i: number) => y0 + i * step + cell / 2;
  const mx = (a: number, b: number) => (cx(a) + cx(b)) / 2;
  const my = (a: number, b: number) => (cy(a) + cy(b)) / 2;
  return (
    <>
      {HEAT.flatMap((row, i) =>
        row.map((v, j) => (
          <rect key={`${i}-${j}`} x={f(x0 + j * step)} y={f(y0 + i * step)} width={cell} height={cell} rx={0.5} fill={FILL} fillOpacity={0.1 + v * 0.85} stroke="none" />
        ))
      )}
      <g strokeWidth={0.45}>
        <path d={`M${f(cx(0))} 11.2V9.6H${f(cx(1))}V11.2M${f(cx(2))} 11.2V9H${f(cx(3))}V11.2M${f(cx(4))} 11.2V9.9H${f(cx(5))}V11.2`} />
        <path d={`M${f(mx(4, 5))} 9.9V7.6H${f(cx(6))}V11.2M${f(mx(0, 1))} 9.6V6.2H${f(mx(2, 3))}V9`} />
        <path d={`M${f((mx(0, 1) + mx(2, 3)) / 2)} 6.2V3.4H${f((mx(4, 5) + cx(6)) / 2)}V7.6`} />
        <path d={`M8.4 ${f(cy(0))}H6.6V${f(cy(1))}H8.4M8.4 ${f(cy(2))}H7V${f(cy(3))}H8.4M8.4 ${f(cy(4))}H6.8V${f(cy(5))}H8.4`} />
        <path d={`M6.6 ${f(my(0, 1))}H4.4V${f(my(2, 3))}H7M6.8 ${f(my(4, 5))}H4.4`} />
        <path d={`M4.4 ${f((my(0, 1) + my(2, 3)) / 2)}H2.2V${f(my(4, 5))}H4.4`} />
      </g>
      {[0.95, 0.75, 0.55, 0.35, 0.15].map((o, k) => (
        <rect key={o} x="37" y={f(14 + k * 3.2)} width="1.8" height="3" fill={FILL} fillOpacity={o} stroke="none" />
      ))}
      <path d="M36.6 14V30M36.2 14H36.6M36.2 22H36.6M36.2 30H36.6" strokeWidth={0.3} />
    </>
  );
}

/* 11. Sequencing reads aligned to a reference ------------------------------ */
// Reference with base ticks, stacked reads with strand arrows, a SNP column,
// one deletion, and a coverage track.

const READS: [number, number, boolean][] = [
  [3, 22, true], [7, 30, false], [11, 36, true], [4, 17, false], [14, 33, true], [9, 26, false], [18, 37, true], [5, 28, true],
];

function Reads() {
  const snp = 21;
  const coverage: P[] = [];
  for (let x = 3; x <= 37; x += 1) {
    const depth = READS.filter(([a, b]) => x >= a && x <= b).length;
    coverage.push([x, 37.2 - depth * 0.75]);
  }
  return (
    <>
      <line x1="3" y1="4.6" x2="37" y2="4.6" strokeWidth={MAIN} />
      {Array.from({ length: 18 }, (_, k) => 3 + k * 2).map((x, k) => (
        <line key={x} x1={x} y1="2.6" x2={x} y2={k % 5 ? 3.6 : 3.1} strokeWidth={0.3} />
      ))}
      <line x1={snp} y1="1.6" x2={snp} y2="31" strokeWidth={0.3} strokeDasharray="0.6 0.6" opacity={0.6} />
      {READS.map(([a, b, fwd], i) => {
        const y = 7.6 + i * 2.6;
        const hasDel = i === 4;
        return (
          <g key={i}>
            {hasDel ? (
              <>
                <rect x={a} y={y - 0.75} width={26 - a} height={1.5} rx={0.5} fill={FILL} fillOpacity={0.55} stroke="none" />
                <line x1={26} y1={y} x2={28.4} y2={y} strokeWidth={0.35} />
                <rect x={28.4} y={y - 0.75} width={b - 28.4} height={1.5} rx={0.5} fill={FILL} fillOpacity={0.55} stroke="none" />
              </>
            ) : (
              <rect x={a} y={y - 0.75} width={b - a} height={1.5} rx={0.5} fill={FILL} fillOpacity={0.35 + (i % 3) * 0.12} stroke="none" />
            )}
            <polygon points={fwd ? `${b},${y} ${b - 1.3},${y - 1.05} ${b - 1.3},${y + 1.05}` : `${a},${y} ${a + 1.3},${y - 1.05} ${a + 1.3},${y + 1.05}`} fill={FILL} stroke="none" />
            {snp > a + 1 && snp < b - 1 && i % 4 !== 3 && <rect x={snp - 0.7} y={y - 0.95} width={1.4} height={1.9} fill={FILL} stroke="none" />}
          </g>
        );
      })}
      <path d={`${line(coverage)}V37.2H3Z`} fill={FILL} fillOpacity={0.22} strokeWidth={0.4} />
      <line x1="3" y1="37.2" x2="37" y2="37.2" strokeWidth={0.5} />
    </>
  );
}

/* 12. Gel electrophoresis -------------------------------------------------- */
// Gel slab with wells, a ladder lane, sample lanes with bands of different
// intensity, a smeared lane, and electrode marks.

function Gel() {
  const lanes = [9, 15, 21, 27, 33];
  const ladder = [9.6, 11.2, 12.8, 14.6, 16.6, 19, 21.8, 25.2, 29.2, 33.4];
  const samples: [number, number, number][][] = [
    [[12.6, 1.1, 0.9], [19.4, 0.7, 0.6], [27.4, 0.5, 0.35]],
    [[14.4, 0.9, 0.85], [22.4, 1.2, 0.95]],
    [],
    [[11.4, 0.6, 0.5], [17.2, 1.3, 0.95], [24.6, 0.8, 0.7], [31, 0.5, 0.4]],
  ];
  return (
    <>
      <rect x="4" y="5" width="32" height="32" rx="1.4" strokeWidth={MAIN} />
      <rect x="4.9" y="5.9" width="30.2" height="30.2" rx="0.9" strokeWidth={0.3} opacity={0.5} />
      {lanes.map((x) => (
        <rect key={x} x={x - 1.9} y="6.8" width="3.8" height="1.4" rx="0.3" strokeWidth={0.5} />
      ))}
      {ladder.map((y, k) => (
        <rect key={y} x={lanes[0] - 1.9} y={f(y)} width="3.8" height={k % 3 === 0 ? 0.75 : 0.45} fill={FILL} fillOpacity={k % 3 === 0 ? 0.85 : 0.55} stroke="none" />
      ))}
      {samples.map((bands, i) =>
        bands.map(([y, h, o]) => (
          <rect key={`${i}-${y}`} x={lanes[i + 1] - 1.9} y={y} width="3.8" height={h} rx="0.25" fill={FILL} fillOpacity={o} stroke="none" />
        ))
      )}
      {Array.from({ length: 12 }, (_, k) => 10 + k * 1.9).map((y, k) => (
        <rect key={y} x={lanes[3] - 1.9} y={f(y)} width="3.8" height="1.2" fill={FILL} fillOpacity={0.5 - k * 0.035} stroke="none" />
      ))}
      <path d="M1.4 3.4H3.2M1.4 38.6H3.2M2.3 37.7V39.5" strokeWidth={0.5} />
      <path d="M38 9V31M37.4 29.6L38 31L38.6 29.6" strokeWidth={0.4} opacity={0.6} />
    </>
  );
}

/* 13. Phylogenetic tree ---------------------------------------------------- */
// Rectangular cladogram with seven taxa, support dots at nodes, tip markers,
// label stubs, and a scale bar.

function Phylo() {
  const leaves = [6, 10.4, 14.8, 19.2, 23.6, 28, 32.4];
  const tip = 29;
  const paths = [
    `M22 ${leaves[0]}V${leaves[1]}M22 ${leaves[0]}H${tip}M22 ${leaves[1]}H${tip}`,
    `M16 8.2V${leaves[2]}M16 8.2H22M16 ${leaves[2]}H${tip}`,
    `M20 ${leaves[3]}V${leaves[4]}M20 ${leaves[3]}H${tip}M20 ${leaves[4]}H${tip}`,
    `M10.4 11.5V21.4M10.4 11.5H16M10.4 21.4H20`,
    `M17.4 ${leaves[5]}V${leaves[6]}M17.4 ${leaves[5]}H${tip}M17.4 ${leaves[6]}H${tip}`,
    `M4.6 16.45V30.2M4.6 16.45H10.4M4.6 30.2H17.4M2 23.3H4.6`,
  ];
  const nodes: [number, number, number][] = [[22, 8.2, 1], [16, 11.5, 0.6], [20, 21.4, 1], [10.4, 16.45, 0.8], [17.4, 30.2, 1], [4.6, 23.3, 1]];
  return (
    <>
      {paths.map((d, i) => (
        <path key={i} d={d} strokeWidth={0.8} />
      ))}
      {nodes.map(([x, y, o]) => (
        <Dot key={`${x}-${y}`} x={x} y={y} r={0.6} o={o} />
      ))}
      {leaves.map((y, i) => (
        <g key={y}>
          <circle cx={tip + 0.9} cy={y} r={0.85} fill={i % 2 ? "none" : FILL} strokeWidth={0.4} />
          <line x1={tip + 2.6} y1={y} x2={tip + 2.6 + [6, 4.4, 5.4, 3.6, 6.2, 4.8, 5][i]} y2={y} strokeWidth={0.6} opacity={0.5} />
        </g>
      ))}
      <path d="M4 37.4H12M4 36.7V38.1M12 36.7V38.1" strokeWidth={0.45} />
    </>
  );
}

/* 14. Sanger chromatogram -------------------------------------------------- */
// Four overlapping fluorescence traces with base calls and quality bars.

const PEAKS = (() => {
  const r = rng(41);
  return Array.from({ length: 11 }, (_, i) => ({
    x: 4.6 + i * 3.1,
    trace: [0, 2, 1, 3, 0, 1, 2, 2, 3, 0, 1][i],
    h: 10 + r() * 13,
    q: 2 + r() * 4,
  }));
})();

function Chromatogram() {
  const traces = [0, 1, 2, 3].map((t) => {
    const pts: P[] = [];
    for (let x = 2; x <= 38; x += 0.35) {
      let y = 0;
      for (const p of PEAKS) {
        const h = p.trace === t ? p.h : p.h * 0.07;
        y += h * Math.exp(-((x - p.x) ** 2) / 1.3);
      }
      pts.push([x, 34 - y]);
    }
    return pts;
  });
  const styles = [
    { w: 0.85, o: 1, dash: undefined },
    { w: 0.6, o: 0.75, dash: undefined },
    { w: 0.6, o: 0.85, dash: "1 0.6" },
    { w: 0.5, o: 0.5, dash: undefined },
  ];
  return (
    <>
      {PEAKS.map((p) => (
        <g key={p.x}>
          <rect x={f(p.x - 1)} y={f(7.2 - p.q)} width="2" height={f(p.q)} fill={FILL} fillOpacity={0.3} stroke="none" />
          <line x1={f(p.x)} y1="8.4" x2={f(p.x)} y2="9.6" strokeWidth={0.45} />
        </g>
      ))}
      <line x1="2" y1="7.2" x2="38" y2="7.2" strokeWidth={0.3} opacity={0.6} />
      {traces.map((pts, i) => (
        <path key={i} d={line(pts)} strokeWidth={styles[i].w} opacity={styles[i].o} strokeDasharray={styles[i].dash} />
      ))}
      <line x1="2" y1="34.2" x2="38" y2="34.2" strokeWidth={0.6} />
      {PEAKS.map((p) => (
        <line key={`t${p.x}`} x1={f(p.x)} y1="34.2" x2={f(p.x)} y2="35.2" strokeWidth={0.3} />
      ))}
      <path d="M2 37.4H8M2 36.8V38M8 36.8V38" strokeWidth={0.4} opacity={0.7} />
    </>
  );
}

/* Placement ---------------------------------------------------------------- */

type Icon =
  | "helix"
  | "cell"
  | "chromosome"
  | "molecule"
  | "network"
  | "scatter"
  | "petri"
  | "flask"
  | "microscope"
  | "heatmap"
  | "reads"
  | "gel"
  | "phylo"
  | "chromatogram";

const ICONS: Record<Icon, () => ReactNode> = {
  helix: Helix,
  cell: Cell,
  chromosome: Chromosome,
  molecule: Molecule,
  network: Network,
  scatter: Scatter,
  petri: Petri,
  flask: Flask,
  microscope: Microscope,
  heatmap: Heatmap,
  reads: Reads,
  gel: Gel,
  phylo: Phylo,
  chromatogram: Chromatogram,
};

// Scattered through the free space around the name, in a 1000 × 230 band
// (roughly pixels at full width). Free zones: the strip above the name, the
// space between the name and the photo, and the gap above the bio. Each
// subject appears once. [icon, x, y, scale, rotation, colour]
const PLACEMENTS: [Icon, number, number, number, number, string][] = [
  ["helix", 16, 4, 1.08, -64, B],
  ["phylo", 92, 12, 0.92, 7, G],
  ["molecule", 174, 0, 1.1, -16, R],
  ["chromatogram", 262, 9, 0.98, 3, Y],
  ["chromosome", 350, 1, 0.94, 36, B],
  ["network", 438, 7, 1.08, -11, R],
  ["gel", 544, 0, 0.96, 13, G],
  ["scatter", 642, 10, 1.02, -7, Y],
  ["cell", 410, 50, 1.42, 16, G],
  ["reads", 506, 54, 1.18, -6, B],
  ["petri", 604, 64, 1.32, -11, R],
  ["flask", 652, 124, 1.12, 10, B],
  ["heatmap", 296, 148, 1.0, -5, R],
  ["microscope", 470, 136, 1.12, 7, Y],
];

// Overall icon size. Each icon shrinks about its own centre, so the
// arrangement above stays the same.
const SIZE = 0.8;

export function HeroDoodles() {
  return (
    <div className={s.doodles} aria-hidden="true">
      <svg viewBox="0 0 1000 230" preserveAspectRatio="xMinYMin meet">
        {PLACEMENTS.map(([icon, x, y, scale, rotate, color]) => {
          const Draw = ICONS[icon];
          const sc = scale * SIZE;
          const shift = 20 * scale * (1 - SIZE);
          return (
            <g
              key={icon}
              transform={`translate(${x + shift} ${y + shift}) rotate(${rotate} ${20 * sc} ${20 * sc}) scale(${sc})`}
              style={{ color }}
              stroke="currentColor"
              fill="none"
              strokeWidth={1}
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <Draw />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
