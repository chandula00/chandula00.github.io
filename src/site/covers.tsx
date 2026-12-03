// Project covers drawn from scratch so every project shares one visual
// language: a light dotted frame (set in CSS), Google's four colours, soft
// shadows, and a near-realistic illustration of the project's core idea.
// Cards and lines take theme colours from CSS variables, so the covers
// follow dark mode; realistic objects (radiograph, skin, wood) keep their own.

import type { CSSProperties, ReactNode } from "react";
import s from "../AppAcademic.module.scss";

const B = "#4285f4";
const R = "#ea4335";
const Y = "#fbbc04";
const G = "#34a853";

const INK: CSSProperties = { stroke: "var(--ink-soft)" };
const INK_FILL: CSSProperties = { fill: "var(--ink-soft)" };
const PAPER: CSSProperties = { fill: "var(--paper)" };
const RULE: CSSProperties = { stroke: "var(--rule)" };
const CARD: CSSProperties = { fill: "var(--paper)", stroke: "var(--rule)" };

type P = [number, number];

/* Helpers ------------------------------------------------------------------ */

// Deterministic pseudo-random numbers so covers never change between loads.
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
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

function bez(p0: P, p1: P, p2: P, p3: P, t: number): P {
  const m = 1 - t;
  return [
    m * m * m * p0[0] + 3 * m * m * t * p1[0] + 3 * m * t * t * p2[0] + t * t * t * p3[0],
    m * m * m * p0[1] + 3 * m * m * t * p1[1] + 3 * m * t * t * p2[1] + t * t * t * p3[1],
  ];
}

function bezTangent(p0: P, p1: P, p2: P, p3: P, t: number): P {
  const m = 1 - t;
  const x = 3 * m * m * (p1[0] - p0[0]) + 6 * m * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const y = 3 * m * m * (p1[1] - p0[1]) + 6 * m * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  const len = Math.hypot(x, y) || 1;
  return [x / len, y / len];
}

const pathD = (c: [P, P, P, P]) =>
  `M${c[0][0]} ${c[0][1]}C${c[1][0]} ${c[1][1]} ${c[2][0]} ${c[2][1]} ${c[3][0]} ${c[3][1]}`;

const poly = (pts: P[]) => pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("");

function arrowHead(at: P, dir: P, size = 4.5) {
  const [dx, dy] = dir;
  const [nx, ny] = [-dy, dx];
  const pts: P[] = [
    [at[0] + dx * size, at[1] + dy * size],
    [at[0] - dx * size * 0.6 + nx * size * 0.7, at[1] - dy * size * 0.6 + ny * size * 0.7],
    [at[0] - dx * size * 0.6 - nx * size * 0.7, at[1] - dy * size * 0.6 - ny * size * 0.7],
  ];
  return pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
}

function mix(a: string, b: string, t: number) {
  const ch = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  const c = [0, 1, 2].map((i) => Math.round(ch(a, i) + (ch(b, i) - ch(a, i)) * clamp(t)));
  return `rgb(${c.join(",")})`;
}

function ramp(stops: string[], t: number) {
  const x = clamp(t, 0, 0.9999) * (stops.length - 1);
  const i = Math.floor(x);
  return mix(stops[i], stops[i + 1], x - i);
}

const Arrow = ({ from, to, width = 1.5 }: { from: P; to: P; width?: number }) => {
  const len = Math.hypot(to[0] - from[0], to[1] - from[1]);
  const dir: P = [(to[0] - from[0]) / len, (to[1] - from[1]) / len];
  const end: P = [to[0] - dir[0] * 3.5, to[1] - dir[1] * 3.5];
  return (
    <g>
      <line x1={from[0]} y1={from[1]} x2={end[0]} y2={end[1]} style={INK} strokeWidth={width} strokeLinecap="round" />
      <polygon points={arrowHead(end, dir, 3.6)} style={INK_FILL} />
    </g>
  );
};

/** Soft drop shadow, shared by every card and object. */
const Shadow = ({ id }: { id: string }) => (
  <filter id={id} x="-25%" y="-25%" width="150%" height="160%">
    <feDropShadow dx="0" dy="1.3" stdDeviation="1.7" floodColor="#202124" floodOpacity="0.2" />
  </filter>
);

/** Grey fractal noise, used for film grain, bone and skin texture. */
const Noise = ({ id, freq, octaves = 2, seed = 1 }: { id: string; freq: number; octaves?: number; seed?: number }) => (
  <filter id={id} x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency={freq} numOctaves={octaves} seed={seed} stitchTiles="stitch" />
    <feColorMatrix type="matrix" values="0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0.33 0.33 0.33 0 0 0 0 0 0 1" />
  </filter>
);

/* ABSORB ------------------------------------------------------------------- */
// A cells × genes count matrix with masked dropouts, a Transformer denoiser,
// and the same matrix with the dropouts filled in.

const ABSORB_ROWS = 8;
const ABSORB_COLS = 10;
const ABSORB_CELLS = (() => {
  const r = rng(21);
  const cells: { i: number; j: number; v: number; zero: boolean; masked: boolean }[] = [];
  for (let i = 0; i < ABSORB_ROWS; i++) {
    const cluster = i < 4 ? 0 : 1;
    for (let j = 0; j < ABSORB_COLS; j++) {
      const program = cluster === 0 ? (j < 5 ? 0.72 : 0.22) : j < 5 ? 0.2 : 0.78;
      const v = clamp(program + gauss(r) * 0.22);
      const zero = v < 0.2;
      cells.push({ i, j, v, zero, masked: !zero && r() < 0.26 });
    }
  }
  return cells;
})();

