import * as THREE from "three";

// Each generator fills exactly `n` points (x, y, z) so the particle field can
// morph from any shape to any other by blending two position buffers.

export type ShapeName = "core" | "path" | "chip" | "waves" | "code" | "helix" | "globe";

const rand = (a = -1, b = 1) => a + Math.random() * (b - a);

function out(n: number) {
  return new Float32Array(n * 3);
}

function set(arr: Float32Array, i: number, x: number, y: number, z: number) {
  arr[i * 3] = x;
  arr[i * 3 + 1] = y;
  arr[i * 3 + 2] = z;
}

function fibSphere(i: number, n: number, r: number): [number, number, number] {
  const y = 1 - (i / Math.max(1, n - 1)) * 2;
  const rad = Math.sqrt(1 - y * y);
  const th = Math.PI * (3 - Math.sqrt(5)) * i;
  return [Math.cos(th) * rad * r, y * r, Math.sin(th) * rad * r];
}

/** Hero: a signal "planet" with an inner glow and two orbital rings. */
function core(n: number) {
  const a = out(n);
  const shell = Math.floor(n * 0.55);
  const inner = Math.floor(n * 0.15);
  for (let i = 0; i < n; i++) {
    if (i < shell) {
      const [x, y, z] = fibSphere(i, shell, 1.55 + rand(-0.03, 0.03));
      set(a, i, x, y, z);
    } else if (i < shell + inner) {
      const r = Math.cbrt(Math.random()) * 1.2;
      const v = new THREE.Vector3(rand(), rand(), rand()).normalize().multiplyScalar(r);
      set(a, i, v.x, v.y, v.z);
    } else {
      const ring = i % 2;
      const t = Math.random() * Math.PI * 2;
      const r = (ring ? 2.35 : 2.85) + rand(-0.06, 0.06);
      const v = new THREE.Vector3(Math.cos(t) * r, rand(-0.03, 0.03), Math.sin(t) * r);
      v.applyEuler(new THREE.Euler(ring ? 1.2 : 1.45, ring ? 0.3 : -0.5, ring ? 0.2 : 0.35));
      set(a, i, v.x, v.y, v.z);
    }
  }
  return a;
}

/** Journey: a winding pathway through five glowing milestones. */
export const pathNodes = [
  new THREE.Vector3(-3.2, -1.7, 0.4),
  new THREE.Vector3(-1.6, -0.5, -0.8),
  new THREE.Vector3(0, 0.1, 0.6),
  new THREE.Vector3(1.6, 0.9, -0.6),
  new THREE.Vector3(3.2, 1.9, 0.3),
];
function path(n: number) {
  const a = out(n);
  const curve = new THREE.CatmullRomCurve3(pathNodes, false, "catmullrom", 0.5);
  const along = Math.floor(n * 0.62);
  for (let i = 0; i < n; i++) {
    if (i < along) {
      const p = curve.getPointAt(Math.random());
      const s = 0.07 + Math.random() * Math.random() * 0.35;
      set(a, i, p.x + rand() * s, p.y + rand() * s, p.z + rand() * s);
    } else {
      const node = pathNodes[i % pathNodes.length];
      const v = new THREE.Vector3(rand(), rand(), rand()).normalize();
      const r = i % 3 === 0 ? 0.32 + rand(-0.02, 0.02) : Math.cbrt(Math.random()) * 0.22;
      set(a, i, node.x + v.x * r, node.y + v.y * r, node.z + v.z * r);
    }
  }
  return a;
}

/** Engineering: a microcontroller on a PCB with traces running out to vias. */
function chip(n: number) {
  const a = out(n);
  const half = 0.95;
  // Pre-build trace polylines (Manhattan routing) from the chip edges.
  const traces: THREE.Vector3[][] = [];
  const sides = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  for (const [sx, sy] of sides) {
    for (let k = 0; k < 7; k++) {
      const off = -0.75 + (k / 6) * 1.5;
      const start = new THREE.Vector3(sx ? sx * (half + 0.18) : off, sy ? sy * (half + 0.18) : off, 0);
      const len1 = 0.5 + Math.random() * 1.1;
      const mid = start.clone().add(new THREE.Vector3(sx * len1, sy * len1, 0));
      const bend = (Math.random() < 0.5 ? -1 : 1) * (0.3 + Math.random() * 0.8);
      const mid2 = mid.clone().add(new THREE.Vector3(sy ? bend : 0, sx ? bend : 0, 0));
      const len2 = 0.3 + Math.random() * 0.9;
      const end = mid2.clone().add(new THREE.Vector3(sx * len2, sy * len2, 0));
      traces.push([start, mid, mid2, end]);
    }
  }
  const body = Math.floor(n * 0.3);
  const pins = Math.floor(n * 0.08);
  const vias = Math.floor(n * 0.1);
  for (let i = 0; i < n; i++) {
    if (i < body) {
      // Chip body: filled top face plus a bright outline.
      if (i % 4 === 0) {
        const t = Math.random() * 4;
        const e = t % 1;
        const side = Math.floor(t);
        const x = side === 0 ? -half + e * 2 * half : side === 1 ? half : side === 2 ? half - e * 2 * half : -half;
        const y = side === 0 ? -half : side === 1 ? -half + e * 2 * half : side === 2 ? half : half - e * 2 * half;
        set(a, i, x, y, 0.12);
      } else {
        set(a, i, rand(-half, half), rand(-half, half), rand(0.05, 0.14));
      }
    } else if (i < body + pins) {
      const side = sides[i % 4];
      const k = Math.floor(Math.random() * 7);
      const off = -0.75 + (k / 6) * 1.5 + rand(-0.04, 0.04);
      const d = half + rand(0.02, 0.18);
      set(a, i, side[0] ? side[0] * d : off, side[1] ? side[1] * d : off, rand(0, 0.05));
    } else if (i < body + pins + vias) {
      const tr = traces[i % traces.length];
      const end = tr[3];
      const t = Math.random() * Math.PI * 2;
      const r = 0.09 + rand(-0.015, 0.015);
      set(a, i, end.x + Math.cos(t) * r, end.y + Math.sin(t) * r, 0);
    } else {
      const tr = traces[i % traces.length];
      const seg = Math.floor(Math.random() * 3);
      const p = tr[seg].clone().lerp(tr[seg + 1], Math.random());
      set(a, i, p.x + rand(-0.012, 0.012), p.y + rand(-0.012, 0.012), rand(-0.01, 0.01));
    }
  }
  return a;
}

