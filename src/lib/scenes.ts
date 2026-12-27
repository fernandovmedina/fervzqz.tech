// Animated 3D figures for the backgrounds: surfaces z = f(x, y, t), densities
// f(x, y, z) and orbits, drawn as wireframes on a 2D canvas. Loaded on demand by
// components/MathScene3D.tsx. World axes: x right, y away from the viewer, z up.
import type { SceneName } from "@/data/math";

type Vec = [number, number, number];
type View = { pitch: number; yaw: number; scale: number; lift?: number };

const TAU = Math.PI * 2;
// Dark violet to near white. Lines are grouped by shade so a frame needs few strokes.
const SHADES = ["#4c1d95", "#6d28d9", "#8b5cf6", "#a78bfa", "#c4b5fd", "#f5f3ff"];
const ALPHAS = [0.28, 0.42, 0.58, 0.72, 0.86, 1];

export class Pen {
  private sin = [0, 0];
  private cos = [1, 1];
  private view: View = { pitch: 0, yaw: 0, scale: 1 };

  constructor(
    private ctx: CanvasRenderingContext2D,
    private w: number,
    private h: number,
  ) {}

  look(view: View) {
    this.view = view;
    this.sin = [Math.sin(view.yaw), Math.sin(view.pitch)];
    this.cos = [Math.cos(view.yaw), Math.cos(view.pitch)];
  }

  /** Perspective projection to canvas pixels. The third value is the zoom at that depth. */
  at(x: number, y: number, z: number): Vec {
    const across = x * this.cos[0] - y * this.sin[0];
    const away = x * this.sin[0] + y * this.cos[0];
    const up = z * this.cos[1] + away * this.sin[1];
    const depth = away * this.cos[1] - z * this.sin[1];
    const zoom = 14 / Math.max(2, 14 + depth);
    const unit = Math.min(this.w, this.h * 1.45) * this.view.scale * zoom;
    return [this.w / 2 + across * unit, this.h / 2 - (up + (this.view.lift ?? 0)) * unit, zoom];
  }

  /** Wireframe of z = f(x, y) over a square. `tone` maps a height to a shade from 0 to 1. */
  surface(f: (x: number, y: number) => number, half: number, cells: number, tone: (z: number) => number) {
    const paths = SHADES.map(() => new Path2D());
    const grid: [number, number, number][] = [];
    const size = cells + 1;
    for (let j = 0; j < size; j++) {
      for (let i = 0; i < size; i++) {
        const x = (i / cells) * 2 * half - half;
        const y = (j / cells) * 2 * half - half;
        const z = f(x, y);
        const [sx, sy] = this.at(x, y, z);
        // Fade towards the rim so the sheet has no hard edge.
        const rim = 1 - Math.min(1, Math.hypot(x, y) / (half * 1.25)) ** 3;
        grid.push([sx, sy, Math.max(0, Math.min(0.999, tone(z))) * rim]);
      }
    }
    const join = (a: number, b: number) => {
      const path = paths[Math.floor(((grid[a][2] + grid[b][2]) / 2) * SHADES.length)];
      path.moveTo(grid[a][0], grid[a][1]);
      path.lineTo(grid[b][0], grid[b][1]);
    };
    for (let j = 0; j < size; j++) {
      for (let i = 0; i < size; i++) {
        const k = j * size + i;
        if (i < cells) join(k, k + 1);
        if (j < cells) join(k, k + size);
      }
    }
    this.ctx.lineWidth = 1;
    paths.forEach((path, i) => {
      this.ctx.globalAlpha = ALPHAS[i];
      this.ctx.strokeStyle = SHADES[i];
      this.ctx.stroke(path);
    });
  }

  line(points: Vec[], color: string, width = 1, alpha = 1) {
    if (points.length < 2) return;
    this.ctx.globalAlpha = alpha;
    this.ctx.strokeStyle = color;
    this.ctx.lineWidth = width;
    this.ctx.beginPath();
    points.forEach((p, i) => {
      const [x, y] = this.at(...p);
      if (i) this.ctx.lineTo(x, y);
      else this.ctx.moveTo(x, y);
    });
    this.ctx.stroke();
  }

  ball([x, y, z]: Vec, radius: number, color: string, alpha = 1) {
    const [sx, sy, zoom] = this.at(x, y, z);
    this.ctx.globalAlpha = alpha;
    this.ctx.fillStyle = color;
    this.ctx.beginPath();
    this.ctx.arc(sx, sy, radius * zoom, 0, TAU);
    this.ctx.fill();
  }