function AbsorbCover() {
  const cell = 7.6;
  const gap = 1.3;
  const w = ABSORB_COLS * cell + (ABSORB_COLS - 1) * gap;
  const h = ABSORB_ROWS * cell + (ABSORB_ROWS - 1) * gap;

  const matrix = (ox: number, oy: number, imputed: boolean) => (
    <g>
      <rect x={ox - 9} y={oy - 15} width={w + 17} height={h + 23} rx={6} style={CARD} strokeWidth={0.6} filter="url(#absorb-shadow)" />
      {Array.from({ length: ABSORB_COLS }, (_, j) => (
        <rect key={`g${j}`} x={ox + j * (cell + gap)} y={oy - 9} width={cell} height={3} rx={1} fill={ramp([B, G, Y, R], j / (ABSORB_COLS - 1))} opacity={0.75} />
      ))}
      <rect x={ox - 6} y={oy} width={2.6} height={4 * (cell + gap) - gap} rx={1.3} fill={G} />
      <rect x={ox - 6} y={oy + 4 * (cell + gap)} width={2.6} height={4 * (cell + gap) - gap} rx={1.3} fill={R} />
      {ABSORB_CELLS.map((c) => {
        const x = ox + c.j * (cell + gap);
        const y = oy + c.i * (cell + gap);
        const key = `${c.i}-${c.j}`;
        if (c.zero)
          return <rect key={key} x={x + 0.3} y={y + 0.3} width={cell - 0.6} height={cell - 0.6} rx={1.6} style={{ ...PAPER, ...RULE }} strokeWidth={0.6} />;
        if (c.masked && !imputed)
          return <rect key={key} x={x + 0.35} y={y + 0.35} width={cell - 0.7} height={cell - 0.7} rx={1.6} fill="url(#absorb-hatch)" style={INK} strokeWidth={0.6} strokeDasharray="1.6 1.2" />;
        if (c.masked && imputed)
          return <rect key={key} x={x} y={y} width={cell} height={cell} rx={1.6} fill={mix("#fef3c7", "#e37400", c.v)} stroke="#f29900" strokeWidth={0.7} />;
        return <rect key={key} x={x} y={y} width={cell} height={cell} rx={1.6} fill={mix("#e8f0fe", "#174ea6", c.v)} />;
      })}
    </g>
  );

  const tokens = [132, 140, 148, 156, 164];
  return (
    <>
      <defs>
        <Shadow id="absorb-shadow" />
        <pattern id="absorb-hatch" width="2.6" height="2.6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="2.6" height="2.6" style={PAPER} />
          <line x1="0" y1="0" x2="0" y2="2.6" stroke="#9aa0a6" strokeWidth="1" />
        </pattern>
        <linearGradient id="absorb-layer" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8f0fe" />
          <stop offset="1" stopColor="#c6dafc" />
        </linearGradient>
      </defs>

      {matrix(18, 74, false)}

      {[6, 3, 0].map((o) => (
        <rect key={o} x={126 + o} y={70 - o} width={44} height={60} rx={6} fill="url(#absorb-layer)" stroke={B} strokeWidth={0.8} opacity={o ? 0.75 : 1} filter={o ? undefined : "url(#absorb-shadow)"} />
      ))}
      {[80, 87, 94].map((y) => (
        <rect key={y} x={133} y={y} width={30} height={3.2} rx={1.6} fill={B} opacity={0.32} />
      ))}
      {tokens.flatMap((x1, a) =>
        tokens.slice(a + 1).map((x2) => (
          <path key={`${x1}-${x2}`} d={`M${x1} 118Q${(x1 + x2) / 2} ${118 - (x2 - x1) * 0.55} ${x2} 118`} fill="none" stroke={B} strokeWidth={0.6} opacity={0.45} />
        ))
      )}
      {tokens.map((x, i) => (
        <circle key={x} cx={x} cy={118} r={2.3} fill={i === 1 || i === 3 ? Y : B} />
      ))}

      <Arrow from={[114, 100]} to={[124, 100]} />
      <Arrow from={[178, 100]} to={[188, 100]} />

      {matrix(197, 74, true)}
    </>
  );
}

/* TARVI -------------------------------------------------------------------- */
// A UMAP embedding coloured by latent time with RNA-velocity streamlines, and
// an inset phase portrait (unspliced vs spliced) with its fitted dynamics.

const TARVI_CURVE: [P, P, P, P] = [[42, 172], [128, 196], [168, 58], [288, 62]];

const TARVI_POINTS = (() => {
  const r = rng(7);
  const centers = [0.08, 0.32, 0.58, 0.86];
  return Array.from({ length: 430 }, (_, i) => {
    const c = centers[i % centers.length];
    const t = clamp(c + gauss(r) * 0.11);
    const [x, y] = bez(...TARVI_CURVE, t);
    const [dx, dy] = bezTangent(...TARVI_CURVE, t);
    const spread = 7 + 9 * Math.sin(Math.PI * t);
    const off = gauss(r) * spread;
    return { x: x - dy * off + gauss(r) * 2.5, y: y + dx * off + gauss(r) * 2.5, t };
  }).sort((a, b) => a.t - b.t);
})();

const PHASE_POINTS = (() => {
  const r = rng(13);
  return Array.from({ length: 90 }, (_, i) => {
    const s = (i % 45) / 44;
    const upper = i < 45;
    const x = 26 + 68 * s;
    const lift = upper ? 34 * Math.pow(Math.sin(Math.PI * s), 0.75) : 12 * Math.sin(Math.PI * s);
    return { x: x + gauss(r) * 2, y: 70 - lift - s * 6 + gauss(r) * 2.2, t: upper ? s * 0.5 : 0.5 + (1 - s) * 0.5 };
  });
})();

function TarviCover() {
  const streams = [-20, -10, 0, 10, 20].map((o) => TARVI_CURVE.map(([x, y]) => [x, y + o] as P) as [P, P, P, P]);
  const fitUpper: P[] = Array.from({ length: 30 }, (_, i) => {
    const s = i / 29;
    return [26 + 68 * s, 70 - 34 * Math.pow(Math.sin(Math.PI * s), 0.75) - s * 6];
  });
  const fitLower: P[] = Array.from({ length: 30 }, (_, i) => {
    const s = 1 - i / 29;
    return [26 + 68 * s, 70 - 12 * Math.sin(Math.PI * s) - s * 6];
  });

  return (
    <>
      <defs>
        <Shadow id="tarvi-shadow" />
      </defs>

      {TARVI_POINTS.map((p, i) => (
        <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={1.9} fill={ramp([B, G, Y, R], p.t)} opacity={0.78} />
      ))}
      {streams.map((c, i) => (
        <g key={i} opacity={0.7}>
          <path d={pathD(c)} fill="none" style={INK} strokeWidth={0.8} />
          {[0.22, 0.5, 0.78].map((t) => (
            <polygon key={t} points={arrowHead(bez(...c, t), bezTangent(...c, t), 3.2)} style={INK_FILL} />
          ))}
        </g>
      ))}

      <g filter="url(#tarvi-shadow)">
        <rect x={12} y={12} width={96} height={74} rx={6} style={CARD} strokeWidth={0.6} />
      </g>
      <line x1={24} y1={74} x2={100} y2={74} style={INK} strokeWidth={0.9} />
      <line x1={24} y1={74} x2={24} y2={20} style={INK} strokeWidth={0.9} />
      <line x1={24} y1={74} x2={98} y2={30} style={INK} strokeWidth={0.8} strokeDasharray="2.5 2" opacity={0.7} />
      {PHASE_POINTS.map((p, i) => (
        <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={1.5} fill={ramp([B, G, Y, R], p.t)} opacity={0.85} />
      ))}
      <path d={poly([...fitUpper, ...fitLower])} fill="none" style={INK} strokeWidth={1.2} />
    </>
  );
}

/* Developmental trajectories ----------------------------------------------- */
// A lineage branching into three fates, cells along each branch, a neural-ODE
// flow field behind them, and two integrated trajectories.

