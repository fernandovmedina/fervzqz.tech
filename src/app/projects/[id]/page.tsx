import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArchitectureDiagram from "@/components/ArchitectureDiagram";
import CommitPlot from "@/components/CommitPlot";
import Formula from "@/components/Formula";
import Icon from "@/components/Icon";
import MathGraph from "@/components/MathGraph";
import MathScene3D from "@/components/MathScene3D";
import Navbar from "@/components/Navbar";
import { projectMath } from "@/data/math";
import { projects } from "@/data/projects";
import { getArchitecture } from "@/lib/architecture";
import { commitUrl, formatDate, getProjectCommits } from "@/lib/commits";
import Footer from "@/sections/Footer";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const project = projects.find((p) => p.id === id);
  if (!project) return {};
  const title = `${project.title} | Fernando Vazquez`;
  return {
    title,
    description: project.description,
    openGraph: { type: "article", title, description: project.description, url: `/projects/${id}` },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const index = projects.findIndex((p) => p.id === id);
  if (index < 0) notFound();

  const project = projects[index];
  const previous = projects[(index + projects.length - 1) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const math = projectMath[id];
  const { commits, reviewed } = getProjectCommits(id);
  const architecture = await getArchitecture(project);

  return (
    <>
      <Navbar base="/" />
      <main className="bg-[#0f0f0f]">
        <header className="relative isolate overflow-hidden">
          {math && (
            <div aria-hidden="true" className="math-backdrop pointer-events-none absolute inset-0 -z-10">
              {"scene" in math ? (
                <MathScene3D
                  name={math.scene}
                  className="absolute w-[900px] h-[680px] top-16 -right-72 opacity-30 md:w-[1150px] md:h-[800px] md:top-4 md:-right-64 md:opacity-80"
                />
              ) : (
                <MathGraph
                  name={math.graph}
                  className="absolute w-[900px] max-w-none top-16 -right-72 opacity-20 md:w-[1000px] md:-right-40 md:opacity-60"
                />
              )}
            </div>
          )}

          <div className="max-w-6xl mx-auto px-5 md:px-8 pt-28 md:pt-36 pb-20 md:pb-28">
            <Link href="/#projects" className="inline-flex items-center h-11 text-sm font-semibold text-gray-400 hover:text-white transition-colors">
              ← All projects
            </Link>

            <h1 className="mt-6 max-w-2xl text-5xl md:text-7xl font-display font-bold tracking-tight text-white leading-[1.02] text-balance">
              {project.title}
            </h1>
            <p className="mt-5 max-w-xl text-lg md:text-xl text-gray-200">{project.description}</p>
            <p className="mt-3 text-sm text-violet-300">{project.tag}</p>

            {project.site && (
              <a
                href={project.site}
                target="_blank"
                rel="noreferrer"
                className="mt-8 mr-4 inline-flex items-center gap-2.5 h-12 px-7 rounded-full text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 transition-colors"
              >
                Visit site
                <Icon name="arrow-up-right-solid" className="w-3.5 h-3.5" />
              </a>
            )}
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-2.5 h-12 px-7 rounded-full text-sm font-semibold text-white bg-violet-600 hover:bg-violet-500 transition-colors"
              >
                <Icon name="github-brands" className="w-5 h-5" />
                View on GitHub
              </a>
            )}

            {math && (
              <div className="mt-16 md:mt-24 max-w-xl">
                <div className="overflow-x-auto overflow-y-hidden py-2">
                  <Formula tex={math.tex} className="project-formula inline-block text-violet-100" />
                </div>
                <p className="mt-3 text-sm text-gray-400">{math.note}</p>
              </div>
            )}
          </div>
        </header>

        <section className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24 grid lg:grid-cols-[3fr_2fr] gap-12 lg:gap-20">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-white">How it works</h2>
              <p className="mt-5 max-w-2xl text-gray-300 leading-relaxed md:text-lg">{project.longDescription}</p>
            </div>
            <div>
              <h2 className="text-lg font-display font-semibold text-white">Built with</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="text-sm text-gray-300 border border-white/15 rounded-full px-4 py-1.5">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {architecture && (
          <section id="architecture" className="border-t border-white/10">
            <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
              <h2 className="text-3xl md:text-4xl font-display font-semibold text-white">{architecture.title}</h2>
              {architecture.intro && (
                <p className="mt-4 max-w-2xl text-gray-300 leading-relaxed md:text-lg">{architecture.intro}</p>
              )}
              <ArchitectureDiagram code={architecture.diagram} label={`${architecture.title} of ${project.title}`} />
              {architecture.url && (
                <a
                  href={architecture.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-4 inline-flex items-center gap-2 h-11 text-sm font-semibold text-violet-300 hover:text-white transition-colors"
                >
                  Read the details on GitHub
                  <Icon name="arrow-up-right-solid" className="w-3 h-3" />
                </a>
              )}
            </div>
          </section>
        )}

        <section id="commits" className="border-t border-white/10 bg-[#0b0b0c]">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-16 md:py-24">
            <h2 className="text-3xl md:text-4xl font-display font-semibold text-white">Important commits</h2>

            {commits.length === 0 ? (
              <p className="mt-5 max-w-xl text-gray-400 leading-relaxed">
                {project.href
                  ? "The important commits of this project have not been selected yet."
                  : "The code of this project is private, so its commits are not listed here."}
              </p>
            ) : (
              <>
                <p className="mt-4 max-w-xl text-gray-400 leading-relaxed">
                  {commits.length} of the {reviewed} commits in this project, chosen because they changed what it can do.
                </p>

                <div className="mt-12">
                  <CommitPlot commits={commits} />
                </div>

                <ol className="mt-14">
                  {commits.map((c) => (
                    <li
                      key={c.sha}
                      id={c.sha.slice(0, 7)}
                      className="scroll-mt-20 border-t border-white/10 py-7 grid md:grid-cols-[8rem_1fr_auto] gap-x-8 gap-y-2 target:bg-violet-500/10"
                    >
                      <time dateTime={c.date} className="text-sm text-gray-400 md:pt-1">
                        {formatDate(c.date)}
                      </time>
                      <div>
                        <h3 className="text-xl font-display font-semibold text-white">{c.title}</h3>
                        <p className="mt-2 max-w-2xl text-gray-300 leading-relaxed">{c.summary}</p>
                      </div>
                      <div className="flex md:flex-col items-center md:items-end gap-x-5 text-sm tabular-nums">
                        <span className="text-gray-400">
                          +{c.additions.toLocaleString("en-US")} −{c.deletions.toLocaleString("en-US")}
                        </span>
                        <a
                          href={commitUrl(c)}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${c.title}, on GitHub`}
                          className="inline-flex items-center gap-1.5 h-11 md:h-8 font-mono text-violet-300 hover:text-white transition-colors"
                        >
                          {c.pr ? `#${c.pr}` : c.sha.slice(0, 7)}
                          <Icon name="arrow-up-right-solid" className="w-3 h-3" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ol>
              </>
            )}
          </div>
        </section>

        <nav aria-label="Other projects" className="border-t border-white/10">
          <div className="max-w-6xl mx-auto px-5 md:px-8 py-10 grid grid-cols-2 gap-6">
            {[previous, next].map((p, i) => (
              <Link key={p.id} href={`/projects/${p.id}`} className={`group py-2 ${i ? "text-right" : ""}`}>
                <span className="text-sm text-gray-500">{i ? "Next" : "Previous"}</span>
                <span className="block mt-1 text-lg md:text-2xl font-display font-semibold text-white group-hover:text-violet-300 transition-colors">
                  {p.title}
                </span>
              </Link>
            ))}
          </div>
        </nav>
      </main>
      <Footer base="/" />
    </>
  );
}
