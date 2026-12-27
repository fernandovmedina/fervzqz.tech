// Important commits and pull requests per project. src/data/commits.json is
// written by the Hermes agent, so every entry is checked here at build time: a
// malformed file fails the build instead of reaching the site.
import data from "@/data/commits.json";
import { projects } from "@/data/projects";

export type ImportantCommit = {
  /** "owner/name" on GitHub. */
  repo: string;
  /** Full hash of the commit, or of the merge commit for a pull request. */
  sha: string;
  /** Set when the entry is a merged pull request. */
  pr?: number;
  /** YYYY-MM-DD */
  date: string;
  title: string;
  summary: string;
  additions: number;
  deletions: number;
};

export type ProjectCommits = {
  /** How many commits were looked at to pick the important ones. */
  reviewed: number;
  commits: ImportantCommit[];
};

const isCount = (n: unknown) => Number.isInteger(n) && (n as number) >= 0;

function check(id: string, entry: ProjectCommits) {
  const fail = (why: string) => {
    throw new Error(`src/data/commits.json: "${id}" ${why}`);
  };
  if (!projects.some((p) => p.id === id)) fail("is not a project id in src/data/projects.ts");
  if (!Array.isArray(entry.commits)) fail("has no commits array");
  if (!isCount(entry.reviewed) || entry.reviewed < entry.commits.length) fail("has a wrong reviewed count");
  for (const c of entry.commits) {
    if (!/^[\w.-]+\/[\w.-]+$/.test(c.repo)) fail(`has a wrong repo: ${c.repo}`);
    if (!/^[0-9a-f]{40}$/.test(c.sha)) fail(`has a wrong sha: ${c.sha}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(c.date) || Number.isNaN(Date.parse(c.date))) fail(`has a wrong date in ${c.sha}`);
    if (!c.title || !c.summary) fail(`has no title or summary in ${c.sha}`);
    if (!isCount(c.additions) || !isCount(c.deletions)) fail(`has wrong line counts in ${c.sha}`);
    if (c.pr !== undefined && !(isCount(c.pr) && c.pr > 0)) fail(`has a wrong pr number in ${c.sha}`);
  }
}

const all = data as Record<string, ProjectCommits>;
for (const [id, entry] of Object.entries(all)) check(id, entry);

/** Important commits of a project, newest first. */
export function getProjectCommits(id: string): ProjectCommits {
  const entry = all[id] ?? { reviewed: 0, commits: [] };
  return { ...entry, commits: [...entry.commits].sort((a, b) => b.date.localeCompare(a.date)) };
}

export const commitUrl = (c: ImportantCommit) =>
  `https://github.com/${c.repo}/${c.pr ? `pull/${c.pr}` : `commit/${c.sha}`}`;

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
}