const TRAJ_BRANCHES: { curve: [P, P, P, P]; color: string }[] = [
  { curve: [[22, 102], [60, 100], [95, 100], [128, 100]], color: B },
  { curve: [[128, 100], [168, 96], [206, 44], [286, 36]], color: G },
  { curve: [[128, 100], [176, 100], [222, 104], [288, 102]], color: Y },
  { curve: [[128, 100], [170, 106], [206, 160], [286, 166]], color: R },
];

const TRAJ_POINTS = (() => {
  const r = rng(11);
  return TRAJ_BRANCHES.flatMap((b, bi) =>
    Array.from({ length: bi === 0 ? 150 : 115 }, () => {
      const t = r();
      const [x, y] = bez(...b.curve, t);
      const width = bi === 0 ? 5 + 3 * t : 4 + 7 * t;
      const color = bi === 0 ? B : mix(B, b.color, clamp(t * 3.5));
      return { x: x + gauss(r) * 3, y: y + gauss(r) * width, color };
    })
  );
})();

function flowLine(y0: number): P[] {
  const pts: P[] = [];
  let x = 14;
  let y = y0;
  while (x <= 292) {
    pts.push([x, y]);
    const dy = x < 128 ? (100 - y) * 0.035 : (y - 100) * 0.014 + (y < 100 ? -0.25 : 0.25);
    x += 6;
    y += dy * 6 * 0.5;
  }
  return pts;
}

function TrajectoriesCover() {
  const lines = [22, 36, 50, 64, 78, 92, 108, 122, 136, 150, 164, 178].map(flowLine);
  return (
    <>
      <defs>
        {[
          ["traj-b", B, 40, 100],
          ["traj-g", G, 262, 40],
          ["traj-y", Y, 268, 102],
          ["traj-r", R, 262, 164],
        ].map(([id, color]) => (
          <radialGradient key={id as string} id={id as string}>
            <stop offset="0" stopColor={color as string} stopOpacity={0.22} />
            <stop offset="1" stopColor={color as string} stopOpacity={0} />
          </radialGradient>
        ))}
      </defs>
      <circle cx={40} cy={100} r={52} fill="url(#traj-b)" />
      <circle cx={262} cy={40} r={46} fill="url(#traj-g)" />
      <circle cx={268} cy={102} r={42} fill="url(#traj-y)" />
      <circle cx={262} cy={164} r={46} fill="url(#traj-r)" />

      {lines.map((pts, i) => (
        <g key={i} opacity={0.28}>
          <path d={poly(pts)} fill="none" style={INK} strokeWidth={0.7} />
          <polygon points={arrowHead(pts[24], [1, (pts[25][1] - pts[24][1]) / 6], 2.4)} style={INK_FILL} />
        </g>
      ))}

      {TRAJ_POINTS.map((p, i) => (
        <circle key={i} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r={1.7} fill={p.color} opacity={0.78} />
      ))}

      <path d="M30 96C70 97 110 98 130 98C168 96 206 50 270 41" fill="none" style={INK} strokeWidth={1.3} strokeDasharray="3 2" />
      <path d="M34 106C74 105 112 103 130 103C170 108 208 158 270 162" fill="none" style={INK} strokeWidth={1.3} strokeDasharray="3 2" />
      <polygon points={arrowHead([271, 41], [1, -0.1], 4)} style={INK_FILL} />
      <polygon points={arrowHead([271, 162], [1, 0.05], 4)} style={INK_FILL} />
      <circle cx={30} cy={96} r={3} style={{ ...PAPER, stroke: "var(--ink-soft)" }} strokeWidth={1.3} />
      <circle cx={34} cy={106} r={3} style={{ ...PAPER, stroke: "var(--ink-soft)" }} strokeWidth={1.3} />
      <circle cx={128} cy={100} r={4.2} style={{ ...PAPER, stroke: "var(--ink-soft)" }} strokeWidth={1.4} />
    </>
  );
}

/* Root canal assessment ---------------------------------------------------- */
// A periapical radiograph (film grain, bone texture, radiopaque fillings) with
// detection, segmentation and apex overlays, next to a grading report.

const MOLAR =
  "M70 72C70 46 90 38 110 41C130 38 150 46 150 72C150 92 147 102 145 112C143 136 140 158 133 165C127 169 122 160 120 140C118 125 114 119 110 119C106 119 102 125 100 140C98 160 93 169 87 165C80 158 77 136 75 112C73 102 70 92 70 72Z";
const PREMOLAR =
  "M-21 0C-21 -22 21 -22 21 0C21 12 15 22 12 60C9 96 5 112 0 114C-5 112 -9 96 -12 60C-15 22 -21 12 -21 0Z";

