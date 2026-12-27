// Stem plot of the important commits, oldest to newest. Height is the number of
// changed lines on a logarithmic scale; each stem links to its entry in the list.
import { formatDate, type ImportantCommit } from "@/lib/commits";

const lines = (c: ImportantCommit) => c.additions + c.deletions;

export default function CommitPlot({ commits }: { commits: ImportantCommit[] }) {
  const ordered = [...commits].reverse();
  const top = Math.max(3, Math.ceil(Math.log10(Math.max(...ordered.map(lines), 1))));
  const height = (c: ImportantCommit) => (Math.log10(Math.max(lines(c), 1)) / top) * 100;

  return (
    <figure>
      <figcaption className="text-sm text-gray-400">Lines changed in each commit, logarithmic scale</figcaption>
      <div className="relative mt-6 ml-14 h-52">
        {Array.from({ length: top }, (_, i) => i + 1).map((power) => (
          <div key={power} className="absolute inset-x-0 border-t border-white/[0.07]" style={{ bottom: `${(power / top) * 100}%` }}>
            <span className="absolute right-full -top-2.5 pr-3 text-xs text-gray-500 tabular-nums">
              {(10 ** power).toLocaleString("en-US")}
            </span>
          </div>
        ))}
        <ol className="absolute inset-0 flex border-b border-white/25">
          {ordered.map((c) => (
            <li key={c.sha} className="flex-1 min-w-0">
              <a
                href={`#${c.sha.slice(0, 7)}`}
                aria-label={`${c.title}, ${lines(c).toLocaleString("en-US")} lines changed, ${formatDate(c.date)}`}
                title={c.title}
                className="group relative block h-full"
              >
                <span
                  className="absolute bottom-0 left-1/2 w-0.5 -translate-x-1/2 bg-violet-500/60 group-hover:bg-violet-300 transition-colors"
                  style={{ height: `${height(c)}%` }}
                >
                  <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-violet-400 group-hover:bg-white transition-colors" />
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-3 ml-14 flex justify-between gap-4 text-xs text-gray-500">
        <span>{formatDate(ordered[0].date)}</span>
        {ordered.length > 1 && <span>{formatDate(ordered[ordered.length - 1].date)}</span>}
      </div>
    </figure>
  );
}
