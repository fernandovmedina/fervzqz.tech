import { cn } from "@/lib/cn";
import { getGraph, GRAPH_H, GRAPH_W, type GraphName, type Layer } from "@/lib/graphs";

const strokes: Record<Layer["kind"], React.SVGProps<SVGPathElement>> = {
  axis: { stroke: "#ffffff", strokeOpacity: 0.16, strokeWidth: 1 },
  soft: { stroke: "#c4b5fd", strokeOpacity: 0.32, strokeWidth: 1.2 },
  main: { stroke: "#a855f7", strokeWidth: 2 },
  dots: { stroke: "#ddd6fe", strokeWidth: 6, strokeLinecap: "round" },
};

export default function MathGraph({ name, className }: { name: GraphName; className?: string }) {
  return (
    <svg viewBox={`0 0 ${GRAPH_W} ${GRAPH_H}`} fill="none" aria-hidden="true" className={cn("overflow-visible", className)}>
      {getGraph(name).map((layer, i) => (
        <path
          key={i}
          d={layer.d}
          {...strokes[layer.kind]}
          {...(layer.kind === "main" ? { pathLength: 1, "data-draw": "" } : {})}
        />
      ))}
    </svg>
  );
}