function RctCover() {
  const molar = "translate(-15.5 -9) scale(1.05)";
  return (
    <>
      <defs>
        <Shadow id="rct-shadow" />
        <clipPath id="rct-film-clip">
          <rect x={14} y={14} width={170} height={172} rx={10} />
        </clipPath>
        <radialGradient id="rct-film" cx="0.5" cy="0.55" r="0.75">
          <stop offset="0" stopColor="#4a5055" />
          <stop offset="1" stopColor="#121417" />
        </radialGradient>
        <linearGradient id="rct-tooth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef1f3" />
          <stop offset="0.35" stopColor="#c9cfd4" />
          <stop offset="1" stopColor="#8f979e" />
        </linearGradient>
        <Noise id="rct-bone" freq={0.07} octaves={3} seed={4} />
        <Noise id="rct-grain" freq={0.9} octaves={1} seed={9} />
        <filter id="rct-soft">
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
      </defs>

      <g clipPath="url(#rct-film-clip)">
        <rect x={14} y={14} width={170} height={172} fill="url(#rct-film)" />
        <rect x={14} y={14} width={170} height={172} filter="url(#rct-bone)" opacity={0.32} style={{ mixBlendMode: "screen" }} />
        {[34, 166].map((x) => (
          <g key={x} transform={`translate(${x} 56)`} filter="url(#rct-soft)">
            <path d={PREMOLAR} fill="none" stroke="#c3c9ce" strokeWidth={3} opacity={0.35} />
            <path d={PREMOLAR} fill="url(#rct-tooth)" opacity={0.82} />
            <path d="M0 2V100" stroke="#5f666c" strokeWidth={2.4} opacity={0.6} />
          </g>
        ))}
        <g transform={molar}>
          <path d={MOLAR} fill="none" stroke="#c3c9ce" strokeWidth={3.5} opacity={0.4} filter="url(#rct-soft)" />
          <path d={MOLAR} fill="url(#rct-tooth)" stroke="#6b7278" strokeWidth={0.8} />
          <ellipse cx={110} cy={52} rx={24} ry={10} fill="#f8fafb" filter="url(#rct-soft)" />
          <rect x={99} y={66} width={22} height={18} rx={6} fill="#f4f6f7" />
          <path d="M103 82C100 110 94 140 88 161M117 82C120 110 126 140 132 161" fill="none" stroke="#f7f9fa" strokeWidth={3.3} strokeLinecap="round" />
        </g>
        <rect x={14} y={14} width={170} height={172} filter="url(#rct-grain)" opacity={0.12} style={{ mixBlendMode: "overlay" }} />

        <g transform={molar}>
          <path d="M103 82C100 110 94 140 88 161M117 82C120 110 126 140 132 161" fill="none" stroke={B} strokeWidth={8} strokeLinecap="round" opacity={0.42} />
          <circle cx={88} cy={163} r={3.2} fill={R} stroke="#fff" strokeWidth={1.1} />
          <circle cx={132} cy={163} r={3.2} fill={R} stroke="#fff" strokeWidth={1.1} />
        </g>
        <rect x={53} y={26} width={94} height={156} rx={5} fill="none" stroke={G} strokeWidth={1.4} strokeDasharray="4 3" />
      </g>

      <rect x={194} y={38} width={94} height={124} rx={8} style={CARD} strokeWidth={0.6} filter="url(#rct-shadow)" />
      {[
        { y: 52, icon: "length", ok: true },
        { y: 90, icon: "seal", ok: true },
        { y: 128, icon: "voids", ok: false },
      ].map((row) => (
        <g key={row.y}>
          <rect x={203} y={row.y} width={18} height={18} rx={5} fill={B} opacity={0.14} />
          {row.icon === "length" && <path d={`M212 ${row.y + 3}V${row.y + 15}M209 ${row.y + 5}H212M209 ${row.y + 9}H212M209 ${row.y + 13}H212`} stroke={B} strokeWidth={1.3} strokeLinecap="round" />}
          {row.icon === "seal" && <path d={`M209 ${row.y + 3}V${row.y + 15}M215 ${row.y + 3}V${row.y + 15}`} stroke={B} strokeWidth={1.6} strokeLinecap="round" />}
          {row.icon === "voids" && (
            <g>
              <rect x={208.5} y={row.y + 3} width={7} height={12} rx={3.5} fill="none" stroke={B} strokeWidth={1.3} />
              <circle cx={212} cy={row.y + 7.5} r={1} fill={B} />
              <circle cx={212} cy={row.y + 11} r={0.8} fill={B} />
            </g>
          )}
          <rect x={227} y={row.y + 4} width={34} height={3.2} rx={1.6} style={{ fill: "var(--ink-soft)" }} opacity={0.55} />
          <rect x={227} y={row.y + 11} width={22} height={2.6} rx={1.3} style={{ fill: "var(--rule)" }} />
          <circle cx={273} cy={row.y + 9} r={7} fill={row.ok ? G : R} />
          <path d={row.ok ? `M269.5 ${row.y + 9}L272 ${row.y + 11.5}L276.5 ${row.y + 6.5}` : `M270.5 ${row.y + 6.5}L275.5 ${row.y + 11.5}M275.5 ${row.y + 6.5}L270.5 ${row.y + 11.5}`} fill="none" stroke="#fff" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
    </>
  );
}

/* Dermatology -------------------------------------------------------------- */
// Diffusion sampling from noise to a lesion image, and generated lesions
// across six skin tones with skin texture and pigment detail.

const SKIN: [string, string][] = [
  ["#f8dcc8", "#e9bfa3"],
  ["#eec3a0", "#d9a27b"],
  ["#d6a079", "#ba7f57"],
  ["#b77d52", "#975f38"],
  ["#8d5a36", "#6c4126"],
  ["#5f3b24", "#432819"],
];
const LESION: [string, string][] = [
  ["#7a3b2e", "#c07a66"],
  ["#6b3326", "#b56d55"],
  ["#5a2a1d", "#9e5a42"],
  ["#43201a", "#7d4330"],
  ["#2e1610", "#5f3322"],
  ["#1d0e0a", "#3f2216"],
];

function lesionPath(cx: number, cy: number, seed: number, scale = 1) {
  const r = rng(seed);
  const pts: P[] = Array.from({ length: 10 }, (_, i) => {
    const a = (i / 10) * Math.PI * 2;
    const rad = (11 + r() * 6) * scale;
    return [cx + Math.cos(a) * rad * 1.15, cy + Math.sin(a) * rad * 0.9];
  });
  // Closed Catmull-Rom spline through the points for an organic outline.
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    const p3 = pts[(i + 2) % pts.length];
    const c1: P = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2: P = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += `C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d}Z`;
}

function SkinPatch({ x, y, size, tone, seed, noise = 0 }: { x: number; y: number; size: number; tone: number; seed: number; noise?: number }) {
  const cx = x + size / 2;
  const cy = y + size / 2;
  const r = rng(seed + 100);
  const clipId = `derm-clip-${seed}-${x}-${y}`;
  return (
    <g>
      <clipPath id={clipId}>
        <rect x={x} y={y} width={size} height={size} rx={7} />
      </clipPath>
      <g clipPath={`url(#${clipId})`}>
        <rect x={x} y={y} width={size} height={size} fill={`url(#derm-skin-${tone})`} />
        <rect x={x} y={y} width={size} height={size} filter="url(#derm-pores)" opacity={0.16} style={{ mixBlendMode: "multiply" }} />
        <path d={lesionPath(cx, cy, seed, size / 56)} fill={`url(#derm-lesion-${tone})`} filter="url(#derm-soft)" opacity={0.92} />
        {Array.from({ length: 9 }, (_, i) => (
          <circle key={i} cx={cx + gauss(r) * 6 * (size / 56)} cy={cy + gauss(r) * 5 * (size / 56)} r={0.7 + r() * 0.8} fill={LESION[tone][0]} opacity={0.7} />
        ))}
        {noise > 0 && <rect x={x} y={y} width={size} height={size} filter="url(#derm-noise)" opacity={noise} />}
      </g>
    </g>
  );
}

function DermCover() {
  const cols = [92, 156, 220];
  const rows = [34, 106];
  return (
    <>
      <defs>
        <Shadow id="derm-shadow" />
        <Noise id="derm-noise" freq={0.75} octaves={2} seed={2} />
        <Noise id="derm-pores" freq={1.1} octaves={2} seed={6} />
        <filter id="derm-soft">
          <feGaussianBlur stdDeviation="0.7" />
        </filter>
        {SKIN.map(([light, dark], i) => (
          <radialGradient key={`s${i}`} id={`derm-skin-${i}`} cx="0.4" cy="0.35" r="0.85">
            <stop offset="0" stopColor={light} />
            <stop offset="1" stopColor={dark} />
          </radialGradient>
        ))}
        {LESION.map(([core, edge], i) => (
          <radialGradient key={`l${i}`} id={`derm-lesion-${i}`} cx="0.45" cy="0.45" r="0.6">
            <stop offset="0" stopColor={core} />
            <stop offset="0.7" stopColor={edge} stopOpacity={0.9} />
            <stop offset="1" stopColor={edge} stopOpacity={0.35} />
          </radialGradient>
        ))}
        <clipPath id="derm-noise-clip">
          <rect x={18} y={26} width={40} height={40} rx={7} />
        </clipPath>
      </defs>

      <g filter="url(#derm-shadow)">
        <g clipPath="url(#derm-noise-clip)">
          <rect x={18} y={26} width={40} height={40} filter="url(#derm-noise)" />
        </g>
      </g>
      <g filter="url(#derm-shadow)">
        <SkinPatch x={18} y={80} size={40} tone={2} seed={41} noise={0.55} />
      </g>
      <g filter="url(#derm-shadow)">
        <SkinPatch x={18} y={134} size={40} tone={2} seed={41} />
      </g>
      <Arrow from={[38, 68]} to={[38, 78]} />
      <Arrow from={[38, 122]} to={[38, 132]} />
      <Arrow from={[66, 100]} to={[84, 100]} />

      {rows.flatMap((y, ri) =>
        cols.map((x, ci) => {
          const tone = ri * 3 + ci;
          return (
            <g key={tone} filter="url(#derm-shadow)">
              <SkinPatch x={x} y={y} size={56} tone={tone} seed={10 + tone} />
            </g>
          );
        })
      )}
      {[[146, 36], [274, 108]].map(([x, y]) => (
        <path
          key={x}
          d={`M${x} ${y - 7}C${x + 1} ${y - 2} ${x + 2} ${y - 1} ${x + 7} ${y}C${x + 2} ${y + 1} ${x + 1} ${y + 2} ${x} ${y + 7}C${x - 1} ${y + 2} ${x - 2} ${y + 1} ${x - 7} ${y}C${x - 2} ${y - 1} ${x - 1} ${y - 2} ${x} ${y - 7}Z`}
          fill={Y}
          stroke="#fff"
          strokeWidth={0.8}
        />
      ))}
    </>
  );
}

/* BeeZee ------------------------------------------------------------------- */
// A wooden hive with a sensor unit, bees in flight, cloud upload, and the
// monitoring dashboard.

function Bee({ x, y, angle = 0, scale = 1 }: { x: number; y: number; angle?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <ellipse cx={-2} cy={-6} rx={5.5} ry={3.2} fill="#ffffff" opacity={0.85} stroke="#9aa0a6" strokeWidth={0.5} transform="rotate(-25 -2 -6)" />
      <ellipse cx={3} cy={-6.5} rx={5} ry={3} fill="#ffffff" opacity={0.75} stroke="#9aa0a6" strokeWidth={0.5} transform="rotate(20 3 -6.5)" />
      <ellipse cx={0} cy={0} rx={8} ry={5} fill="url(#bee-body)" />
      <clipPath id={`bee-clip-${x}-${y}`}>
        <ellipse cx={0} cy={0} rx={8} ry={5} />
      </clipPath>
      <g clipPath={`url(#bee-clip-${x}-${y})`}>
        {[-2.5, 1, 4.5].map((sx) => (
          <rect key={sx} x={sx} y={-6} width={1.8} height={12} fill="#3c2a12" />
        ))}
      </g>
      <circle cx={-8.5} cy={0} r={3} fill="#3c2a12" />
      <path d="M-10.5 -2C-12.5 -4.5 -13.5 -5 -14.5 -5.2M-10 -2.3C-11 -5 -11.5 -6 -12 -6.6" fill="none" stroke="#3c2a12" strokeWidth={0.6} />
    </g>
  );
}

function BeezeeCover() {
  const chartTemp: P[] = [[160, 150], [174, 142], [188, 146], [202, 132], [216, 137], [230, 124], [244, 129], [258, 118], [272, 122]];
  const chartHum: P[] = [[160, 160], [174, 156], [188, 158], [202, 152], [216, 154], [230, 149], [244, 151], [258, 146], [272, 148]];
  return (
    <>
      <defs>
        <Shadow id="bee-shadow" />
        <linearGradient id="bee-wood" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#c98a45" />
          <stop offset="0.5" stopColor="#e4ac6b" />
          <stop offset="1" stopColor="#c07f3d" />
        </linearGradient>
        <linearGradient id="bee-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9aa0a6" />
          <stop offset="1" stopColor="#6b7177" />
        </linearGradient>
        <linearGradient id="bee-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdd663" />
          <stop offset="1" stopColor="#f29900" />
        </linearGradient>
        <linearGradient id="bee-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={R} stopOpacity={0.25} />
          <stop offset="1" stopColor={R} stopOpacity={0} />
        </linearGradient>
      </defs>

      <ellipse cx={74} cy={176} rx={56} ry={5} fill="#000" opacity={0.12} />
      <g filter="url(#bee-shadow)">
        <rect x={26} y={162} width={96} height={10} rx={2} fill="#8d5a2b" />
        {[60, 110].map((y) => (
          <g key={y}>
            <rect x={30} y={y} width={88} height={48} rx={2} fill="url(#bee-wood)" />
            {[12, 24, 36].map((dy) => (
              <line key={dy} x1={30} y1={y + dy} x2={118} y2={y + dy} stroke="#a86b30" strokeWidth={0.6} opacity={0.55} />
            ))}
            <path d={`M40 ${y + 6}C60 ${y + 9} 80 ${y + 3} 108 ${y + 7}M44 ${y + 30}C64 ${y + 27} 88 ${y + 33} 110 ${y + 29}`} fill="none" stroke="#9c6128" strokeWidth={0.5} opacity={0.4} />
            <rect x={64} y={y + 14} width={20} height={6} rx={3} fill="#7a4a1f" opacity={0.75} />
          </g>
        ))}
        <path d="M22 60L32 46H116L126 60Z" fill="url(#bee-roof)" />
        <rect x={50} y={152} width={46} height={5} rx={2} fill="#2b1a0b" />
        <path d="M44 158H102L110 164H36Z" fill="#b0743a" />
        <rect x={120} y={120} width={16} height={20} rx={3} fill="#3c4043" />
        <circle cx={128} cy={126} r={2.2} fill={G} />
        <rect x={123.5} y={132} width={9} height={4} rx={1} fill="#5f6368" />
      </g>
      {[8, 14, 20].map((r) => (
        <path key={r} d={`M${128 - r * 0.7} ${114 - r * 0.6}A${r} ${r} 0 0 1 ${128 + r * 0.7} ${114 - r * 0.6}`} fill="none" stroke={B} strokeWidth={1.3} strokeLinecap="round" opacity={0.75} />
      ))}

      <g filter="url(#bee-shadow)">
        <path d="M180 66H238C248 66 254 59 254 51C254 42 247 36 239 37C237 27 228 21 218 22C209 22 202 28 200 36C192 35 184 40 182 48C175 50 172 55 172 59C172 63 175 66 180 66Z" style={CARD} strokeWidth={0.6} />
      </g>
      <path d="M213 58V44M207 50L213 44L219 50" fill="none" stroke={B} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />

      <rect x={150} y={96} width={136} height={80} rx={8} style={CARD} strokeWidth={0.6} filter="url(#bee-shadow)" />
      {[116, 134, 152, 170].map((y) => (
        <line key={y} x1={158} y1={y} x2={278} y2={y} style={RULE} strokeWidth={0.6} />
      ))}
      <rect x={158} y={102} width={22} height={3} rx={1.5} style={{ fill: "var(--ink-soft)" }} opacity={0.55} />
      <circle cx={252} cy={103.5} r={2} fill={R} />
      <circle cx={264} cy={103.5} r={2} fill={B} />
      <path d={`${poly(chartTemp)}L272 170L160 170Z`} fill="url(#bee-area)" />
      <path d={poly(chartTemp)} fill="none" stroke={R} strokeWidth={1.6} strokeLinejoin="round" />
      <path d={poly(chartHum)} fill="none" stroke={B} strokeWidth={1.6} strokeLinejoin="round" />

      <path d="M120 152C132 150 140 158 146 150" fill="none" style={INK} strokeWidth={0.8} strokeDasharray="1.5 2" />
      <Bee x={150} y={146} angle={-10} />
      <path d="M134 84C140 80 146 82 150 76" fill="none" style={INK} strokeWidth={0.8} strokeDasharray="1.5 2" />
      <Bee x={155} y={74} angle={-28} scale={0.9} />
      <Bee x={30} y={30} angle={15} scale={0.85} />
    </>
  );
}

/* CricVision --------------------------------------------------------------- */
// Predicted runs by batting position with one batter promoted, beside a
// stitched cricket ball and stumps on the pitch.

function CricvisionCover() {
  const heights = [60, 74, 52, 46, 90, 34, 26];
  const base = 158;
  return (
    <>
      <defs>
        <Shadow id="cric-shadow" />
        <linearGradient id="cric-bar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#8ab4f8" />
          <stop offset="1" stopColor={B} />
        </linearGradient>
        <linearGradient id="cric-hot" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6a29a" />
          <stop offset="1" stopColor={R} />
        </linearGradient>
        <radialGradient id="cric-ball" cx="0.35" cy="0.3" r="0.75">
          <stop offset="0" stopColor="#ff8a7a" />
          <stop offset="0.45" stopColor="#c5221f" />
          <stop offset="1" stopColor="#6e1410" />
        </radialGradient>
        <linearGradient id="cric-stump" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d9bf8c" />
          <stop offset="0.5" stopColor="#f6e6c4" />
          <stop offset="1" stopColor="#c9a86e" />
        </linearGradient>
        <linearGradient id="cric-pitch" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9dcb8" />
          <stop offset="1" stopColor="#d4c08f" />
        </linearGradient>
      </defs>

      <rect x={14} y={20} width={156} height={160} rx={8} style={CARD} strokeWidth={0.6} filter="url(#cric-shadow)" />
      {[58, 82, 106, 130].map((y) => (
        <line key={y} x1={24} y1={y} x2={160} y2={y} style={RULE} strokeWidth={0.6} />
      ))}
      <line x1={24} y1={base} x2={160} y2={base} style={INK} strokeWidth={0.9} />
      {heights.map((h, i) => (
        <g key={i}>
          <rect x={30 + i * 18.5} y={base - h} width={12} height={h} rx={2.5} fill={i === 4 ? "url(#cric-hot)" : "url(#cric-bar)"} opacity={i === 4 ? 1 : 0.55 + (h / 90) * 0.4} />
          <circle cx={36 + i * 18.5} cy={base + 9} r={3.6} style={{ fill: "var(--rule)" }} />
          <circle cx={36 + i * 18.5} cy={base + 8} r={1.4} style={INK_FILL} opacity={0.6} />
        </g>
      ))}
      <rect x={24} y={30} width={40} height={3.2} rx={1.6} style={{ fill: "var(--ink-soft)" }} opacity={0.55} />
      <path d="M110 64C104 38 66 36 60 66" fill="none" style={INK} strokeWidth={1.3} strokeLinecap="round" />
      <polygon points={arrowHead([60, 67], [-0.05, 1], 4)} style={INK_FILL} />

      <path d="M182 186H292L266 116H210Z" fill="url(#cric-pitch)" />
      <path d="M196 168H280M212 124H264" stroke="#ffffff" strokeWidth={1.2} opacity={0.85} />
      <ellipse cx={238} cy={124} rx={18} ry={3} fill="#000" opacity={0.15} />
      {[229, 238, 247].map((x) => (
        <rect key={x} x={x - 2.2} y={74} width={4.4} height={50} rx={2.2} fill="url(#cric-stump)" stroke="#b89462" strokeWidth={0.4} />
      ))}
      <rect x={226} y={70.5} width={10.5} height={2.6} rx={1.3} fill="#e8d3a6" stroke="#b89462" strokeWidth={0.4} />
      <rect x={239.5} y={70.5} width={10.5} height={2.6} rx={1.3} fill="#e8d3a6" stroke="#b89462" strokeWidth={0.4} />

      {[0, 6, 12].map((d) => (
        <line key={d} x1={240 - d * 2.4} y1={46 + d} x2={222 - d * 2.4} y2={50 + d} style={INK} strokeWidth={1} opacity={0.35} strokeLinecap="round" />
      ))}
      <g filter="url(#cric-shadow)">
        <circle cx={262} cy={46} r={18} fill="url(#cric-ball)" />
      </g>
      <path d="M252 31C258 40 258 52 252 61M272 31C266 40 266 52 272 61" fill="none" stroke="#f6e6c4" strokeWidth={0.9} opacity={0.9} />
      <path d="M249.5 34L253 33M250.5 38L254.4 37.6M251 42L255 42M251 46L255 46.5M250.6 50L254.6 51M249.8 54L253.6 55.4M248.6 58L252.2 59.6M274.5 34L271 33M273.5 38L269.6 37.6M273 42L269 42M273 46L269 46.5M273.4 50L269.4 51M274.2 54L270.4 55.4M275.4 58L271.8 59.6" stroke="#f6e6c4" strokeWidth={0.7} strokeLinecap="round" />
    </>
  );
}

/* MPSoC -------------------------------------------------------------------- */
// An image tile with visible JPEG 8×8 blocks feeding a packaged multi-core
// chip: gold pins, a metallic die, four cores with FIFO queues between them.

const IMAGE_TILE = (() => {
  const n = 16;
  const px: string[] = [];
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      // Quantise to 4×4 blocks of pixels, as JPEG blocking would.
      const bx = Math.floor(x / 4) * 4 + 1.5;
      const by = Math.floor(y / 4) * 4 + 1.5;
      const hill = 11 - 2.5 * Math.sin(bx * 0.45);
      const sun = Math.hypot(bx - 11.5, by - 4) < 3.2;
      let c: string;
      if (sun) c = mix("#fde293", "#f9ab00", 0.4);
      else if (by > hill) c = mix("#81c995", "#188038", (by - hill) / 6);
      else c = mix("#d2e3fc", "#8ab4f8", 1 - by / 12);
      px.push(c);
    }
  }
  return px;
})();

function MpsocCover() {
  const cores = [
    { x: 172, y: 62, color: B },
    { x: 214, y: 62, color: R },
    { x: 214, y: 104, color: Y },
    { x: 172, y: 104, color: G },
  ];
  const pins = Array.from({ length: 8 }, (_, i) => 50 + i * 14);
  return (
    <>
      <defs>
        <Shadow id="chip-shadow" />
        <linearGradient id="chip-pkg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4a4e52" />
          <stop offset="1" stopColor="#1f2124" />
        </linearGradient>
        <linearGradient id="chip-die" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eceff1" />
          <stop offset="0.5" stopColor="#cfd8dc" />
          <stop offset="1" stopColor="#a7b5bd" />
        </linearGradient>
        <linearGradient id="chip-pin" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3d27a" />
          <stop offset="1" stopColor="#b88a2a" />
        </linearGradient>
        <pattern id="chip-traces" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 2H4V6H8M2 0V3" fill="none" stroke="#ffffff" strokeWidth="0.5" opacity="0.45" />
        </pattern>
      </defs>

      <g filter="url(#chip-shadow)">
        {IMAGE_TILE.map((c, i) => (
          <rect key={i} x={16 + (i % 16) * 4} y={68 + Math.floor(i / 16) * 4} width={4.05} height={4.05} fill={c} />
        ))}
      </g>
      {[1, 2, 3].map((k) => (
        <g key={k} stroke="#ffffff" strokeWidth={0.5} opacity={0.6}>
          <line x1={16 + k * 16} y1={68} x2={16 + k * 16} y2={132} />
          <line x1={16} y1={68 + k * 16} x2={80} y2={68 + k * 16} />
        </g>
      ))}
      <rect x={16} y={68} width={64} height={64} fill="none" style={INK} strokeWidth={0.6} />
      <Arrow from={[90, 100]} to={[128, 100]} width={1.6} />
      {[100, 108, 116].map((x) => (
        <rect key={x} x={x} y={92} width={5} height={5} rx={1} fill={B} opacity={0.5 + (x - 100) / 40} />
      ))}

      <g filter="url(#chip-shadow)">
        {pins.map((p) => (
          <g key={p} fill="url(#chip-pin)">
            <rect x={p + 105} y={34} width={5} height={10} rx={1} />
            <rect x={p + 105} y={156} width={5} height={10} rx={1} />
            <rect x={136} y={p - 8} width={10} height={5} rx={1} />
            <rect x={268} y={p - 8} width={10} height={5} rx={1} />
          </g>
        ))}
        <rect x={144} y={42} width={126} height={116} rx={9} fill="url(#chip-pkg)" />
      </g>
      <circle cx={154} cy={52} r={2.2} fill="#5f6368" />
      <rect x={162} y={52} width={90} height={96} rx={4} fill="url(#chip-die)" />
      <rect x={162} y={52} width={90} height={96} rx={4} fill="url(#chip-traces)" opacity={0.6} />
      {cores.map((c) => (
        <g key={c.color}>
          <rect x={c.x} y={c.y} width={30} height={30} rx={4} fill={c.color} />
          <rect x={c.x} y={c.y} width={30} height={30} rx={4} fill="url(#chip-traces)" />
          <rect x={c.x + 10} y={c.y + 10} width={10} height={10} rx={2} fill="#ffffff" opacity={0.35} />
        </g>
      ))}
      {[
        { x: 204, y: 74, w: 8, h: 2.2, dir: "h" },
        { x: 226, y: 94, w: 2.2, h: 8, dir: "v" },
        { x: 204, y: 118, w: 8, h: 2.2, dir: "h" },
      ].map((q) => (
        <g key={`${q.x}-${q.y}`} fill="#5f6368">
          {[0, 3, 6].map((o) =>
            q.dir === "h" ? (
              <rect key={o} x={q.x} y={q.y + o - 3} width={q.w} height={q.h} rx={0.8} />
            ) : (
              <rect key={o} x={q.x + o - 3} y={q.y} width={q.w} height={q.h} rx={0.8} />
            )
          )}
        </g>
      ))}
    </>
  );
}

/* Obstacle Bot ------------------------------------------------------------- */
// A top-down swarm arena: small swarm robots, a static obstacle bot and a
// moving one with their sensing ranges, and one robot's path curving around
// the obstacle to its goal.

function SwarmBot({ x, y, angle, led }: { x: number; y: number; angle: number; led: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <g filter="url(#obs-shadow)">
        <rect x={-6} y={-11} width={12} height={3.4} rx={1.5} fill="#3c4043" />
        <rect x={-6} y={7.6} width={12} height={3.4} rx={1.5} fill="#3c4043" />
        <circle r={8.6} fill="url(#obs-swarm-shell)" stroke="#9aa0a6" strokeWidth={0.5} />
      </g>
      {[-4, -1.5, 1, 3.5].map((wx) => (
        <g key={wx} stroke="#5f6368" strokeWidth={0.5}>
          <line x1={wx} y1={-11} x2={wx} y2={-7.6} />
          <line x1={wx} y1={7.6} x2={wx} y2={11} />
        </g>
      ))}
      <circle r={5.6} fill="url(#obs-pcb)" />
      <path d="M-3.5 -1.5H-0.5V2.5H3M-1 -4V-2M1.5 -4.2V0.5" fill="none" stroke="#ffffff" strokeWidth={0.35} opacity={0.55} />
      <rect x={6.3} y={-2.3} width={3.2} height={4.6} rx={0.9} fill="#202124" />
      <circle cx={8.6} cy={0} r={0.9} fill="#5f6368" />
      <circle cx={-2.6} cy={1.4} r={3} fill={led} opacity={0.3} />
      <circle cx={-2.6} cy={1.4} r={1.5} fill={led} />
    </g>
  );
}

function ObstacleBot({ x, y, angle }: { x: number; y: number; angle: number }) {
  const sensors = [-60, -30, 0, 30, 60];
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <g filter="url(#obs-shadow)">
        <rect x={-8.5} y={-16} width={17} height={4.6} rx={2} fill="#2b2d30" />
        <rect x={-8.5} y={11.4} width={17} height={4.6} rx={2} fill="#2b2d30" />
        <circle r={13.2} fill="url(#obs-shell)" />
      </g>
      {[-6, -3, 0, 3, 6].map((wx) => (
        <g key={wx} stroke="#5f6368" strokeWidth={0.6}>
          <line x1={wx} y1={-16} x2={wx} y2={-11.4} />
          <line x1={wx} y1={11.4} x2={wx} y2={16} />
        </g>
      ))}
      <circle r={10.2} fill="none" stroke={R} strokeWidth={2.4} />
      <circle r={7} fill="url(#obs-plate)" />
      <circle r={7} fill="none" stroke="#ffffff" strokeWidth={0.5} opacity={0.35} />
      {sensors.map((a) => {
        const rad = (a * Math.PI) / 180;
        return (
          <rect
            key={a}
            x={-1.4}
            y={-1}
            width={2.8}
            height={2}
            rx={0.6}
            fill="#202124"
            transform={`translate(${(11.6 * Math.cos(rad)).toFixed(2)} ${(11.6 * Math.sin(rad)).toFixed(2)}) rotate(${a + 90})`}
          />
        );
      })}
      <polygon points="4.4,0 -1.6,-3 -1.6,3" fill="#ffffff" opacity={0.9} />
    </g>
  );
}

