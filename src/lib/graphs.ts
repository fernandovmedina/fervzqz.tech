// Mathematical figures for the page backgrounds. Every curve is computed from
// its equation at build time and shipped as plain SVG path data.
export const GRAPH_W = 1000;
export const GRAPH_H = 700;

export type Layer = {
  d: string;
  /** axis: faint guides · soft: secondary curves · main: the highlighted curve · dots: round points */
  kind: "axis" | "soft" | "main" | "dots";
};

type Point = [number, number];

const n = (v: number) => String(Math.round(v * 10) / 10);
const line = (pts: Point[]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${n(x)} ${n(y)}`).join("");
const dot = ([x, y]: Point) => `M${n(x)} ${n(y)}h0`;
const range = (count: number) => Array.from({ length: count }, (_, i) => i);
const sample = (from: number, to: number, steps: number, f: (t: number) => Point) =>
  range(steps + 1).map((i) => f(from + ((to - from) * i) / steps));

/** Partial sums of the Fourier series of a square wave. */
function fourier(): Layer[] {
  const wave = (terms: number) =>
    line(
      sample(0, 4 * Math.PI, 420, (x) => {
        let y = 0;
        for (let k = 0; k < terms; k++) y += Math.sin((2 * k + 1) * x) / (2 * k + 1);
        return [(x / (4 * Math.PI)) * 1000, 350 - y * (4 / Math.PI) * 190];
      }),
    );
  return [
    { d: "M0 350H1000M0 160H1000M0 540H1000M250 60V640M500 60V640M750 60V640", kind: "axis" },
    { d: wave(1) + wave(2) + wave(4), kind: "soft" },
    { d: wave(14), kind: "main" },
  ];
}

/** Ulam spiral: whole numbers wound in a square spiral, primes marked. */
function primes(): Layer[] {
  const isPrime = (k: number) => {
    if (k < 2) return false;
    for (let i = 2; i * i <= k; i++) if (k % i === 0) return false;
    return true;
  };
  let [x, y, dx, dy] = [0, 0, 1, 0];
  let d = "";
  let k = 1;
  for (let side = 1; side < 50; side++) {
    for (let turn = 0; turn < 2; turn++) {
      for (let s = 0; s < side; s++) {
        if (isPrime(k)) d += dot([500 + x * 14, 350 + y * 14]);
        k++;
        x += dx;
        y += dy;
      }
      [dx, dy] = [dy, -dx];
    }
  }
  return [{ d, kind: "dots" }];
}

/** sin x and its Taylor polynomials. */
function taylor(): Layer[] {
  const X = (x: number) => 500 + x * 62;
  const Y = (y: number) => 350 - y * 130;
  const poly = (degree: number) => {
    const pts: Point[] = [];
    for (const x of sample(-8, 8, 260, (t) => [t, 0]).map((p) => p[0])) {
      let [term, sum] = [x, x];
      for (let k = 3; k <= degree; k += 2) {
        term *= (-x * x) / (k * (k - 1));
        sum += term;
      }
      if (Math.abs(sum) < 2.6) pts.push([X(x), Y(sum)]);
    }
    return line(pts);
  };
  const ticks = range(5).map((i) => `M${n(X((i - 2) * Math.PI))} 342v16`).join("");
  return [
    { d: `M0 350H1000M500 20V680${ticks}`, kind: "axis" },
    { d: [1, 3, 5, 7, 9, 11].map(poly).join(""), kind: "soft" },
    { d: line(sample(-8, 8, 220, (x) => [X(x), Y(Math.sin(x))])), kind: "main" },
  ];
}

/** Charged particles in a magnetic field: dθ/ds = qB/p while the momentum p falls. */
function tracks(): Layer[] {
  const particle = (i: number, r0: number, q: number, turn: number) => {
    let [x, y, a] = [40 + i * 78, 350 + ((i * 3) % 5 - 2) * 34, turn];
    const pts: Point[] = [[x, y]];
    const length = r0 * 5.2;
    for (let k = 0; k < 130; k++) {
      a += (q * length) / 130 / (r0 * (1 - (0.86 * k) / 130));
      x += (Math.cos(a) * length) / 130;
      y += (Math.sin(a) * length) / 130;
      pts.push([x, y]);
    }
    return pts;
  };
  const all = [150, 46, 230, 34, 90, 420, 60, 120, 28, 190, 74, 40].map((r, i) =>
    particle(i, r, i % 3 === 1 ? 1 : -1, ((i * 5) % 7) * 0.12 - 0.3),
  );
  const big = (p: Point[], i: number) => [0, 2, 5, 7, 9].includes(i);
  return [
    { d: range(5).map((i) => `M0 ${282 + i * 34}H1000`).join(""), kind: "axis" },
    { d: all.filter((p, i) => !big(p, i)).map(line).join(""), kind: "soft" },
    { d: all.filter(big).map(line).join(""), kind: "main" },
    { d: all.map((p) => dot(p[0])).join(""), kind: "dots" },
  ];
}

/** Streamlines from a source to a sink: arcs of circles through both points. */
function flow(): Layer[] {
  const half = 330;
  const arc = (angle: number) => {
    const r = half / Math.sin(angle);
    const cy = half / Math.tan(angle);
    return [1, -1]
      .map((s) => line(sample(-angle, angle, 60, (t) => [500 + r * Math.sin(t), 350 - s * (r * Math.cos(t) - cy)])))
      .join("");
  };
  return [
    { d: "M0 350H1000", kind: "axis" },
    { d: [0.25, 0.75, 1.25, 1.6, 1.95].map(arc).join(""), kind: "soft" },
    { d: [0.5, 1].map(arc).join(""), kind: "main" },
    { d: dot([170, 350]) + dot([830, 350]), kind: "dots" },
  ];
}

/** Globe in orthographic projection with a great circle between two points. */
function sphere(): Layer[] {
  const R = 310;
  const lat0 = 0.42;
  const project = (lat: number, lon: number): Point => [
    500 + R * Math.cos(lat) * Math.sin(lon),
    350 - R * (Math.cos(lat0) * Math.sin(lat) - Math.sin(lat0) * Math.cos(lat) * Math.cos(lon)),
  ];
  const front = (lat: number, lon: number) =>
    Math.sin(lat0) * Math.sin(lat) + Math.cos(lat0) * Math.cos(lat) * Math.cos(lon) >= 0;
  const visible = (pts: [number, number][]) => {
    let d = "";
    let open = false;
    for (const [lat, lon] of pts) {
      const show = front(lat, lon);
      if (show) d += `${open ? "L" : "M"}${project(lat, lon).map(n).join(" ")}`;
      open = show;
    }
    return d;
  };
  const deg = Math.PI / 180;
  const parallels = range(11).map((i) => visible(sample(-180, 180, 100, (l) => [(i * 15 - 75) * deg, l * deg])));
  const meridians = range(24).map((i) => visible(sample(-90, 90, 60, (l) => [l * deg, i * 15 * deg])));
  const [a, b] = [[-12 * deg, -48 * deg], [48 * deg, 52 * deg]];
  const xyz = ([lat, lon]: number[]) => [Math.cos(lat) * Math.cos(lon), Math.cos(lat) * Math.sin(lon), Math.sin(lat)];
  const [A, B] = [xyz(a), xyz(b)];
  const w = Math.acos(A[0] * B[0] + A[1] * B[1] + A[2] * B[2]);
  const arc = sample(0, 1, 70, (t) => {
    const [x, y, z] = range(3).map((i) => (Math.sin((1 - t) * w) * A[i] + Math.sin(t * w) * B[i]) / Math.sin(w));
    return project(Math.asin(z), Math.atan2(y, x));
  });
  return [
    { d: parallels.join("") + meridians.join(""), kind: "axis" },
    { d: line(sample(0, 2 * Math.PI, 120, (t) => [500 + R * Math.cos(t), 350 + R * Math.sin(t)])), kind: "soft" },
    { d: line(arc), kind: "main" },
    { d: dot(arc[0]) + dot(arc[70]), kind: "dots" },
  ];
}

/** Logistic growth for several rates, all levelling off at the same capacity. */
function logistic(): Layer[] {
  const curve = (r: number) => line(sample(0, 10, 120, (t) => [t * 100, 600 - 480 / (1 + 40 * Math.exp(-r * t))]));
  return [
    { d: "M0 600H1000M0 120H1000M0 360H1000M60 40V660", kind: "axis" },
    { d: [0.45, 0.65, 0.9, 1.9, 3].map(curve).join(""), kind: "soft" },
    { d: curve(1.3), kind: "main" },
  ];
}

const builders = { fourier, primes, taylor, tracks, flow, sphere, logistic };

export type GraphName = keyof typeof builders;

const cache = new Map<GraphName, Layer[]>();

export function getGraph(name: GraphName): Layer[] {
  if (!cache.has(name)) cache.set(name, builders[name]());
  return cache.get(name)!;
}