  /** Many small points in one colour. */
  dust(points: Vec[], color: string, size: number, alpha: number) {
    this.ctx.globalAlpha = alpha;
    this.ctx.fillStyle = color;
    for (const p of points) {
      const [x, y, zoom] = this.at(...p);
      const s = size * zoom ** 2;
      this.ctx.fillRect(x - s / 2, y - s / 2, s, s);
    }
  }
}

/** Draws one frame. `t` is in seconds; `tilt` is the pointer position, each axis from -1 to 1. */
export type Scene = (pen: Pen, t: number, tilt: [number, number]) => void;

const steps = (n: number) => Array.from({ length: n }, (_, i) => i);

/** Same numbers on every visit, so the figures do not change between loads. */
function random(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

/** Two masses in orbit: the sum of their potential wells plus the spiral waves they radiate. */
function spacetime(): Scene {
  const omega = 0.7;
  const radius = 1.25;
  return (pen, t, [mx, my]) => {
    const a = omega * t;
    const [px, py] = [radius * Math.cos(a), radius * Math.sin(a)];
    const f = (x: number, y: number) => {
      const wells = -1.15 / Math.hypot(x - px, y - py, 0.55) - 0.85 / Math.hypot(x + px, y + py, 0.45);
      const r = Math.hypot(x, y);
      // Gravitational waves are quadrupolar: they turn at twice the orbital frequency.
      const wave = (0.34 * Math.cos(2 * Math.atan2(y, x) - 2 * a + 2.1 * r) * r * r) / (6 + r * r * 1.35);
      return wells + wave;
    };
    pen.look({ pitch: 0.5 + my * 0.08, yaw: 0.35 + mx * 0.15, scale: 0.105, lift: 0.5 });
    pen.surface(f, 6.5, 58, (z) => 0.34 - z * 0.27);
    pen.ball([px, py, f(px, py) + 0.35], 9, "#ffffff");
    pen.ball([-px, -py, f(-px, -py) + 0.3], 7, "#c4b5fd");
  };
}

/** Lorenz attractor, slowly turning, with a bright point running along it. */
function lorenz(): Scene {
  const f = ([x, y, z]: Vec): Vec => [10 * (y - x), x * (28 - z) - y, x * y - (8 / 3) * z];
  const add = (p: Vec, k: Vec, h: number): Vec => [p[0] + k[0] * h, p[1] + k[1] * h, p[2] + k[2] * h];
  let p: Vec = [2, 3, 20];
  const path: Vec[] = [];
  for (let i = 0; i < 3200; i++) {
    const k1 = f(p);
    const k2 = f(add(p, k1, 0.005));
    const k3 = f(add(p, k2, 0.005));
    const k4 = f(add(p, k3, 0.01));
    p = [0, 1, 2].map((j) => p[j] + (0.01 / 6) * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])) as Vec;
    path.push([p[0] / 7, p[1] / 7, (p[2] - 25) / 7]);
  }
  return (pen, t, [mx, my]) => {
    pen.look({ pitch: 0.12 + my * 0.12, yaw: 0.5 + t * 0.12 + mx * 0.2, scale: 0.125 });
    pen.line(path, "#8b5cf6", 1, 0.5);
    const head = 300 + (Math.floor(t * 70) % (path.length - 300));
    for (const [length, alpha] of [[300, 0.35], [160, 0.6], [60, 1]]) {
      pen.line(path.slice(head - length, head), "#e9d5ff", 1.8, alpha);
    }
    pen.ball(path[head - 1], 5, "#ffffff");
  };
}