function Crosshair({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g stroke={color} strokeWidth={1.3} fill="none" strokeLinecap="round">
      <circle cx={x} cy={y} r={6.5} />
      <circle cx={x} cy={y} r={1.6} fill={color} />
      <path d={`M${x - 10} ${y}H${x - 8}M${x + 8} ${y}H${x + 10}M${x} ${y - 10}V${y - 8}M${x} ${y + 8}V${y + 10}`} />
    </g>
  );
}

const OBS_PATH: [P, P, P, P][] = [
  [[62, 150], [92, 148], [104, 128], [124, 126]],
  [[124, 126], [150, 124], [166, 108], [172, 90]],
  [[172, 90], [178, 70], [206, 48], [242, 44]],
];

function ObstacleBotCover() {
  const last = OBS_PATH[OBS_PATH.length - 1];
  const end = bez(last[0], last[1], last[2], last[3], 1);
  const dir = bezTangent(last[0], last[1], last[2], last[3], 1);
  const S: P = [132, 88];
  const D: P = [220, 134];
  const target: P = [186, 114];
  return (
    <>
      <defs>
        <Shadow id="obs-shadow" />
        <pattern id="obs-grid" width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0V16" fill="none" style={RULE} strokeWidth={0.5} />
        </pattern>
        <radialGradient id="obs-swarm-shell" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="0.6" stopColor="#e8eaed" />
          <stop offset="1" stopColor="#bdc1c6" />
        </radialGradient>
        <radialGradient id="obs-pcb" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#5bb974" />
          <stop offset="1" stopColor="#137333" />
        </radialGradient>
        <radialGradient id="obs-shell" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#80868b" />
          <stop offset="1" stopColor="#202124" />
        </radialGradient>
        <radialGradient id="obs-plate" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#f6aea9" />
          <stop offset="0.55" stopColor="#ea4335" />
          <stop offset="1" stopColor="#a50e0e" />
        </radialGradient>
      </defs>

      <rect x={12} y={14} width={276} height={172} rx={8} style={CARD} strokeWidth={0.6} filter="url(#obs-shadow)" />
      <rect x={18} y={20} width={264} height={160} rx={4} fill="url(#obs-grid)" />
      <rect x={18} y={20} width={264} height={160} rx={4} fill="none" style={INK} strokeWidth={0.9} opacity={0.5} />

      {/* Sensing ranges: the static obstacle holds still, the dynamic one moves. */}
      <circle cx={S[0]} cy={S[1]} r={27} fill={R} opacity={0.06} />
      <circle cx={S[0]} cy={S[1]} r={27} fill="none" stroke={R} strokeWidth={0.9} strokeDasharray="2.5 2.5" opacity={0.6} />
      <circle cx={D[0]} cy={D[1]} r={24} fill={R} opacity={0.05} />
      <circle cx={D[0]} cy={D[1]} r={24} fill="none" stroke={R} strokeWidth={0.9} strokeDasharray="2.5 2.5" opacity={0.5} />

      {/* The dynamic obstacle's trail and the position it is driving to. */}
      <g opacity={0.16}>
        <ObstacleBot x={266} y={162} angle={-149} />
      </g>
      <g opacity={0.32}>
        <ObstacleBot x={243} y={148} angle={-149} />
      </g>
      <path d={`M${D[0] - 16} ${D[1] - 9.5}L${target[0] + 8} ${target[1] + 4.5}`} stroke={R} strokeWidth={1.2} strokeDasharray="2 2.5" strokeLinecap="round" />
      <Crosshair x={target[0]} y={target[1]} color={R} />

      {/* A swarm robot's path bending around the static obstacle to its goal. */}
      {OBS_PATH.map((c, i) => (
        <path key={i} d={pathD(c)} fill="none" stroke={B} strokeWidth={1.5} strokeDasharray="3.5 3" strokeLinecap="round" />
      ))}
      <polygon points={arrowHead(end, dir, 4.2)} fill={B} />
      <Crosshair x={258} y={44} color={B} />

      <ObstacleBot x={S[0]} y={S[1]} angle={90} />
      <ObstacleBot x={D[0]} y={D[1]} angle={-149} />

      <SwarmBot x={50} y={151} angle={-4} led={G} />
      <SwarmBot x={38} y={110} angle={-35} led={B} />
      <SwarmBot x={92} y={165} angle={-8} led={Y} />
      <SwarmBot x={60} y={52} angle={25} led={R} />
      <SwarmBot x={262} y={84} angle={-110} led={G} />
    </>
  );
}

