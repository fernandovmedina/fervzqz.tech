"use client";

// Draws a Mermaid diagram in the colours of the site. Mermaid is large, so it is
// only downloaded when the diagram is about to be seen.
import { useEffect, useId, useRef, useState } from "react";

// Diagrams wider than this are drawn from top to bottom when that is narrower.
const WIDE = 1050;
// Smallest scale at which the text is still easy to read (about 12px).
const MIN_SCALE = 0.78;

const FONT = '"DM Sans Variable", sans-serif';

async function draw(id: string, code: string) {
  const [{ default: mermaid }] = await Promise.all([
    import("mermaid"),
    // Boxes are sized from the text, so its font has to be there first.
    document.fonts.load(`16px ${FONT}`),
  ]);
  mermaid.initialize({
    startOnLoad: false,
    securityLevel: "strict",
    suppressErrorRendering: true,
    theme: "base",
    fontFamily: FONT,
    themeVariables: {
      darkMode: true,
      fontFamily: FONT,
      background: "#0f0f0f",
      primaryColor: "#1d1629",
      primaryBorderColor: "#8b5cf6",
      primaryTextColor: "#f5f5f5",
      lineColor: "#a78bfa",
      textColor: "#e5e7eb",
      clusterBkg: "#151517",
      clusterBorder: "#3f3f46",
      titleColor: "#c4b5fd",
      edgeLabelBackground: "#0f0f0f",
    },
  });

  const render = async (source: string) => {
    const { svg } = await mermaid.render(id, source);
    return { svg, width: Number(/viewBox="\S+ \S+ (\S+)/.exec(svg)?.[1] ?? 0) };
  };
  const drawn = await render(code);
  const vertical = code.replace(/^(\s*(?:flowchart|graph)\s+)LR\b/, "$1TB");
  if (drawn.width <= WIDE || vertical === code) return drawn;
  const other = await render(vertical);
  return other.width < drawn.width ? other : drawn;
}

export default function ArchitectureDiagram({ code, label }: { code: string; label: string }) {
  const id = `diagram-${useId().replace(/\W/g, "")}`;
  const ref = useRef<HTMLDivElement>(null);
  const [drawing, setDrawing] = useState<{ svg: string; width: number } | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        draw(id, code).then(
          (result) => active && setDrawing(result),
          () => active && setFailed(true),
        );
      },
      { rootMargin: "600px" },
    );
    observer.observe(ref.current!);
    return () => {
      active = false;
      observer.disconnect();
    };
  }, [id, code]);

  return (
    <div
      ref={ref}
      role="region"
      aria-label={label}
      tabIndex={0}
      className="mt-10 overflow-x-auto rounded-2xl border border-white/10 bg-[#0b0b0c] p-4 md:p-8"
    >
      {drawing ? (
        <div
          className="architecture-diagram"
          style={{ "--min-width": `${Math.round(drawing.width * MIN_SCALE)}px` } as React.CSSProperties}
          dangerouslySetInnerHTML={{ __html: drawing.svg }}
        />
      ) : (
        <p className="flex min-h-64 items-center justify-center text-sm text-gray-400">
          {failed ? "The diagram could not be drawn." : "Drawing the diagram…"}
        </p>
      )}
    </div>
  );
}