/** Electron clouds of hydrogen: points sampled from |ψ|² for several states. */
function orbital(): Scene {
  // Radial part, angular part in cos θ, and azimuthal number. Lengths in Bohr radii.
  const states: { R: (r: number) => number; P: (c: number) => number; m: number; size: number }[] = [
    { R: (r) => r * Math.exp(-r / 2), P: (c) => c, m: 0, size: 14 },
    { R: (r) => r * r * Math.exp(-r / 3), P: (c) => 3 * c * c - 1, m: 0, size: 26 },
    { R: (r) => r * r * Math.exp(-r / 3), P: (c) => 1 - c * c, m: 2, size: 26 },
    { R: (r) => r ** 3 * Math.exp(-r / 4), P: (c) => 5 * c ** 3 - 3 * c, m: 0, size: 42 },
  ];
  const COUNT = 2600;
  const clouds = states.map(({ R, P, m, size }, index) => {
    const rnd = random(97 + index * 31);
    // Rejection sampling: draw a value and keep it with probability density / peak.
    const sampler = (density: (v: number) => number, lo: number, hi: number) => {
      const peak = Math.max(...steps(400).map((i) => density(lo + ((hi - lo) * i) / 399)));
      return () => {
        for (;;) {
          const v = lo + (hi - lo) * rnd();
          if (rnd() * peak <= density(v)) return v;
        }
      };
    };
    const pickR = sampler((r) => (r * R(r)) ** 2, 0, size);
    const pickC = sampler((c) => P(c) ** 2, -1, 1);
    const pickPhi = sampler((phi) => Math.cos(m * phi) ** 2, 0, TAU);
    return steps(COUNT).map(() => {
      const [r, c, phi] = [(pickR() / size) * 4.4, pickC(), pickPhi()];
      const s = Math.sqrt(1 - c * c);
      return { p: [r * s * Math.cos(phi), r * s * Math.sin(phi), r * c] as Vec, plus: P(c) * Math.cos(m * phi) > 0 };
    });
  });
  return (pen, t, [mx, my]) => {
    const phase = t / 7;
    const from = clouds[Math.floor(phase) % clouds.length];
    const to = clouds[(Math.floor(phase) + 1) % clouds.length];
    // Hold each state, then move the cloud into the next one.
    const k = Math.max(0, ((phase % 1) - 0.72) / 0.28);
    const e = k * k * (3 - 2 * k);
    const [plus, minus]: Vec[][] = [[], []];
    for (let i = 0; i < COUNT; i++) {
      const [a, b] = [from[i].p, to[i].p];
      const p: Vec = [a[0] + (b[0] - a[0]) * e, a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e];
      ((e < 0.5 ? from[i] : to[i]).plus ? plus : minus).push(p);
    }
    pen.look({ pitch: 0.3 + my * 0.15, yaw: t * 0.25 + mx * 0.3, scale: 0.125 });
    pen.line([[0, 0, -4], [0, 0, 4]], "#ffffff", 1, 0.25);
    pen.dust(plus, "#a855f7", 2.4, 0.85);
    pen.dust(minus, "#e0e7ff", 2.2, 0.75);
    pen.ball([0, 0, 0], 3.5, "#ffffff");
  };
}

/** Re ψ of a free Gaussian wave packet: exact solution of the Schrödinger equation, ħ = m = 1. */
function packet(): Scene {
  const k = 3.2;
  const span = 1.5;
  return (pen, time, [mx, my]) => {
    const u = (time / 9) % 1;
    const t = (u * 2 - 1) * span;
    const fade = Math.min(1, u * 8, (1 - u) * 8);
    const spread = 1 + t * t;
    const f = (x: number, y: number) => {
      const rho = (x - k * t) ** 2 + y * y;
      const phase = (rho * t) / (2 * spread) - Math.atan(t) + k * x - (k * k * t) / 2;
      return ((1.9 * fade) / Math.sqrt(spread)) * Math.exp(-rho / (2 * spread)) * Math.cos(phase);
    };
    pen.look({ pitch: 0.55 + my * 0.08, yaw: -0.4 + mx * 0.15, scale: 0.105 });
    pen.surface(f, 6.2, 66, (z) => 0.2 + Math.abs(z) * 0.62);
  };
}

/** Two coherent sources, as in the double-slit experiment. */
function slits(): Scene {
  return (pen, t, [mx, my]) => {
    const wave = (x: number, y: number, s: number) => {
      const r = Math.hypot(x - s, y + 5.4);
      return Math.cos(3.4 * r - 2.6 * t) / Math.sqrt(1 + r * 0.7);
    };
    pen.look({ pitch: 0.62 + my * 0.08, yaw: 0.25 + mx * 0.15, scale: 0.105 });
    pen.surface((x, y) => 0.55 * (wave(x, y, -1.5) + wave(x, y, 1.5)), 6.2, 66, (z) => 0.3 + z * 0.75);
    pen.ball([-1.5, -5.4, 0.6], 5, "#ffffff");
    pen.ball([1.5, -5.4, 0.6], 5, "#ffffff");
  };
}

