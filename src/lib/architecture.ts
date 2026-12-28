// The architecture section of a project page: the first Mermaid diagram in the
// ARCHITECTURE.md of its repository. Private projects use data/architecture.ts.
import "server-only";
import { privateArchitecture } from "@/data/architecture";
import type { Project } from "@/data/projects";

export type Architecture = { title: string; intro?: string; diagram: string; url?: string };

function parse(markdown: string) {
  const text = markdown.replace(/\r\n/g, "\n");
  const block = /^```mermaid\n([\s\S]*?)^```/m.exec(text);
  if (!block) return null;
  const before = text.slice(0, block.index);
  const paragraph = before
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .find((p) => p && !p.startsWith("#"));
  return {
    title: /^# (.+)$/m.exec(before)?.[1].trim() ?? "Architecture",
    // Shown as plain text, so links and code marks are reduced to their words.
    intro: paragraph?.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").replace(/[`*]/g, "").replace(/\s+/g, " "),
    diagram: block[1].trim(),
  };
}

/** Null when there is no diagram or GitHub does not answer. */
export async function getArchitecture({ id, href }: Project): Promise<Architecture | null> {
  const own = privateArchitecture[id];
  if (own) return { title: "Architecture", ...own };

  const repo = href?.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)$/)?.[1];
  if (!repo) return null;
  try {
    const res = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/ARCHITECTURE.md`, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const parsed = parse(await res.text());
    return parsed && { ...parsed, url: `https://github.com/${repo}/blob/HEAD/ARCHITECTURE.md` };
  } catch {
    return null;
  }
}
