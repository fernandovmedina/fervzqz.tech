// The figures and formulas behind each section and each project page.
import type { MathScene } from "@/components/MathBackdrop";
import type { GraphName } from "@/lib/graphs";

/** Animated 3D figures, defined in lib/scenes.ts. */
export type SceneName =
  | "spacetime"
  | "lorenz"
  | "orbital"
  | "packet"
  | "slits"
  | "orbits"
  | "landscape"
  | "bell"
  | "dct"
  | "antenna"
  | "blackhole";

// Formulas sit beside the centred headings, where there is room, and in the
// space under a section. Small screens only keep the one at the bottom.
const left = "hidden xl:block top-20 left-[5%]";
const right = "hidden xl:block top-32 right-[5%]";
const bottom = "bottom-6 left-1/2 -translate-x-1/2";
// Margins of the narrow Experience column, on wide screens only.
const sideLeft = "hidden min-[1400px]:block left-[2.5%]";
const sideRight = "hidden min-[1400px]:block right-[2.5%]";

// Inclinations, as if the formulas were written on planes in space.
const leanLeft = "rotateY(32deg) rotateX(8deg)";
const leanRight = "rotateY(-32deg) rotateX(8deg)";
const floor = "rotateX(36deg) rotateZ(-5deg)";
const slopeUp = "rotateX(28deg) rotateY(24deg) rotateZ(-7deg)";
const slopeDown = "rotateX(28deg) rotateY(-24deg) rotateZ(7deg)";

