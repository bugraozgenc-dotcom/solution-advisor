import React from "react";

// İzometrik çizim motoru: sahneler ve işaretçiler küçük prizmalardan üretilir.
const U = 20, C = 0.866;
const P = (x: number, y: number, z = 0): [number, number] => [+((x - y) * C * U).toFixed(1), +((x + y) * 0.5 * U - z * U).toFixed(1)];
const pts = (a: [number, number][]) => a.map((p) => p.join(",")).join(" ");

const INK = "#2A2022";
const TONES: Record<string, [string, string, string]> = {
  n: ["#FFFFFF", "#F0EBE7", "#DFD8D2"],
  g: ["#F7F3F0", "#D8D0CA", "#C6BDB6"],
  d: ["#6A5F62", "#463C3F", "#342B2D"],
  dt: ["#A2334A", "#7A1128", "#5A0B1C"],
  y: ["#FFDD5C", "#F2B705", "#C99700"],
  p: ["#34404F", "#232C38", "#1A212B"],
};

export type Prim = any;
const box = (x: number, y: number, w: number, d: number, h: number, t = "n", o: any = {}): Prim => ({ k: "box", x, y, w, d, h, t, z: 0, ...o });
const flat = (x: number, y: number, w: number, d: number, fill: string, o: any = {}): Prim => ({ k: "flat", x, y, w, d, fill, ...o });
const line = (a: number[], b: number[], o: any = {}): Prim => ({ k: "line", a, b, ...o });
const keyOf = (p: Prim): number => p.ord ?? (p.k === "box" || p.k === "panel" ? p.x + p.w / 2 + p.y + p.d / 2 + (p.z || 0) * 0.3
  : p.k === "line" || p.k === "blades" ? (p.a ? Math.max(p.a[0] + p.a[1], p.b[0] + p.b[1]) : p.x + p.y) + 0.2 : -100);
const on = (base: Prim, ...kids: Prim[]) => { const k = keyOf(base); return [base, ...kids.map((c, i) => ({ ...c, ord: k + 0.01 * (i + 1) }))]; };

const GROUND = "#F3EFEB", ROAD = "#E3DCD6", SOFT = "#EAE4DF";

