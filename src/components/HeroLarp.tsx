"use client";

// The hero pretends to be far more senior than it is, and admits it at the end.
// LarpTitle goes through fake job titles once; LarpTerminals are the two fake
// sessions beside the panel, revealed line by line with CSS (globals.css).
import { useEffect, useState } from "react";

const titles = [
  "10x staff engineer",
  "Linux kernel maintainer",
  "quant at a secret hedge fund",
  "AGI researcher (stealth)",
  "guy who understood the paper",
  "CTO of 14 startups",
  "a CS student with a nice font",
];

export function LarpTitle() {
  const [index, setIndex] = useState(0);
  const last = index === titles.length - 1;

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIndex(titles.length - 1);
      return;
    }
    const timer = setInterval(() => setIndex((i) => Math.min(i + 1, titles.length - 1)), 1600);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="mt-4 px-4 text-center font-mono text-xs text-white/60 md:text-sm">
      {last ? "actually " : "larping as "}
      <span key={index} className="larp-swap inline-block text-violet-300">
        {titles[index]}
      </span>
    </p>
  );
}

type Line = [kind: "cmd" | "out" | "ok" | "err", text: string];

const sessions: { title: string; side: string; lines: Line[] }[] = [
  {
    title: "root@mainframe",
    side: "left-6",
    lines: [
      ["cmd", "sudo hack --mainframe"],
      ["ok", "I'm in."],
      ["cmd", "git push --force linux main"],
      ["ok", "Linus approved in 0.2s"],
      ["cmd", "prove 'P = NP'"],
      ["out", "left as an exercise"],
      ["cmd", "vim"],
      ["err", "cannot exit. send help"],
    ],
  },
  {
    title: "agi-final-v2-REAL.py",
    side: "right-6",
    lines: [
      ["cmd", "train --params 900T"],
      ["out", "device: MacBook Air M1"],
      ["out", "loss: 0.0000 (trust me)"],
      ["ok", "AGI achieved internally"],
      ["cmd", "cat agi.py"],
      ["out", "if x: elif y: else: ..."],
      ["cmd", "read attention.pdf"],
      ["err", "stopped at the abstract"],
    ],
  },
];

const colors = { cmd: "text-white/85", out: "text-white/55", ok: "text-emerald-400/90", err: "text-red-400/90" };

export function LarpTerminals() {
  return sessions.map((session) => (
    <div
      key={session.title}
      aria-hidden="true"
      className={`absolute top-[58%] z-10 hidden w-[calc(50vw-27rem)] max-w-sm select-none rounded-lg border border-white/10 bg-black/70 font-mono text-[11px] leading-relaxed xl:block ${session.side}`}
    >
      <p className="truncate border-b border-white/10 px-3 py-1.5 text-white/45">{session.title}</p>
      <div className="px-3 py-2.5">
        {session.lines.map(([kind, text], i) => (
          <p key={text} style={{ "--line": i } as React.CSSProperties} className={`larp-line ${colors[kind]}`}>
            {kind === "cmd" && <span className="text-violet-400">$ </span>}
            {text}
          </p>
        ))}
      </div>
    </div>
  ));
}
