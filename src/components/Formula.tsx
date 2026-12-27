// Typesets LaTeX with KaTeX on the server, so no maths library reaches the browser.
import katex from "katex";
import { cn } from "@/lib/cn";

export default function Formula({ tex, className }: { tex: string; className?: string }) {
  return (
    <span
      className={cn("whitespace-nowrap", className)}
      dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { displayMode: true, throwOnError: true }) }}
    />
  );
}