/** Skills: interfering signal waves, like a spectrum. */
function waves(n: number) {
  const a = out(n);
  const cols = Math.ceil(Math.sqrt(n * 2.4));
  const rows = Math.ceil(n / cols);
  for (let i = 0; i < n; i++) {
    const c = i % cols;
    const r = Math.floor(i / cols);
    const x = (c / (cols - 1) - 0.5) * 8;
    const z = (r / Math.max(1, rows - 1) - 0.5) * 3.2;
    const y = Math.sin(x * 1.3 + z * 0.8) * 0.45 + Math.sin(x * 0.55 - z * 1.7) * 0.3;
    set(a, i, x, y, z);
  }
  return a;
}

/** Projects: the </> code symbol, sampled from text drawn on a canvas. */
function code(n: number) {
  const a = out(n);
  const W = 360;
  const H = 160;
  const pts: [number, number][] = [];
  if (typeof document !== "undefined") {
    const c = document.createElement("canvas");
    c.width = W;
    c.height = H;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#fff";
      ctx.font = "700 140px ui-monospace, Menlo, monospace";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("</>", W / 2, H / 2 + 6);
      const data = ctx.getImageData(0, 0, W, H).data;
      for (let y = 0; y < H; y += 2) for (let x = 0; x < W; x += 2) if (data[(y * W + x) * 4 + 3] > 128) pts.push([x, y]);
    }
  }
  for (let i = 0; i < n; i++) {
    if (pts.length) {
      const [px, py] = pts[Math.floor(Math.random() * pts.length)];
      set(a, i, ((px + rand(-1, 1)) / W - 0.5) * 6.2, -((py + rand(-1, 1)) / H - 0.5) * 2.75, rand(-0.25, 0.25));
    } else {
      const [x, y, z] = fibSphere(i, n, 1.6);
      set(a, i, x, y, z);
    }
  }
  return a;
}

/** Experience: a double helix, a timeline that twists upward. */
function helix(n: number) {
  const a = out(n);
  const rungs = Math.floor(n * 0.18);
  for (let i = 0; i < n; i++) {
    const t = Math.random();
    const ang = t * Math.PI * 7;
    const y = (t - 0.5) * 6.4;
    if (i < rungs) {
      const k = Math.floor(t * 34) / 34;
      const ak = k * Math.PI * 7;
      const yk = (k - 0.5) * 6.4;
      const s = Math.random() * 2 - 1;
      set(a, i, Math.cos(ak) * 1.05 * s, yk, Math.sin(ak) * 1.05 * s);
    } else {
      const strand = i % 2 ? 0 : Math.PI;
      const r = 1.05 + rand(-0.05, 0.05);
      set(a, i, Math.cos(ang + strand) * r, y + rand(-0.03, 0.03), Math.sin(ang + strand) * r);
    }
  }
  return a;
}

/** Contact: a wireframe globe with a bright point for Pune. */
function globe(n: number) {
  const a = out(n);
  const R = 1.9;
  const lines = Math.floor(n * 0.7);
  const pune = new THREE.Vector3().setFromSphericalCoords(R, THREE.MathUtils.degToRad(90 - 18.5), THREE.MathUtils.degToRad(73.85));
  for (let i = 0; i < n; i++) {
    if (i < lines) {
      const t = Math.random() * Math.PI * 2;
      if (i % 2) {
        const lat = (Math.floor(Math.random() * 11) - 5) * (Math.PI / 12);
        set(a, i, Math.cos(lat) * Math.cos(t) * R, Math.sin(lat) * R, Math.cos(lat) * Math.sin(t) * R);
      } else {
        const lon = Math.floor(Math.random() * 16) * (Math.PI / 8);
        set(a, i, Math.cos(t) * Math.cos(lon) * R, Math.sin(t) * R, Math.cos(t) * Math.sin(lon) * R);
      }
    } else if (i < lines + 220) {
      const v = new THREE.Vector3(rand(), rand(), rand()).normalize().multiplyScalar(Math.random() * 0.16);
      set(a, i, pune.x + v.x, pune.y + v.y, pune.z + v.z);
    } else {
      const [x, y, z] = fibSphere(i - lines, n - lines, R * (1.12 + Math.random() * 0.3));
      set(a, i, x, y, z);
    }
  }
  return a;
}

export const shapeBuilders: Record<ShapeName, (n: number) => Float32Array> = {
  core,
  path,
  chip,
  waves,
  code,
  helix,
  globe,
};