/** Planets on inclined ellipses. Their positions come from Kepler's equation. */
function orbits(): Scene {
  const bodies = [
    { a: 1.5, e: 0.2, i: 0.12, node: 0.4, size: 5 },
    { a: 2.5, e: 0.32, i: 0.5, node: 2.1, size: 7 },
    { a: 3.7, e: 0.45, i: -0.35, node: 4, size: 6 },
    { a: 5, e: 0.55, i: 0.85, node: 5.4, size: 8 },
  ].map((b) => {
    const place = (E: number): Vec => {
      const x = b.a * (Math.cos(E) - b.e);
      const y = b.a * Math.sqrt(1 - b.e ** 2) * Math.sin(E);
      const [yi, zi] = [y * Math.cos(b.i), y * Math.sin(b.i)];
      return [x * Math.cos(b.node) - yi * Math.sin(b.node), x * Math.sin(b.node) + yi * Math.cos(b.node), zi];
    };
    return { ...b, place, path: steps(121).map((s) => place((s / 120) * TAU)) };
  });
  const solve = (M: number, e: number) => {
    let E = M;
    for (let i = 0; i < 8; i++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    return E;
  };
  const plane = [1.5, 3, 4.5, 6].map((r) => steps(73).map((s): Vec => [r * Math.cos((s / 72) * TAU), r * Math.sin((s / 72) * TAU), 0]));
  return (pen, t, [mx, my]) => {
    pen.look({ pitch: 0.45 + my * 0.15, yaw: t * 0.05 + mx * 0.2, scale: 0.095 });
    plane.forEach((ring) => pen.line(ring, "#ffffff", 1, 0.13));
    for (const b of bodies) {
      pen.line(b.path, "#a78bfa", 1.2, 0.7);
      const M = ((t * 2.2) / b.a ** 1.5) % TAU;
      const p = b.place(solve(M, b.e));
      pen.line([p, [p[0], p[1], 0]], "#ffffff", 1, 0.35);
      pen.ball(p, b.size, "#ede9fe");
    }
    pen.ball([0, 0, 0], 22, "#a855f7", 0.3);
    pen.ball([0, 0, 0], 12, "#ffffff");
  };
}

/** A loss surface with several minima, and balls that follow -∇f from different starts. */
function landscape(): Scene {
  const f = (x: number, y: number) =>
    0.055 * (x * x + y * y) + 0.55 * Math.sin(1.25 * x + 0.4) * Math.cos(1.15 * y) - 1.1 * Math.exp(-((x - 1.6) ** 2 + (y + 1.2) ** 2) / 1.6);
  const h = 1e-3;
  const runs = ([[-5, 4.4], [4.8, 4.2], [-4.4, -4.6], [5, -4.4], [0.4, 5.2]] as [number, number][]).map(([x, y]) => {
    const path: Vec[] = [];
    for (let i = 0; i < 260; i++) {
      path.push([x, y, f(x, y) + 0.06]);
      const gx = (f(x + h, y) - f(x - h, y)) / (2 * h);
      const gy = (f(x, y + h) - f(x, y - h)) / (2 * h);
      x -= 0.045 * gx;
      y -= 0.045 * gy;
    }
    return path;
  });
  return (pen, t, [mx, my]) => {
    pen.look({ pitch: 0.6 + my * 0.08, yaw: 0.5 + Math.sin(t * 0.08) * 0.35 + mx * 0.15, scale: 0.105, lift: -0.3 });
    pen.surface(f, 5.8, 54, (z) => 0.18 + (z + 1.5) * 0.17);
    runs.forEach((path, i) => {
      const n = Math.min(path.length, Math.floor(((t * 34 + i * 60) % 340) + 2));
      pen.line(path.slice(0, n), "#ffffff", 2, 0.85);
      pen.ball(path[n - 1], 6, "#ffffff");
    });
  };
}

/** Normal density in two variables while their correlation changes. */
function bell(): Scene {
  return (pen, t, [mx, my]) => {
    const rho = 0.75 * Math.sin(t * 0.5);
    const q = 1 - rho * rho;
    const f = (x: number, y: number) =>
      (2.1 / Math.sqrt(q)) * Math.exp(-(x * x - 2 * rho * x * y + y * y) / (2 * q * 1.7));
    pen.look({ pitch: 0.42 + my * 0.08, yaw: 0.5 + t * 0.08 + mx * 0.15, scale: 0.11, lift: -0.9 });
    pen.surface(f, 5.6, 54, (z) => 0.12 + z * 0.3);
  };
}

/** Two-dimensional cosine patterns, the building blocks of a compressed video frame. */
function dct(): Scene {
  const modes = [[1, 1], [2, 1], [2, 2], [1, 3], [3, 2], [4, 1], [3, 3]];
  return (pen, t, [mx, my]) => {
    const phase = t / 3.5;
    const [a, b] = [modes[Math.floor(phase) % modes.length], modes[(Math.floor(phase) + 1) % modes.length]];
    const k = Math.max(0, ((phase % 1) - 0.5) * 2);
    const e = k * k * (3 - 2 * k);
    const half = 5;
    const mode = ([u, v]: number[], x: number, y: number) =>
      Math.cos(((x + half) / (2 * half)) * u * Math.PI) * Math.cos(((y + half) / (2 * half)) * v * Math.PI);
    pen.look({ pitch: 0.55 + my * 0.08, yaw: 0.6 + mx * 0.15, scale: 0.115 });
    pen.surface((x, y) => 0.95 * ((1 - e) * mode(a, x, y) + e * mode(b, x, y)), half, 50, (z) => 0.45 + z * 0.5);
  };
}

/** Waves leaving a vertical antenna. */
function antenna(): Scene {
  return (pen, t, [mx, my]) => {
    const f = (x: number, y: number) => {
      const r = Math.hypot(x, y);
      return (1.25 * Math.cos(2.8 * r - 3 * t)) / (1 + 0.55 * r);
    };
    pen.look({ pitch: 0.5 + my * 0.08, yaw: 0.4 + mx * 0.15, scale: 0.105 });
    pen.surface(f, 6.2, 62, (z) => 0.3 + z * 0.6);
    pen.line([[0, 0, 0], [0, 0, 2.8]], "#ffffff", 2, 0.9);
    pen.ball([0, 0, 2.8], 5, "#ffffff");
  };
}

/** Space around a black hole (Flamm's paraboloid, z = 2√(rₛ(r − rₛ))), with packets falling in. */
function blackhole(): Scene {
  const rs = 0.8;
  const rim = 6.4;
  const depth = (r: number) => 2 * Math.sqrt(rs * Math.max(0, r - rs)) - 2 * Math.sqrt(rs * (rim - rs));
  const at = (r: number, a: number): Vec => [r * Math.cos(a), r * Math.sin(a), depth(r)];
  // Closer rings near the horizon, where the surface is steepest.
  const rings = steps(19).map((i) => rs + (rim - rs) * (i / 18) ** 1.7);
  const circles = rings.map((r) => steps(97).map((s) => at(r, (s / 96) * TAU)));
  const spokes = steps(40).map((s) => rings.map((r) => at(r, (s / 40) * TAU)));
  // An illustrative spiral: it turns at the Keplerian rate while it sinks.
  const fall: { r: number; a: number }[] = [];
  let [r, a] = [rim * 0.97, 0];
  while (r > rs) {
    fall.push({ r, a });
    a += 0.16 / r ** 1.5;
    r -= 0.012 + 0.02 / r ** 2;
  }
  return (pen, t, [mx, my]) => {
    pen.look({ pitch: 0.5 + my * 0.1, yaw: t * 0.06 + mx * 0.2, scale: 0.1, lift: 1.6 });
    circles.forEach((c, i) => pen.line(c, SHADES[Math.max(1, 5 - Math.floor(i / 3))], i ? 1 : 2.5, i ? 0.75 - i * 0.03 : 1));
    spokes.forEach((s) => pen.line(s, "#8b5cf6", 1, 0.3));
    for (let k = 0; k < 7; k++) {
      const n = Math.floor((t * 45 + (k * fall.length) / 7) % fall.length);
      const turn = k * 2.4;
      const point = (i: number) => at(fall[i].r, fall[i].a + turn);
      pen.line(steps(Math.min(n, 45) + 1).map((j) => point(n - j)), "#ede9fe", 1.6, 0.6);
      pen.ball(point(n), 5, "#ffffff");
    }
  };
}

export const scenes: Record<SceneName, () => Scene> = {
  spacetime, lorenz, orbital, packet, slits, orbits, landscape, bell, dct, antenna, blackhole,
};