/* Registry ----------------------------------------------------------------- */

const COVERS: Record<string, { draw: () => ReactNode; label: string }> = {
  absorb: { draw: AbsorbCover, label: "A cells by genes count matrix with masked dropouts, a Transformer denoiser, and the matrix with dropouts filled in" },
  tarvi: { draw: TarviCover, label: "A single-cell embedding coloured by latent time with RNA velocity streamlines, and an inset phase portrait" },
  trajectories: { draw: TrajectoriesCover, label: "A cell lineage branching into three fates over a neural ODE flow field" },
  rct: { draw: RctCover, label: "A periapical radiograph of a root-filled molar with detection, segmentation and apex markers, beside a grading report" },
  derm: { draw: DermCover, label: "Diffusion sampling from noise to a skin lesion image, and generated lesions across six skin tones" },
  beezee: { draw: BeezeeCover, label: "A wooden beehive with a sensor unit, bees in flight, cloud upload and a monitoring dashboard" },
  cricvision: { draw: CricvisionCover, label: "Predicted runs by batting position with one batter promoted, beside a cricket ball and stumps" },
  mpsoc: { draw: MpsocCover, label: "An image tile with JPEG blocks feeding a four-core chip with queues between the cores" },
  obstaclebot: { draw: ObstacleBotCover, label: "A top-down swarm arena where a robot's path curves around a static obstacle bot while a second obstacle bot drives to a new position" },
};

export function ProjectCover({ id }: { id?: string }) {
  const cover = id ? COVERS[id] : undefined;
  if (!cover) return null;
  return (
    <div className={s.cover}>
      <svg viewBox="0 0 300 200" role="img" aria-label={cover.label}>
        {cover.draw()}
      </svg>
    </div>
  );
}