export const sectionMath = {
  hero: {
    scenes: [{ name: "spacetime", className: "left-1/2 -translate-x-1/2 -bottom-[14%] w-[1100px] h-[560px] md:w-[1700px] md:h-[760px] opacity-55" }],
    formulas: [
      { tex: String.raw`G_{\mu\nu} + \Lambda g_{\mu\nu} = \frac{8\pi G}{c^4}\, T_{\mu\nu}`, className: "hidden xl:block top-24 left-[3%]", tilt: leanLeft },
      { tex: String.raw`i\hbar\,\frac{\partial}{\partial t}\Psi(\mathbf r, t) = \hat H\, \Psi(\mathbf r, t)`, className: "hidden xl:block top-28 right-[3%]", tilt: leanRight },
      { tex: String.raw`ds^2 = g_{\mu\nu}\, dx^\mu dx^\nu`, className: "hidden xl:block top-[46%] left-[5%]", tilt: slopeUp },
      { tex: String.raw`E^2 = (pc)^2 + (mc^2)^2`, className: "hidden xl:block top-[48%] right-[5%]", tilt: slopeDown },
    ],
  },
  about: {
    scenes: [{ name: "lorenz", className: "w-[900px] h-[720px] -right-56 top-24 opacity-25 md:opacity-55" }],
    formulas: [
      { tex: String.raw`\begin{aligned}\dot x &= \sigma(y - x)\\ \dot y &= x(\rho - z) - y\\ \dot z &= xy - \beta z\end{aligned}`, className: left, tilt: leanLeft },
      { tex: String.raw`\frac{d^2 x^\mu}{d\tau^2} + \Gamma^\mu_{\alpha\beta}\frac{dx^\alpha}{d\tau}\frac{dx^\beta}{d\tau} = 0`, className: "hidden xl:block top-20 right-[5%]", tilt: leanRight },
      { tex: String.raw`S = \int \mathcal L\,(q, \dot q, t)\, dt, \quad \delta S = 0`, className: bottom, tilt: floor },
    ],
  },
  experience: {
    graph: "fourier",
    graphClass: "w-[1500px] max-w-none left-1/2 -translate-x-1/2 top-72",
    scenes: [
      { name: "orbital", className: "w-[760px] h-[700px] -right-64 md:-right-48 top-[48%] opacity-25 md:opacity-65" },
      { name: "packet", className: "w-[1500px] h-[640px] left-1/2 -translate-x-1/2 -bottom-28 opacity-20 md:opacity-35" },
    ],
    formulas: [
      { tex: String.raw`f(x) = \frac{4}{\pi}\sum_{k=0}^{\infty} \frac{\sin\big((2k+1)x\big)}{2k+1}`, className: left, tilt: leanLeft },
      { tex: String.raw`\hat f(\xi) = \int_{-\infty}^{\infty} f(x)\, e^{-2\pi i x \xi}\, dx`, className: right, tilt: leanRight },
      { tex: String.raw`\begin{aligned}ds^2 = &-\Big(1 - \tfrac{r_s}{r}\Big)c^2dt^2\\ &+ \Big(1 - \tfrac{r_s}{r}\Big)^{-1}dr^2\\ &+ r^2 d\Omega^2\end{aligned}`, className: `${sideLeft} top-[30%]`, tilt: leanLeft },
      { tex: String.raw`\Delta x\,\Delta p \ge \frac{\hbar}{2}`, className: `${sideRight} top-[36%]`, tilt: slopeDown },
      { tex: String.raw`[\hat x, \hat p] = i\hbar`, className: `${sideLeft} top-[52%]`, tilt: slopeUp },
      { tex: String.raw`\begin{aligned}\psi_{n\ell m} &= R_{n\ell}(r)\\ &\quad\times Y_\ell^m(\theta, \varphi)\end{aligned}`, className: `${sideRight} top-[78%]`, tilt: leanRight },
      { tex: String.raw`(i\gamma^\mu\partial_\mu - m)\,\psi = 0`, className: `${sideLeft} top-[74%]`, tilt: leanLeft },
      { tex: String.raw`i\hbar\,\frac{\partial \psi}{\partial t} = -\frac{\hbar^2}{2m}\nabla^2\psi`, className: bottom, tilt: floor },
    ],
  },
  stack: {
    scenes: [{ name: "orbits", className: "w-[1000px] h-[860px] -right-72 top-52 opacity-25 md:opacity-60" }],
    formulas: [
      { tex: String.raw`r(\theta) = \frac{a(1 - e^2)}{1 + e\cos\theta}`, className: left, tilt: leanLeft },
      { tex: String.raw`T^2 = \frac{4\pi^2}{GM}\, a^3`, className: right, tilt: leanRight },
      { tex: String.raw`\mathbf F = -\frac{GMm}{r^2}\,\hat{\mathbf r}`, className: bottom, tilt: floor },
    ],
  },
  projects: {
    scenes: [{ name: "landscape", className: "w-[1000px] h-[640px] md:w-[1700px] md:h-[1000px] left-1/2 -translate-x-1/2 top-24 opacity-20 md:opacity-40" }],
    formulas: [
      { tex: String.raw`\theta_{t+1} = \theta_t - \eta\, \nabla L(\theta_t)`, className: left, tilt: leanLeft },
      { tex: String.raw`\frac{\partial L}{\partial w} = \frac{\partial L}{\partial \hat y}\,\frac{\partial \hat y}{\partial w}`, className: right, tilt: leanRight },
      { tex: String.raw`\nabla f(x, y) = \left(\frac{\partial f}{\partial x}, \frac{\partial f}{\partial y}\right)`, className: bottom, tilt: floor },
    ],
  },
  // A detector's tracks, and the statistics of events that arrive at random.
  activity: {
    graph: "tracks",
    graphClass: "w-[1300px] max-w-none left-1/2 -translate-x-1/2 top-0 md:opacity-25!",
    formulas: [
      { tex: String.raw`P(N = k) = \frac{(\lambda t)^k}{k!}\, e^{-\lambda t}`, className: left, tilt: leanLeft },
      { tex: String.raw`H(X) = -\sum_{x} p(x)\,\log_2 p(x)`, className: right, tilt: leanRight },
      { tex: String.raw`f(t) = \lambda\, e^{-\lambda t}`, className: bottom, tilt: floor },
    ],
  },
  achievements: {
    graph: "primes",
    graphClass: "w-[1300px] max-w-none left-1/2 -translate-x-1/2 -top-4 md:opacity-25!",
    formulas: [
      { tex: String.raw`\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_{p} \frac{1}{1 - p^{-s}}`, className: left, tilt: leanLeft },
      { tex: String.raw`\pi(x) \sim \frac{x}{\ln x}`, className: right, tilt: leanRight },
      { tex: String.raw`S = k_B \ln \Omega`, className: bottom, tilt: floor },
    ],
  },
  education: {
    graph: "taylor",
    graphClass: "w-[1500px] max-w-none left-1/2 -translate-x-1/2 top-0",
    scenes: [{ name: "slits", className: "w-[1000px] h-[560px] md:w-[1700px] md:h-[820px] left-1/2 -translate-x-1/2 -bottom-24 opacity-25 md:opacity-45" }],
    formulas: [
      { tex: String.raw`\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n}{(2n+1)!}\, x^{2n+1}`, className: left, tilt: leanLeft },
      { tex: String.raw`f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}\,(x - a)^n`, className: right, tilt: leanRight },
      { tex: String.raw`P(x) = |\psi_1 + \psi_2|^2`, className: "hidden xl:block bottom-40 left-[6%]", tilt: slopeUp },
      { tex: String.raw`\lambda = \frac{h}{p}`, className: "hidden xl:block bottom-40 right-[8%]", tilt: slopeDown },
    ],
  },
  contact: {
    formulas: [
      { tex: String.raw`\begin{aligned}\nabla\cdot\mathbf E &= \rho/\varepsilon_0\\ \nabla\cdot\mathbf B &= 0\\ \nabla\times\mathbf E &= -\partial_t \mathbf B\\ \nabla\times\mathbf B &= \mu_0\mathbf J + \mu_0\varepsilon_0\,\partial_t\mathbf E\end{aligned}`, className: "hidden xl:block top-[28%] left-[5%]", tilt: leanLeft },
      { tex: String.raw`\langle x_b | e^{-i\hat H t/\hbar} | x_a \rangle = \int \mathcal D x\; e^{iS[x]/\hbar}`, className: "hidden xl:block top-[24%] right-[4%]", tilt: leanRight },
      { tex: String.raw`\left(\frac{\dot a}{a}\right)^2 = \frac{8\pi G}{3}\rho - \frac{kc^2}{a^2} + \frac{\Lambda c^2}{3}`, className: "hidden xl:block top-[50%] right-[5%]", tilt: slopeDown },
    ],
  },
  notFound: {
    scenes: [{ name: "blackhole", className: "w-[1000px] h-[760px] md:w-[1900px] md:h-[1100px] left-1/2 -translate-x-1/2 top-16 md:top-0 opacity-35 md:opacity-60" }],
    formulas: [
      { tex: String.raw`r_s = \frac{2GM}{c^2}`, className: "hidden xl:block top-28 left-[7%]", tilt: leanLeft },
      { tex: String.raw`T_H = \frac{\hbar c^3}{8\pi G M k_B}`, className: "hidden xl:block top-28 right-[7%]", tilt: leanRight },
      { tex: String.raw`\lim_{x \to 0^+} \frac{1}{x} = \infty`, className: "hidden min-[1400px]:block top-[52%] left-[5%]", tilt: slopeUp },
      { tex: String.raw`\text{page} \in \varnothing`, className: "hidden min-[1400px]:block top-[54%] right-[7%]", tilt: slopeDown },
    ],
  },
} satisfies Record<string, MathScene>;