export function scenePrims(scene: string, size: number): Prim[] {
  const s = Math.max(0, Math.min(2, size));
  const out: Prim[] = [];
  const add = (...p: Prim[]) => out.push(...p.flat());
  switch (scene) {
    case "ges": {
      const rows = 2 + s;
      for (let r = 0; r < rows; r++) for (let c = 0; c < 4; c++) {
        const x = 1.8 + c * 1.95, y = 1.3 + r * 1.9;
        add({ k: "panel", x, y, w: 1.65, d: 1.05, z0: 0.25, z1: 0.95 });
      }
      add(box(9.7, 6.3, 0.9, 1.2, 1, "n"), flat(1.4, 9.4, 8.6, 0.5, ROAD));
      break;
    }
    case "res": {
      const T = [[3.2, 3], [7.2, 2.4], [5.4, 6.8], [2, 7.6]].slice(0, 2 + s);
      for (const [x, y] of T) add(box(x - 0.3, y - 0.3, 0.6, 0.6, 0.25, "g"), line([x, y, 0.25], [x, y, 5.2], { wd: 3.2 }), { k: "blades", x, y, z: 5.2 });
      add(box(8.4, 7.2, 1.5, 1.3, 0.9, "n"), flat(3, 9.3, 6.9, 0.45, ROAD));
      break;
    }
    case "fabrika": {
      const main = box(2, 2, 6, 4.4, 2, "n", { win: 1 });
      add(on(main, ...[0, 1, 2].map((i) => box(2.2 + i * 2, 2.2, 1.2, 4, 0.45, "g", { z: 2 }))));
      add(box(8.5, 2.4, 0.65, 0.65, 4.6, "g"), box(8.3, 4.6, 1.3, 1.3, 1.4, "n"));
      if (s > 0) add(box(2.6, 7.2, 3.2, 1.6, 1.1, "n", { win: 1 }));
      if (s > 1) add(box(6.4, 7.4, 1, 1, 0.5, "g"), box(7.6, 7.4, 1, 1, 0.5, "g"));
      break;
    }
    case "depo": {
      add(box(1.8, 1.8, 7.6, 4, 1.9, "n"));
      for (let i = 0; i < 4; i++) add(box(2.5 + i * 1.75, 5.8, 1, 0.45, 0.95, "d"));
      add(flat(1.8, 6.3, 7.6, 3.2, SOFT));
      const truck = (x: number) => add(box(x, 6.5, 0.9, 2, 1, "n"), box(x, 8.55, 0.9, 0.65, 0.75, "g"));
      truck(2.55); if (s > 0) truck(6.05); if (s > 1) truck(4.3);
      break;
    }
    case "santiye": {
      const lv = 2 + (s > 0 ? 1 : 0);
      for (let l = 0; l < lv; l++) {
        const z = l * 1.4;
        for (const [x, y] of [[2.6, 2.6], [6.6, 2.6], [2.6, 5.6], [6.6, 5.6], [4.6, 5.6], [4.6, 2.6]])
          add(box(x, y, 0.25, 0.25, 1.4, "g", { z, ord: 4.9 + l + (x + y) * 0.01 }));
        add(box(2.4, 2.4, 4.7, 3.7, 0.16, "n", { z: z + 1.4, ord: 5.5 + l }));
      }
      add(box(8.4, 2.3, 0.45, 0.45, 5.8, "y"), line([8.6, 2.5, 5.8], [3, 2.5, 5.8], { wd: 2.4, c: "#C99700" }), line([8.6, 2.5, 5.8], [10, 2.5, 5.8], { wd: 2.4, c: "#C99700" }), line([4.4, 2.5, 5.8], [4.4, 2.5, 4.4], { wd: 1 }));
      add(box(2.6, 7.6, 2.2, 1, 0.9, "n", { win: 1 }), box(6, 7.7, 1.1, 0.9, 0.4, "g"), box(7.4, 7.7, 0.9, 0.9, 0.7, "g"));
      break;
    }
    case "avm": {
      const main = box(1.8, 1.8, 7.6, 4.6, 1.6, "n", { win: 1 });
      add(on(main, box(4.2, 2.8, 2.6, 2.2, 0.7, "g", { z: 1.6 })));
      add(flat(1.8, 6.9, 7.6, 2.6, ROAD));
      for (let i = 0; i < 3 + s * 2; i++) add(box(2.2 + i * 1.02, 7.3 + (i % 2) * 1.1, 0.5, 0.9, 0.34, i % 3 ? "g" : "d"));
      break;
    }
    case "ofis": {
      add(box(3, 2.2, 3, 3, 3.6 + s * 0.9, "n", { win: 1 }), box(6, 2.8, 2.6, 2.4, 2.2, "n", { win: 1 }), flat(2.6, 5.6, 6.4, 3, SOFT));
      add(box(3.4, 6.6, 0.5, 0.5, 0.3, "g"), box(7.6, 6.6, 0.5, 0.5, 0.3, "g"));
      break;
    }
    case "otel": {
      const pod = box(2, 2, 7, 4.2, 1, "n");
      add(on(pod, box(2.6, 2.4, 5.8, 1.8, 2.6 + s * 0.6, "n", { z: 1, win: 1 })));
      add(flat(4.6, 6.9, 3.6, 1.8, "#D9E4E6", { r: 1 }), flat(2, 6.5, 7, 2.6, SOFT, { under: 1 }));
      break;
    }
    case "egitim": {
      add(box(2, 2, 6.6, 1.8, 1.7, "n", { win: 1 }), box(2, 3.8, 1.8, 3.4, 1.7, "n", { win: 1 }));
      if (s > 0) add(box(6.8, 3.8, 1.8, 3.4, 1.7, "n", { win: 1 }));
      add(flat(3.8, 3.8, 3, 3.4, SOFT), line([5.3, 8, 0], [5.3, 8, 2.6], { wd: 1.4 }), line([5.3, 8, 2.6], [5.9, 8, 2.45], { wd: 4, c: "#7A1128" }));
      break;
    }
    default: {
      add(box(2.4, 2.4, 3.6, 3, 1.8, "n", { win: 1 }), box(6.4, 4, 2.6, 3, 1.1, "n"));
      if (s > 0) add(box(2.8, 6.4, 2.4, 1.6, 0.8, "g"));
    }
  }
  return out;
}

