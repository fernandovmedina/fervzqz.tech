// Recent GitHub activity, from the pipeline in the jarvis repository
// (github-activity/). Strings come from GitHub, so every item is checked here
// and wrong ones are dropped: a bad entry or an API that is down never breaks
// the page or the build.
import "server-only";

export type Activity = {
  id: string;
  type: "commit" | "pull_request";
  /** What the entry says: a commit message, a pull request title or a generic text. */
  text: string;
  repository: string;
  private: boolean;
  /** Short hash or pull request number, only when there is a link. */
  ref?: string;
  url?: string;
  /** ISO 8601 */
  timestamp: string;
};

const API = process.env.ACTIVITY_API_URL ?? "https://activity.fervzqz.tech";
const SHOWN = 8;
const DAY = 24 * 60 * 60 * 1000;

const verbs: Record<string, string> = { opened: "Opened", reopened: "Reopened", closed: "Closed", merged: "Merged" };

const isText = (v: unknown): v is string => typeof v === "string" && v.trim() !== "";

function githubUrl(v: unknown) {
  if (typeof v !== "string") return undefined;
  try {
    const url = new URL(v);
    return url.origin === "https://github.com" ? url.href : undefined;
  } catch {
    return undefined;
  }
}

function parse(raw: unknown): Activity | null {
  if (typeof raw !== "object" || raw === null) return null;
  const r = raw as Record<string, unknown>;
  if (!isText(r.id) || !isText(r.timestamp) || Number.isNaN(Date.parse(r.timestamp))) return null;
  if (r.type !== "commit" && r.type !== "pull_request") return null;
  const verb = r.type === "pull_request" ? verbs[String(r.action)] : "Committed";
  if (!verb) return null;

  const type: Activity["type"] = r.type;
  const base = { id: r.id, type, timestamp: new Date(r.timestamp).toISOString() };
  // Anything not marked public is private, and its details are not even read.
  if (r.visibility !== "public") {
    const text = r.type === "commit" ? "Committed to a private repository" : `${verb} a pull request in a private repository`;
    return { ...base, text, repository: "Private repository", private: true };
  }
  if (!isText(r.repository)) return null;
  const url = githubUrl(r.url);
  if (r.type === "commit") {
    return {
      ...base,
      text: isText(r.message) ? r.message : "Commit without a message",
      repository: r.repository,
      private: false,
      url,
      ref: url && isText(r.sha) ? r.sha : undefined,
    };
  }
  return {
    ...base,
    text: isText(r.title) ? `${verb} “${r.title}”` : `${verb} a pull request`,
    repository: r.repository,
    private: false,
    url,
    ref: url && Number.isInteger(r.pr) ? `#${r.pr}` : undefined,
  };
}

/** Joins private commits in a row, within a day, so they don't fill the list.
 *  They can come from different repositories. */
function group(items: Activity[]): Activity[] {
  const out: (Activity & { count: number })[] = [];
  for (const item of items) {
    const last = out.at(-1);
    const joins =
      last?.private && item.private && last.type === "commit" && item.type === "commit" &&
      Date.parse(last.timestamp) - Date.parse(item.timestamp) < DAY;
    if (joins) {
      last.count++;
      last.text = `Made ${last.count} private commits`;
    } else {
      out.push({ ...item, count: 1 });
    }
  }
  return out.map(({ count: _, ...item }) => item);
}

/** Latest activity, newest first. Null when the API does not answer. */
export async function getActivity(cache: RequestInit): Promise<Activity[] | null> {
  try {
    const res = await fetch(`${API}/v1/activity?limit=50`, { ...cache, signal: AbortSignal.timeout(3000) });
    if (!res.ok) return null;
    const body = (await res.json()) as { items?: unknown };
    if (!Array.isArray(body?.items)) return null;
    return group(body.items.map(parse).filter((i) => i !== null)).slice(0, SHOWN);
  } catch {
    return null;
  }
}
