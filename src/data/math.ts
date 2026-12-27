// The figure and formulas behind each section and each project page.
import type { MathScene } from "@/components/MathBackdrop";
import type { GraphName } from "@/lib/graphs";

// Formulas sit beside the centred headings, where there is room, and in the
// space under a section. Small screens only keep the one at the bottom.
const left = "hidden lg:block top-20 left-[5%]";
const right = "hidden lg:block top-32 right-[5%]";
const bottom = "bottom-6 left-1/2 -translate-x-1/2";

export const sectionMath = {
  hero: {
    formulas: [
      { tex: String.raw`\frac{\partial^2 u}{\partial t^2} = c^2 \nabla^2 u`, className: "top-24 left-[6%]" },
      { tex: String.raw`\hat f(\xi) = \int_{-\infty}^{\infty} f(x)\, e^{-2\pi i x \xi}\, dx`, className: "hidden md:block top-28 right-[6%]" },
      { tex: String.raw`y = \tfrac{1}{2}\sin(x + t)`, className: "hidden md:block bottom-16 left-[8%]" },
      { tex: String.raw`e^{i\pi} + 1 = 0`, className: "bottom-14 right-[8%]" },
    ],
  },
  about: {
    graph: "lorenz",
    graphClass: "w-[900px] max-w-none -right-40 top-24",
    formulas: [
      { tex: String.raw`\begin{aligned}\dot x &= \sigma(y - x)\\ \dot y &= x(\rho - z) - y\\ \dot z &= xy - \beta z\end{aligned}`, className: left },
      { tex: String.raw`\sigma = 10,\ \rho = 28,\ \beta = \tfrac{8}{3}`, className: bottom },
    ],
  },
  experience: {
    graph: "fourier",
    graphClass: "w-[1500px] max-w-none left-1/2 -translate-x-1/2 top-72",
    formulas: [
      { tex: String.raw`f(x) = \frac{4}{\pi}\sum_{k=0}^{\infty} \frac{\sin\big((2k+1)x\big)}{2k+1}`, className: left },
      { tex: String.raw`c_n = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x)\, e^{-inx}\, dx`, className: right },
      { tex: String.raw`\int_{-\pi}^{\pi} \sin(mx)\sin(nx)\, dx = \pi\,\delta_{mn}`, className: bottom },
    ],
  },
  stack: {
    graph: "kepler",
    graphClass: "w-[820px] max-w-none -right-52 top-56",
    formulas: [
      { tex: String.raw`r(\theta) = \frac{a(1 - e^2)}{1 + e\cos\theta}`, className: left },
      { tex: String.raw`T^2 = \frac{4\pi^2}{GM}\, a^3`, className: right },
      { tex: String.raw`M = E - e \sin E`, className: bottom },
    ],
  },
  projects: {
    graph: "descent",
    graphClass: "w-[1300px] max-w-none left-1/2 -translate-x-1/2 top-24",
    formulas: [
      { tex: String.raw`\theta_{t+1} = \theta_t - \eta\, \nabla L(\theta_t)`, className: left },
      { tex: String.raw`\frac{\partial L}{\partial w} = \frac{\partial L}{\partial \hat y}\,\frac{\partial \hat y}{\partial w}`, className: right },
      { tex: String.raw`\nabla L(\theta^*) = 0`, className: bottom },
    ],
  },
  achievements: {
    graph: "primes",
    graphClass: "w-[1300px] max-w-none left-1/2 -translate-x-1/2 -top-4 md:opacity-25!",
    formulas: [
      { tex: String.raw`\zeta(s) = \sum_{n=1}^{\infty} \frac{1}{n^s} = \prod_{p} \frac{1}{1 - p^{-s}}`, className: left },
      { tex: String.raw`\pi(x) \sim \frac{x}{\ln x}`, className: right },
      { tex: String.raw`a^{p-1} \equiv 1 \pmod p`, className: bottom },
    ],
  },
  education: {
    graph: "taylor",
    graphClass: "w-[1500px] max-w-none left-1/2 -translate-x-1/2 top-0",
    formulas: [
      { tex: String.raw`\sin x = \sum_{n=0}^{\infty} \frac{(-1)^n}{(2n+1)!}\, x^{2n+1}`, className: left },
      { tex: String.raw`f(x) = \sum_{n=0}^{\infty} \frac{f^{(n)}(a)}{n!}\,(x - a)^n`, className: right },
    ],
  },
  contact: {
    formulas: [
      { tex: String.raw`\begin{aligned}\nabla\cdot\mathbf E &= \rho/\varepsilon_0\\ \nabla\cdot\mathbf B &= 0\\ \nabla\times\mathbf E &= -\partial_t \mathbf B\\ \nabla\times\mathbf B &= \mu_0\mathbf J + \mu_0\varepsilon_0\,\partial_t\mathbf E\end{aligned}`, className: "hidden lg:block top-[28%] left-[5%]" },
      { tex: String.raw`i\hbar\,\frac{\partial \Psi}{\partial t} = \hat H\,\Psi`, className: "hidden lg:block top-[34%] right-[6%]" },
    ],
  },
} satisfies Record<string, MathScene>;

/** Each project page has a figure related to what the project does. */
export const projectMath: Record<string, { graph: GraphName; tex: string; note: string }> = {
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
    graph: "fourier",
    tex: String.raw`X_k = \sum_{n=0}^{N-1} x_n \cos\!\left[\frac{\pi}{N}\left(n + \tfrac{1}{2}\right)k\right]`,
    note: "Discrete cosine transform: the idea behind video compression.",
  },
  "xray-diagnosis": {
    graph: "gaussian",
    tex: String.raw`P(y = k \mid x) = \frac{e^{z_k}}{\sum_j e^{z_j}}`,
    note: "Softmax: turns a classifier's scores into probabilities.",
  },
  "car-advisor": {
    graph: "descent",
    tex: String.raw`\theta_{t+1} = \theta_t - \eta\, \nabla L(\theta_t)`,
    note: "Gradient descent: how many models learn from data.",
  },
  "logic-exercises": {
    graph: "primes",
    tex: String.raw`T(n) = a\,T\!\left(\frac{n}{b}\right) + f(n)`,
    note: "The recurrence for divide and conquer, over an Ulam spiral of primes.",
  },
  "grandparents-app": {
    graph: "dipole",
    tex: String.raw`r = C\sin^2\theta`,
    note: "Field lines of a dipole, the simplest model of an antenna.",
  },
};