const RISK: Record<string, number[]> = {
  ges: [9.3, 5.9, 1.7, 2], res: [8, 6.8, 2.3, 2.1], fabrika: [8, 4.3, 1.9, 1.9], depo: [1.8, 6.3, 7.6, 1.5],
  santiye: [2, 2, 5.5, 4.5], avm: [1.8, 6.9, 3.6, 1.2], ofis: [2.6, 5.6, 3, 1.4], otel: [4.3, 6.6, 4.2, 2.4], egitim: [3.8, 3.8, 3, 3.4], diger: [6.1, 3.7, 3.2, 3.6],
};

// Her işaretçi: çizim parçaları + numaralı iğnenin duracağı nokta.
export function markerDef(kind: string, scene: string, size: number): { prims: Prim[]; pin: number[] } | null {
  const mast = (x: number, y: number, h: number, base: Prim[], tone = "#7A1128") => ({
    prims: [...base, line([x, y, 0.4], [x, y, h], { wd: 2, c: tone }), box(x - 0.22, y - 0.22, 0.44, 0.44, 0.3, "dt", { z: h, ord: x + y + 0.4 })],
    pin: [x, y, h + 0.3],
  });
  switch (kind) {
    case "mik": return mast(11, 1.2, 4, [box(10.55, 0.75, 0.9, 0.9, 0.45, "dt")]);
    case "mid": return mast(11, 8.4, 2.8, [box(10.7, 8.1, 0.6, 0.6, 0.4, "dt")]);
    case "mia": return mast(1, 5.4, 3, [box(0.45, 4.9, 1.1, 1.5, 0.5, "dt"), box(0.75, 6.4, 0.5, 0.5, 0.12, "d")]);
    case "mas": return { prims: [box(10.75, 4.45, 0.5, 0.5, 1.5, "dt"), box(10.65, 4.35, 0.7, 0.7, 0.22, "d", { z: 1.5, ord: 15.9 })], pin: [11, 4.7, 1.75] };
    case "vision": return { prims: [box(8.7, 10.7, 0.5, 0.4, 1.3, "g"), box(8.66, 10.66, 0.58, 0.48, 0.34, "dt", { z: 1.3, ord: 19.9 })], pin: [8.95, 10.9, 1.7] };
    case "gate": return {
      prims: [flat(4.4, 9.9, 2, 2.1, ROAD), box(4.4, 11, 0.3, 0.3, 0.9, "dt"), box(6.1, 11, 0.3, 0.3, 0.9, "g"), line([4.55, 11.15, 0.8], [6.25, 11.15, 0.8], { wd: 3, c: "#7A1128" })],
      pin: [5.4, 11.15, 1],
    };
    case "kabin": return {
      prims: [box(6.9, 10.3, 1.2, 1.2, 1, "n", { win: 1 }), box(6.8, 10.2, 1.4, 1.4, 0.16, "dt", { z: 1, ord: 18.95 }),],
      pin: [7.5, 10.9, 1.2],
    };
    case "devriye": return {
      prims: [{ k: "path", pts: [[1.2, 9.8], [1.2, 1], [10.2, 1], [10.2, 9.8], [1.2, 9.8]] }, ...[[1.2, 1], [10.2, 1], [10.2, 9.8], [1.2, 9.8]].map(([x, y]) => ({ k: "dot", x, y })),
],
      pin: [10.2, 1, 0.3],
    };
    case "bekci": return { prims: [box(3.3, 10.9, 0.42, 0.34, 0.95, "d"), box(3.36, 10.93, 0.3, 0.28, 0.3, "n", { z: 0.95, ord: 14.6 })], pin: [3.5, 11.05, 1.3] };
    case "kamera": {
      const pr: Prim[] = [];
      for (const [x, y, dx, dy] of [[0.5, 0.5, 1, 1], [11.5, 11.5, -1, -1], [0.5, 11.5, 1, -1]].slice(0, 2 + (size > 0 ? 1 : 0))) {
        pr.push({ k: "cone", x, y, dx, dy }, line([x, y, 0], [x, y, 2.2], { wd: 1.6 }), box(x - 0.18, y - 0.18, 0.36, 0.36, 0.22, "dt", { z: 2.2, ord: x + y + 0.3 }));
      }
      return { prims: pr, pin: [0.5, 0.5, 2.5] };
    }
    case "risk": { const [x, y, w, d] = RISK[scene] || RISK.diger; return { prims: [flat(x, y, w, d, "url(#hz)", { stroke: "#C99700", top: 1 })], pin: [x + w / 2, y + d / 2, 0.2] }; }
    case "egitim": return { prims: [box(1, 10.3, 1.5, 1.2, 0.75, "n", { win: 1 }), box(0.9, 10.2, 1.7, 1.4, 0.15, "y", { z: 0.75, ord: 12.75 })], pin: [1.75, 10.9, 0.95] };
    case "vr": return { prims: [box(3, 10.5, 0.9, 0.9, 0.6, "y")], pin: [3.45, 10.95, 0.65] };
    case "acil": return { prims: [flat(0.5, 7.9, 1.4, 1.4, "#FFDD5C", { stroke: "#C99700", top: 1 }), line([1.2, 8.3, 0.02], [1.2, 8.9, 0.02], { wd: 2.4, c: "#5C4500" }), line([0.9, 8.6, 0.02], [1.5, 8.6, 0.02], { wd: 2.4, c: "#5C4500" })], pin: [1.2, 8.6, 0.2] };
  }
  return null;
}

