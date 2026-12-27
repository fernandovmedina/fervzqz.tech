// Puts a mathematical figure and its formulas behind a section.
import Formula from "@/components/Formula";
import MathGraph from "@/components/MathGraph";
import { cn } from "@/lib/cn";
import type { GraphName } from "@/lib/graphs";

export type MathScene = {
  graph?: GraphName;
  /** Position and size of the figure. */
  graphClass?: string;
  formulas: { tex: string; className: string }[];
};

export default function MathBackdrop({
  graph,
  graphClass,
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
        {formulas.map((f) => (
          <Formula key={f.tex} tex={f.tex} className={cn("math-formula absolute", f.className)} />
        ))}
      </div>
      {children}
    </div>
  );
}