type ProjectMath = { tex: string; note: string } & ({ graph: GraphName } | { scene: SceneName });

/** Each project page has a figure related to what the project does. */
export const projectMath: Record<string, ProjectMath> = {
  "alra-plastic": {
    graph: "flow",
    tex: String.raw`\frac{\partial \rho}{\partial t} + \nabla\cdot(\rho\,\mathbf v) = 0`,
    note: "Continuity equation: what enters the plant either stays or leaves.",
  },
  "ccecin-erp": {
    graph: "sphere",
    tex: String.raw`\begin{aligned}a &= \sin^2\tfrac{\Delta\varphi}{2} + \cos\varphi_1\cos\varphi_2\sin^2\tfrac{\Delta\lambda}{2}\\ d &= 2R\arcsin\sqrt{a}\end{aligned}`,
    note: "Haversine formula: the distance between two GPS positions.",
  },
  storix: {
    scene: "spacetime",
    tex: String.raw`C = \alpha\,F + (1 - \alpha)\,B`,
    note: "Alpha compositing: how a logo F is layered over the photo B of a garment.",
  },
  "tax-fraud-detection": {
    scene: "lorenz",
    tex: String.raw`\operatorname{tr}(A^k) = \sum_{i} (A^k)_{ii}`,
    note: "Closed walks of length k in a graph: money that returns to the account it left.",
  },
  klientra: {
    graph: "taylor",
    tex: String.raw`R_n = T - \sum_{k=1}^{n} p_k`,
    note: "The remainder of a sum: what a client still owes after n payments.",
  },
  "portfolio-site": {
    scene: "orbits",
    tex: String.raw`T^2 = \frac{4\pi^2}{GM}\, a^3`,
    note: "Kepler's third law: wider orbits take longer, like the rings of the tech stack.",
  },
  "hermes-agent": {
    graph: "tracks",
    tex: String.raw`r = \frac{p}{|q|\,B}`,
    note: "Particle tracks in a magnetic field. A detector, like Hermes, keeps only the events that matter.",
  },
  tindertec: {
    graph: "logistic",
    tex: String.raw`\frac{dN}{dt} = rN\left(1 - \frac{N}{K}\right)`,
    note: "Logistic growth: how something spreads through a campus.",
  },
  "netflix-clone": {
    scene: "dct",
    tex: String.raw`\begin{aligned}f_{uv}(x, y) = &\cos\!\left[\tfrac{\pi u}{N}\left(x + \tfrac{1}{2}\right)\right]\\ &\times\cos\!\left[\tfrac{\pi v}{N}\left(y + \tfrac{1}{2}\right)\right]\end{aligned}`,
    note: "Discrete cosine transform: compressed video is built from sums of these waves.",
  },
  "xray-diagnosis": {
    scene: "bell",
    tex: String.raw`P(y = k \mid x) = \frac{p(x \mid k)\,P(k)}{\sum_j p(x \mid j)\,P(j)}`,
    note: "Bayes' theorem: how evidence changes the probability of a diagnosis.",
  },
  "car-advisor": {
    scene: "landscape",
    tex: String.raw`\theta_{t+1} = \theta_t - \eta\, \nabla L(\theta_t)`,
    note: "Gradient descent: how many models learn from data, here from five starting points.",
  },
  "logic-exercises": {
    graph: "primes",
    tex: String.raw`T(n) = a\,T\!\left(\frac{n}{b}\right) + f(n)`,
    note: "The recurrence for divide and conquer, over an Ulam spiral of primes.",
  },
  "grandparents-app": {
    scene: "antenna",
    tex: String.raw`\nabla^2 \mathbf E = \frac{1}{c^2}\,\frac{\partial^2 \mathbf E}{\partial t^2}`,
    note: "The wave equation: how a phone call travels from an antenna.",
  },
};
