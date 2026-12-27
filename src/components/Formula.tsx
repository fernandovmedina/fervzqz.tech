// Typesets LaTeX with KaTeX on the server, so no maths library reaches the browser.
import katex from "katex";
import { cn } from "@/lib/cn";

export default function Formula({
  tex,
  tilt,
  className,
}: {
  tex: string;
  /** CSS 3D rotation, e.g. "rotateX(40deg) rotateZ(-8deg)". Tilted formulas also float slowly. */
  tilt?: string;
  className?: string;
}) {
  return (
    <span className={cn("whitespace-nowrap", className)}>
      <span
        className={cn("block", tilt && "formula-tilt")}
        style={tilt ? ({ "--tilt": tilt } as React.CSSProperties) : undefined}
        dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { displayMode: true, throwOnError: true }) }}
      />
    </span>
  );
}
