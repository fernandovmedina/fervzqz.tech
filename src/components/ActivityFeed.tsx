"use client";

// Starts with the entries rendered on the server and asks for newer ones once
// a minute while the tab is visible.
import { Fragment, useEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Icon from "@/components/Icon";
import { cn } from "@/lib/cn";
import type { Activity } from "@/lib/activity";

const REFRESH = 60_000;

function timeAgo(date: string, now: number) {
  const minutes = Math.floor((now - Date.parse(date)) / 60_000);
  if (minutes < 1) return "just now";
  const format = new Intl.RelativeTimeFormat("en-US", { numeric: "auto" });
  if (minutes < 60) return format.format(-minutes, "minute");
  if (minutes < 60 * 24) return format.format(-Math.floor(minutes / 60), "hour");
  if (minutes < 60 * 24 * 7) return format.format(-Math.floor(minutes / 60 / 24), "day");
  return null;
}

const shortDate = (date: string) =>
  new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export default function ActivityFeed({ initial }: { initial: Activity[] | null }) {
  const [items, setItems] = useState(initial ?? []);
  // Unknown on the server: the page is cached, so "2 hours ago" would be wrong.
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const refresh = async () => {
      if (document.hidden) return;
      setNow(Date.now());
      try {
        const res = await fetch("/api/activity");
        const body = (await res.json()) as { items: Activity[] | null };
        if (active && res.ok && body.items) setItems(body.items);
      } catch {
        // Keep what is on screen.
      }
    };
    refresh();
    const timer = setInterval(refresh, REFRESH);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      active = false;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);

  // A different number of entries moves the sections below. Not on the first
  // render: a refresh stops the smooth scroll of a link like /#activity.
  const measured = useRef(items.length);
  useEffect(() => {
    if (measured.current === items.length) return;
    measured.current = items.length;
    ScrollTrigger.refresh();
  }, [items.length]);

  if (items.length === 0) {
    return (
      <p className="text-center text-gray-400">
        Nothing to show right now. My public work is on{" "}
        <a href="https://github.com/fernandovmedina" target="_blank" rel="noreferrer" className="text-violet-300 hover:text-white transition-colors">
          GitHub
        </a>
        .
      </p>
    );
  }

  return (
    <ol className="border-b border-white/10">
      {items.map((item) => (
        <li key={item.id} className="border-t border-white/10 py-5 flex items-start gap-4 md:gap-5">
          <span
            className={cn(
              "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border",
              item.private ? "border-white/15 text-gray-400" : "border-violet-400/40 bg-violet-500/10 text-violet-300",
            )}
          >
            <Icon name={item.type === "commit" ? "git-commit" : "git-pull-request"} className="h-4 w-4" />
          </span>
          <div className="min-w-0 flex-1">
            <p className={cn("break-words leading-relaxed", item.private ? "text-gray-300" : "font-medium text-white")}>{item.text}</p>
            <p className="mt-1 flex flex-wrap gap-x-2 text-sm text-gray-400">
              {!item.private && (
                // Long names break after the owner, not in the middle of a word.
                <span className="min-w-0 break-words">
                  {item.repository.split("/").map((part, i) => (
                    <Fragment key={i}>
                      {i > 0 && <>/<wbr /></>}
                      {part}
                    </Fragment>
                  ))}
                </span>
              )}
              {!item.private && <span aria-hidden="true">·</span>}
              <span>{item.private ? "Private" : "Public"}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={item.timestamp}>{(now && timeAgo(item.timestamp, now)) || shortDate(item.timestamp)}</time>
            </p>
          </div>
          {item.url && (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.ref ?? "View"}, ${item.text}, on GitHub`}
              className="inline-flex h-11 shrink-0 items-center gap-1.5 font-mono text-sm text-violet-300 hover:text-white transition-colors md:h-9"
            >
              {item.ref ?? "View"}
              <Icon name="arrow-up-right-solid" className="h-3 w-3" />
            </a>
          )}
        </li>
      ))}
    </ol>
  );
}
