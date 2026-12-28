// How the site updates itself: the real path of a push, from GitHub to the
// activity section (see github-activity/ in the jarvis repository). It plays
// once, in 4.3 seconds, with CSS only (globals.css) and stays fully lit after.
import Icon from "@/components/Icon";
import type { IconName } from "@/icons";

const steps: { icon: IconName; name: string; detail: string }[] = [
  { icon: "git-commit", name: "Push", detail: "I push code or open a pull request" },
  { icon: "github-brands", name: "GitHub", detail: "Sends a signed webhook" },
  { icon: "cloud", name: "Cloudflare", detail: "Tunnels it to my home server" },
  { icon: "server", name: "Go + Postgres", detail: "Strips private details and stores it" },
  { icon: "browser", name: "This site", detail: "Shows it in Recent Activity" },
];

export default function HeroPipeline() {
  return (
    <div className="my-8 px-6">
      <p className="mb-5 text-center text-sm text-white/80">
        This portfolio updates itself every time I push.{" "}
        <a href="#activity" className="whitespace-nowrap text-violet-300 underline underline-offset-4 hover:text-white transition-colors">
          See the latest
        </a>
      </p>
      <ol className="mx-auto flex max-w-xs flex-col gap-3 md:max-w-none md:flex-row md:gap-0">
        {steps.map((step, i) => (
          <li
            key={step.name}
            style={{ "--step": i } as React.CSSProperties}
            className="relative flex items-center gap-4 md:flex-1 md:flex-col md:gap-2.5 md:px-1.5 md:text-center"
          >
            {i > 0 && (
              <span
                aria-hidden="true"
                className="absolute -top-3 left-[17px] h-3 w-0.5 bg-white/15 md:left-[calc(-50%+18px)] md:top-[17px] md:h-0.5 md:w-[calc(100%-36px)]"
              >
                <span className="pipeline-line block h-full w-full bg-violet-400" />
              </span>
            )}
            <span className="pipeline-node flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-violet-400/70 bg-violet-500/15 text-violet-200">
              <Icon name={step.icon} className="h-4 w-4" />
            </span>
            <span className="pipeline-text">
              <span className="block text-sm font-medium text-white">{step.name}</span>
              <span className="block text-xs leading-snug text-white/65 md:mt-1">{step.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
