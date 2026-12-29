export type Tech = {
  /** skillicons.dev id, or any unique name when `src` is set. */
  icon: string;
  categories: string[];
  /** Local icon, for technologies skillicons.dev doesn't have. */
  src?: string;
  label?: string;
};

export const cloudInfra: Tech[] = [
  { icon: "docker", categories: ["My Stack", "DevOps Stack"] },
  { icon: "linux", categories: ["My Stack", "DevOps Stack"] },
  { icon: "vercel", categories: ["DevOps Stack"] },
  { icon: "nginx", categories: ["DevOps Stack"] },
  { icon: "redis", categories: ["Backend Stack"] },
  { icon: "aws", categories: ["My Stack", "DevOps Stack"] },
  { icon: "cloudflare", categories: ["DevOps Stack"] },
  { icon: "githubactions", categories: ["DevOps Stack"] },
];

export const frameworks: Tech[] = [
  { icon: "react", categories: ["My Stack", "Frontend Stack"] },
  { icon: "nextjs", categories: ["My Stack", "Frontend Stack"] },
  { icon: "astro", categories: ["My Stack", "Frontend Stack"] },
  { icon: "vite", categories: ["Frontend Stack"] },
  { icon: "tailwind", categories: ["My Stack", "Frontend Stack"] },
  { icon: "flutter", categories: ["Mobile Stack"] },
  { icon: "nodejs", categories: ["Backend Stack"] },
  { icon: "express", categories: ["Backend Stack"] },
  { icon: "laravel", categories: ["Backend Stack"] },
  { icon: "supabase", categories: ["My Stack", "Backend Stack"] },
  { icon: "postgres", categories: ["My Stack", "Backend Stack"] },
  { icon: "mysql", categories: ["Backend Stack"] },
  { icon: "mongodb", categories: ["Backend Stack"] },
  { icon: "firebase", categories: ["Backend Stack"] },
  { icon: "materialui", categories: ["Frontend Stack"] },
  { icon: "wordpress", categories: ["Frontend Stack"] },
  { icon: "postman", categories: ["Backend Stack"] },
];

export const languages: Tech[] = [
  {
    icon: "ts",
    categories: ["My Stack", "Frontend Stack", "Backend Stack"],
  },
  {
    icon: "js",
    categories: ["Frontend Stack", "Backend Stack"],
  },
  {
    icon: "go",
    categories: ["My Stack", "Backend Stack"],
  },
  {
    icon: "python",
    categories: ["Backend Stack"],
  },
  {
    icon: "php",
    categories: ["Backend Stack"],
  },
  {
    icon: "dart",
    categories: ["Mobile Stack"],
  },
  {
    icon: "html",
    categories: ["Frontend Stack"],
  },
  {
    icon: "css",
    categories: ["Frontend Stack"],
  },
  {
    icon: "bash",
    categories: ["DevOps Stack"],
  },
];

export const tools: Tech[] = [
  { icon: "vscode", categories: ["Daily Tools"] },
  { icon: "github", categories: ["Daily Tools", "My Stack", "DevOps Stack"] },
  { icon: "git", categories: ["Daily Tools", "My Stack", "DevOps Stack"] },
  { icon: "postman", categories: ["Daily Tools", "Backend Stack"] },
  { icon: "claude-code", label: "Claude Code", src: "/stack/claude-code.svg", categories: ["AI Agents", "Daily Tools", "My Stack"] },
  { icon: "codex", label: "Codex", src: "/stack/codex.svg", categories: ["AI Agents"] },
  { icon: "opencode", label: "OpenCode", src: "/stack/opencode.svg", categories: ["AI Agents"] },
  { icon: "mcp", label: "Model Context Protocol", src: "/stack/mcp.svg", categories: ["AI Agents"] },
];
