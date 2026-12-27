// Puts mathematical figures and formulas behind a section.
import Formula from "@/components/Formula";
import MathGraph from "@/components/MathGraph";
import MathScene3D from "@/components/MathScene3D";
import type { SceneName } from "@/data/math";
import { cn } from "@/lib/cn";
import type { GraphName } from "@/lib/graphs";

export type MathScene = {
  /** Flat figure, and its position and size. */
  graph?: GraphName;
  graphClass?: string;
  /** Animated 3D figures, with position, size and opacity. */
  scenes?: { name: SceneName; className: string }[];
  formulas: { tex: string; className: string; tilt?: string }[];
};

export default function MathBackdrop({
  graph,
  graphClass,
  scenes = [],
  formulas,
  over = false,
  children,
}: MathScene & {
  /** Draw above the section, for sections that paint their own background. */
  over?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="relative isolate overflow-hidden">
      <div aria-hidden="true" className={cn("math-backdrop pointer-events-none absolute inset-0 select-none", over ? "z-10" : "-z-10")}>
        {graph && <MathGraph name={graph} className={cn("absolute opacity-20 md:opacity-35", graphClass)} />}
        {scenes.map((s) => (
          <MathScene3D key={s.name} name={s.name} className={cn("absolute max-w-none", s.className)} />
        ))}
        {formulas.map((f) => (
          <Formula key={f.tex} tex={f.tex} tilt={f.tilt} className={cn("math-formula absolute", f.className)} />
        ))}
      </div>
      {children}
    </div>
  );
}