function draw(p: Prim, i: number): React.ReactNode {
  const sw = 1;
  if (p.k === "flat") {
    const q = pts([P(p.x, p.y), P(p.x + p.w, p.y), P(p.x + p.w, p.y + p.d), P(p.x, p.y + p.d)]);
    return <polygon key={i} points={q} fill={p.fill} stroke={p.stroke || "none"} strokeWidth={1} strokeDasharray={p.stroke ? "4 3" : undefined} />;
  }
  if (p.k === "box") {
    const { x, y, w, d, h } = p, z = p.z || 0, [t, l, r] = TONES[p.t];
    const wins: React.ReactNode[] = [];
    if (p.win && h >= 0.75) {
      const fl = Math.max(1, Math.floor(h / 0.75));
      for (let f = 0; f < fl; f++) {
        const z0 = z + 0.22 + f * (h / fl), z1 = z0 + Math.min(0.34, h / fl - 0.3);
        for (let b = 0.25; b + 0.4 <= w; b += 0.7) wins.push(<polygon key={"l" + f + b} points={pts([P(x + b, y + d, z1), P(x + b + 0.4, y + d, z1), P(x + b + 0.4, y + d, z0), P(x + b, y + d, z0)])} fill={INK} opacity={0.2} />);
        for (let b = 0.25; b + 0.4 <= d; b += 0.7) wins.push(<polygon key={"r" + f + b} points={pts([P(x + w, y + b, z1), P(x + w, y + b + 0.4, z1), P(x + w, y + b + 0.4, z0), P(x + w, y + b, z0)])} fill={INK} opacity={0.3} />);
      }
    }
    return (
      <g key={i} stroke={INK} strokeWidth={sw} strokeLinejoin="round">
        <polygon points={pts([P(x, y + d, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x, y + d, z)])} fill={l} />
        <polygon points={pts([P(x + w, y, z + h), P(x + w, y + d, z + h), P(x + w, y + d, z), P(x + w, y, z)])} fill={r} />
        <polygon points={pts([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={t} />
        <g stroke="none">{wins}</g>
      </g>
    );
  }
  if (p.k === "panel") {
    const { x, y, w, d, z0, z1 } = p;
    const a = P(x, y, z1), b = P(x + w, y, z1), c = P(x + w, y + d, z0), e = P(x, y + d, z0);
    const m1 = P(x + w / 3, y, z1), m2 = P(x + w / 3, y + d, z0), m3 = P(x + (2 * w) / 3, y, z1), m4 = P(x + (2 * w) / 3, y + d, z0);
    const h1 = P(x, y + d / 2, (z0 + z1) / 2), h2 = P(x + w, y + d / 2, (z0 + z1) / 2);
    const g1 = P(x + w, y, 0), g2 = P(x + 0.1, y, 0), g3 = P(x + w, y + d, 0);
    return (
      <g key={i} stroke={INK} strokeWidth={sw} strokeLinejoin="round">
        <polyline points={pts([b, g1])} fill="none" /><polyline points={pts([a, g2])} fill="none" /><polyline points={pts([c, g3])} fill="none" />
        <polygon points={pts([a, b, c, e])} fill={TONES.p[0]} />
        <g stroke="#8E9BAA" strokeWidth={0.6}><polyline points={pts([m1, m2])} /><polyline points={pts([m3, m4])} /><polyline points={pts([h1, h2])} /></g>
      </g>
    );
  }
  if (p.k === "line") return <polyline key={i} points={pts([P(p.a[0], p.a[1], p.a[2]), P(p.b[0], p.b[1], p.b[2])])} stroke={p.c || INK} strokeWidth={p.wd || 1.4} strokeLinecap="round" fill="none" />;
  if (p.k === "blades") {
    const [hx, hy] = P(p.x, p.y, p.z);
    return (
      <g key={i} transform={`translate(${hx},${hy})`}>
        <g className="spin" stroke={INK} strokeWidth={2.6} strokeLinecap="round">
          {[90, 210, 330].map((a) => <line key={a} x1={0} y1={0} x2={+(Math.cos((a * Math.PI) / 180) * 30).toFixed(1)} y2={+(Math.sin((a * Math.PI) / 180) * 30).toFixed(1)} />)}
        </g>
        <circle r={3.2} fill="#fff" stroke={INK} />
      </g>
    );
  }
  if (p.k === "path") return <polyline key={i} points={pts(p.pts.map((q: number[]) => P(q[0], q[1], 0.02)))} fill="none" stroke="#7A1128" strokeWidth={1.4} strokeDasharray="2 5" strokeLinecap="round" />;
  if (p.k === "dot") { const [cx, cy] = P(p.x, p.y, 0.02); return <ellipse key={i} cx={cx} cy={cy} rx={5} ry={2.9} fill="#fff" stroke="#7A1128" strokeWidth={1.4} />; }
  if (p.k === "cone") {
    const L = 3.6, { x, y, dx, dy } = p;
    return <polygon key={i} points={pts([P(x, y), P(x + dx * L, y + dy * 0.6), P(x + dx * 0.6, y + dy * L)])} fill="#7A1128" opacity={0.1} />;
  }
  return null;
}

export interface MarkerIn { id: string; kind: string; co: "dt" | "ds" | "osgb"; n: number; ghost?: boolean }

export function IsoScene(props: {
  scene: string; size?: number; markers?: MarkerIn[]; selected?: string | null; onPick?: (id: string) => void;
  mini?: boolean; label?: string; svgRef?: React.Ref<SVGSVGElement>; animate?: boolean;
}) {
  const { scene, size = 1, markers = [], selected, onPick, mini } = props;
  const base = scenePrims(scene, size).map((p) => ({ p, key: keyOf(p), m: null as MarkerIn | null }));
  const pins: { m: MarkerIn; at: [number, number] }[] = [];
  for (const m of markers) {
    const def = markerDef(m.kind, scene, size); if (!def) continue;
    for (const p of def.prims) base.push({ p, key: p.k === "flat" || p.k === "cone" || p.k === "path" || p.k === "dot" ? (p.top ? -50 : -90) : keyOf(p), m });
    pins.push({ m, at: P(def.pin[0], def.pin[1], def.pin[2]) });
  }
  base.forEach((b) => { if (b.p.k === "flat" && !b.m) b.key = b.p.under ? -120 : -110; });
  base.sort((a, b) => a.key - b.key);
  const G = 12;
  const grid: React.ReactNode[] = [];
  if (!mini) for (let i = 2; i < G; i += 2) grid.push(<polyline key={"a" + i} points={pts([P(i, 0), P(i, G)])} />, <polyline key={"b" + i} points={pts([P(0, i), P(G, i)])} />);
  return (
    <svg ref={props.svgRef} xmlns="http://www.w3.org/2000/svg" viewBox={mini ? "-215 -70 430 320" : "-222 -128 444 392"} className={"iso" + (props.animate ? " iso-in" : "")} role="img" aria-label={props.label || "Temsili izometrik tesis görseli"}>
      <defs>
        <pattern id="hz" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="7" height="7" fill="#FFF3C2" /><rect width="3" height="7" fill="#F2B705" /></pattern>
      </defs>
      <polygon points={pts([P(0, 0), P(G, 0), P(G, G), P(0, G)])} fill={GROUND} stroke={mini ? "none" : "#D5CCC5"} strokeWidth={1} />
      {!mini && <polygon points={pts([P(G, 0), P(G, G), P(G, G, -0.35), P(G, 0, -0.35)])} fill="#E2DAD3" />}
      {!mini && <polygon points={pts([P(0, G), P(G, G), P(G, G, -0.35), P(0, G, -0.35)])} fill="#EBE5DF" />}
      <g stroke="#E6DFD9" strokeWidth={0.8} fill="none">{grid}</g>
      {base.map((b, i) => {
        const el = draw(b.p, i);
        if (!b.m) return <g key={"s" + i} className="pr" style={{ animationDelay: Math.min(i * 28, 700) + "ms" }}>{el}</g>;
        return <g key={b.m.id + i} className={"pr mk" + (b.m.ghost ? " ghost" : "")} onClick={onPick ? () => onPick(b.m!.id) : undefined}>{el}</g>;
      })}
      {pins.map(({ m, at }) => {
        const col = m.co === "dt" ? "#7A1128" : m.co === "ds" ? "#2A2022" : "#C99700", sel = selected === m.id;
        return (
          <g key={"pin" + m.id} className={"pin" + (m.ghost ? " ghost" : "")} transform={`translate(${at[0]},${at[1] - 16})`} onClick={onPick ? () => onPick(m.id) : undefined}
            role={onPick ? "button" : undefined} tabIndex={onPick ? 0 : undefined} aria-label={onPick ? `${m.n} numaralı öğeyi aç` : undefined}
            onKeyDown={onPick ? (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(m.id); } } : undefined}>
            <circle r={26} fill="transparent" />
            <line x1={0} y1={10} x2={0} y2={16} stroke={col} strokeWidth={1.4} />
            <circle r={11} fill={sel ? col : "#fff"} stroke={col} strokeWidth={2} strokeDasharray={m.ghost ? "3 3" : undefined} />
            <text y={4.2} textAnchor="middle" fontSize={12} fontWeight={700} fontFamily="'Be Vietnam Pro',Arial,sans-serif" fill={sel ? (m.co === "osgb" ? "#2A2022" : "#fff") : "#2A2022"}>{m.n}</text>
          </g>
        );
      })}
    </svg>
  );
}

// ---------- küçük ürün/hizmet görselleri ----------
const GLYPH: Record<string, () => Prim[]> = {
  kamera: () => [{ k: "cone", x: 0, y: 0, dx: 1, dy: 1 }, line([0, 0, 0], [0, 0, 2.2], { wd: 1.8 }), box(-0.25, -0.25, 0.75, 0.5, 0.34, "dt", { z: 2.2, ord: 1 })],
  devriye: () => [{ k: "path", pts: [[0, 0], [3, 0], [3, 2.4], [0, 2.4], [0, 0]] }, ...[[0, 0], [3, 0], [3, 2.4], [0, 2.4]].map(([x, y]) => ({ k: "dot", x, y })),
    box(1.15, 1.0, 0.7, 0.14, 1.2, "d"), box(1.22, 1.14, 0.56, 0.03, 0.95, "dt", { z: 0.12, ord: 3.6 })],
  bekci: () => [box(0, 0, 0.75, 0.55, 1.3, "d"), box(0.1, 0.05, 0.55, 0.45, 0.5, "n", { z: 1.3, ord: 2 }), box(0.05, 0.02, 0.65, 0.5, 0.14, "d", { z: 1.8, ord: 2.1 })],
  izci: () => [box(0, 0, 2, 0.14, 1.35, "d"), box(0.12, 0.14, 1.76, 0.03, 1.05, "dt", { z: 0.15, ord: 1.5 }), box(2.4, 0.5, 0.6, 0.12, 1, "d")],
  access: () => [box(0, 0, 0.4, 1.3, 1, "g"), box(1.5, 0, 0.4, 1.3, 1, "g"), line([0.4, 0.65, 0.7], [1.5, 0.65, 0.7], { wd: 3.2, c: "#7A1128" }), box(0.05, 1.3, 0.3, 0.08, 0.35, "dt", { z: 0.55, ord: 3 })],
  one: () => [box(0, 0, 0.8, 0.4, 1.3, "d"), box(0.25, 0.4, 0.3, 0.05, 0.3, "dt", { z: 0.7, ord: 2 }), line([0.4, 0.2, 1.3], [0.4, 0.2, 1.75], { wd: 2 })],
  oneosgb: () => [box(0, 0, 0.8, 0.4, 1.3, "d"), box(0.25, 0.4, 0.3, 0.05, 0.3, "y", { z: 0.7, ord: 2 }), line([0.4, 0.2, 1.3], [0.4, 0.2, 1.75], { wd: 2 })],
  lidar: () => [{ k: "cone", x: 0, y: 0, dx: 1, dy: 1 }, { k: "cone", x: 0, y: 0, dx: -1, dy: 1 }, { k: "cone", x: 0, y: 0, dx: 1, dy: -1 }, line([0, 0, 0], [0, 0, 1.6], { wd: 2 }), box(-0.3, -0.3, 0.6, 0.6, 0.45, "d", { z: 1.6, ord: 1 })],
  sensor: () => [box(0, 0, 0.7, 0.7, 0.25, "n"), box(0.2, 0.2, 0.3, 0.3, 0.1, "dt", { z: 0.25, ord: 0.9 }), box(1.4, 0.3, 0.7, 0.7, 0.25, "n"), box(1.6, 0.5, 0.3, 0.3, 0.1, "dt", { z: 0.25, ord: 2.7 }), box(0.5, 1.5, 0.7, 0.7, 0.25, "n"), box(0.7, 1.7, 0.3, 0.3, 0.1, "dt", { z: 0.25, ord: 2.9 })],
  bulut: () => [{ k: "path", pts: [[0.4, 0.4], [2.2, 0.6], [1.1, 2.1], [0.4, 0.4]] }, box(0, 0, 0.8, 0.8, 0.9, "n", { win: 1 }), box(1.8, 0.2, 0.8, 0.8, 1.4, "n", { win: 1 }), box(0.7, 1.7, 0.8, 0.8, 0.7, "dt")],
  saglik: () => [box(0, 0, 2.1, 1, 1, "n"), box(2.1, 0, 0.7, 1, 0.7, "y"), line([1.05, 1, 0.3], [1.05, 1, 0.8], { wd: 4, c: "#C99700" }), line([0.8, 1, 0.55], [1.3, 1, 0.55], { wd: 4, c: "#C99700" })],
  ucgoz: () => [box(0, 0, 1.3, 0.12, 1.6, "n"), box(0.4, 0, 0.5, 0.16, 0.2, "y", { z: 1.5, ord: 1 }), line([0.25, 0.13, 1.15], [1.05, 0.13, 1.15], { wd: 2 }), line([0.25, 0.13, 0.8], [1.05, 0.13, 0.8], { wd: 2 }), line([0.25, 0.13, 0.45], [0.8, 0.13, 0.45], { wd: 2 })],
  davranis: () => [box(0, 0.2, 0.45, 0.4, 1, "n"), box(0.8, 0, 0.45, 0.4, 1.3, "y"), box(1.6, 0.2, 0.45, 0.4, 1, "n")],
  dijital: () => [box(0, 0, 2, 0.14, 1.35, "d"), box(0.12, 0.14, 1.76, 0.03, 1.05, "y", { z: 0.15, ord: 1.5 })],
  taseron: () => [box(0, 0, 1.4, 1.2, 1.1, "n", { win: 1 }), box(1.9, 0.5, 0.8, 0.8, 0.6, "y"), line([1.4, 0.9, 0.2], [1.9, 0.9, 0.2], { wd: 2 })],
  risk: () => [flat(0, 0, 2.6, 2.2, "url(#hz)", { stroke: "#C99700" }), line([1.3, 1.1, 0], [1.3, 1.1, 1.3], { wd: 1.8 }), box(0.95, 1.05, 0.7, 0.1, 0.7, "y", { z: 1.1, ord: 3 })],
  aim: () => { const desk = box(0, 0, 2.4, 0.9, 0.6, "n"); return [...on(desk, box(0.15, 0.1, 0.95, 0.1, 0.75, "dt", { z: 0.6 }), box(1.3, 0.1, 0.95, 0.1, 0.75, "dt", { z: 0.6 })), box(0.85, 1.3, 0.7, 0.6, 0.45, "d")]; },
  uzman: () => { const brim = box(0, 0, 1.7, 1.7, 0.12, "y"); return on(brim, box(0.25, 0.25, 1.2, 1.2, 0.6, "y", { z: 0.12 }), box(0.72, 0.25, 0.26, 1.2, 0.12, "n", { z: 0.72 })); },
  hekim: () => { const b = box(0, 0, 1.7, 1.2, 1, "n"); return [...on(b, box(0.5, 0, 0.7, 1.2, 0.14, "y", { z: 1 })), line([1.7, 0.6, 0.3], [1.7, 0.6, 0.8], { wd: 4, c: "#C99700" }), line([1.7, 0.3, 0.55], [1.7, 0.9, 0.55], { wd: 4, c: "#C99700" })]; },
  akademi: () => { const a = box(0, 0, 1.8, 1.3, 0.3, "n"); return on(a, box(0.1, 0.05, 1.8, 1.3, 0.3, "y", { z: 0.3 }), box(-0.05, 0.1, 1.8, 1.3, 0.3, "n", { z: 0.6 }), box(0.3, 0.3, 1.1, 0.8, 0.12, "d", { z: 0.9 })); },
  vr: () => { const s = box(0.3, 0.3, 0.5, 0.5, 0.9, "n"); return on(s, box(0, 0.2, 1.1, 0.7, 0.5, "y", { z: 0.9 }), box(0.1, 0.9, 0.9, 0.06, 0.3, "d", { z: 1 })); },
};
const corners = (p: Prim): [number, number][] => {
  if (p.k === "box") { const z = p.z || 0; return [0, 1].flatMap((a) => [0, 1].flatMap((b) => [0, 1].map((c) => P(p.x + a * p.w, p.y + b * p.d, z + c * p.h)))); }
  if (p.k === "flat") return [P(p.x, p.y), P(p.x + p.w, p.y), P(p.x + p.w, p.y + p.d), P(p.x, p.y + p.d)];
  if (p.k === "line") return [P(p.a[0], p.a[1], p.a[2]), P(p.b[0], p.b[1], p.b[2])];
  if (p.k === "path") return p.pts.map((q: number[]) => P(q[0], q[1]));
  if (p.k === "dot") { const [x, y] = P(p.x, p.y); return [[x - 5, y - 3], [x + 5, y + 3]]; }
  if (p.k === "cone") return [P(p.x, p.y), P(p.x + p.dx * 3.6, p.y + p.dy * 0.6), P(p.x + p.dx * 0.6, p.y + p.dy * 3.6)];
  return [];
};
export function Glyph({ id, marker, co, big }: { id: string; marker?: string; co: "dt" | "ds" | "osgb"; big?: boolean }) {
  let prims: Prim[] = (GLYPH[id] || (marker && GLYPH[marker]))?.() || (marker && markerDef(marker, "diger", 1)?.prims.filter((p) => !(p.k === "flat" && p.fill === ROAD))) || [];
  if (!prims.length) prims = [box(0, 0, 1.4, 1.4, 1, co === "dt" ? "dt" : co === "ds" ? "d" : "y")];
  const all = prims.flatMap(corners), xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const s = Math.max(x1 - x0, y1 - y0, 44) + 14, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  const sorted = prims.map((p) => ({ p, key: p.k === "flat" || p.k === "cone" || p.k === "path" || p.k === "dot" ? -90 : keyOf(p) })).sort((a, b) => a.key - b.key);
  return (
    <span className={"glyph " + co + (big ? " big" : "")} aria-hidden="true">
      <svg viewBox={`${(cx - s / 2).toFixed(1)} ${(cy - s / 2).toFixed(1)} ${s.toFixed(1)} ${s.toFixed(1)}`}>
        <defs><pattern id="hz" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><rect width="7" height="7" fill="#FFF3C2" /><rect width="3" height="7" fill="#F2B705" /></pattern></defs>
        {sorted.map((b, i) => draw(b.p, i))}
      </svg>
    </span>
  );
}

// SVG'yi PDF için PNG'ye çevirir.
export function svgToPng(svg: SVGSVGElement, w = 800): Promise<string> {
  return new Promise((res, rej) => {
    const clone = svg.cloneNode(true) as SVGSVGElement;
    const vb = svg.viewBox.baseVal, h = Math.round((w * vb.height) / vb.width);
    clone.setAttribute("width", String(w)); clone.setAttribute("height", String(h));
    const src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(clone));
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = w; c.height = h;
        const g = c.getContext("2d")!; g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, 0, 0, w, h);
        res(c.toDataURL("image/png"));
      } catch (e) { rej(e); }
    };
    img.onerror = rej; img.src = src;
  });
}
