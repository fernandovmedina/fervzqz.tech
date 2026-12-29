# fervzqz.tech

Personal portfolio built with [Next.js](https://nextjs.org) (App Router), styled with
[Tailwind CSS](https://tailwindcss.com) and animated with
[GSAP](https://gsap.com). Features an interactive orbital tech stack section
that lets visitors filter technologies by category.

## Tech Stack

- **[Next.js](https://nextjs.org)** — React framework (statically prerendered)
- **[Tailwind CSS](https://tailwindcss.com)** — styling
- **[GSAP](https://gsap.com)** — scroll-triggered and orbital animations
- **[three.js](https://threejs.org)** — generative contact scene
- **TypeScript**

## Requirements

- Node.js `>=22.12.0`
- [pnpm](https://pnpm.io)

## Getting Started

```bash
pnpm install     # install dependencies
pnpm dev         # start the dev server at http://localhost:3000
pnpm build       # build for production into ./.next
pnpm start       # serve the production build locally
pnpm typecheck   # run the TypeScript compiler
```

## Project Structure

```
src/
├── app/          # App Router: home, projects/[id], certifications, globals.css
├── components/   # Reusable UI components (e.g. BallButton, Icon)
├── data/         # Data sources (projects, important commits, formulas, stack…)
├── icons/        # Inline SVG icon bodies rendered by components/Icon.tsx
├── lib/          # Helpers, including graphs.ts (background figures)
└── sections/     # Sections of the home page
```

### Tech stack section

The interactive tech stack is driven by `src/data/stack.ts`. Each technology
declares the categories it belongs to, and the filter buttons are generated
automatically from the data. Available categories:

- All
- My Stack
- Frontend Stack
- Backend Stack
- Mobile Stack
- DevOps Stack
- AI Agents
- Daily Tools

To add a technology, add an entry with its icon and categories to the relevant
array (`frameworks`, `languages`, `cloudInfra`, or `tools`) in `stack.ts`. Icons come
from skillicons.dev; for anything it lacks, put an SVG in `public/stack/` and set `src`.

### Important commits

Each project has a page at `/projects/<id>` that lists its important commits.
They live in `src/data/commits.json`, the only file the Hermes agent needs to
change. Its keys are the project ids from `src/data/projects.ts`:

```json
{
  "netflix-clone": {
    "reviewed": 65,
    "commits": [
      {
        "repo": "fernandovmedina/netflix-clone",
        "sha": "<full 40-character hash>",
        "date": "2026-08-21",
        "title": "Stream video with HLS",
        "summary": "One or two plain sentences on what changed for the project.",
        "additions": 2478,
        "deletions": 1
      }
    ]
  }
}
```

- `reviewed` is how many commits were looked at in total. Raise it even when
  nothing new is important enough to list.
- For a merged pull request, add `"pr": 12` and use the hash of its merge commit.
- Order does not matter: the page sorts by date.
- Everything here is public. Leave out private repositories; a project with
  no commits and no `href` says that its code is private.

`src/lib/commits.ts` checks the file, so a wrong id, hash, date or count fails
`pnpm build` instead of reaching the site.

### Recent activity

The activity section lists the latest commits and pull requests. They come from
`https://activity.fervzqz.tech`, the read-only API of the pipeline in the
`jarvis` repository (`github-activity/`), which removes every detail of private
repositories before storing anything.

- `src/lib/activity.ts` checks each item and drops the wrong ones. If the API is
  down, the section shows a short message and the build still passes.
- The page is rebuilt at most once a minute, and the browser asks
  `/api/activity` for newer entries while the tab is visible.
- Set `ACTIVITY_API_URL` to use another API, for example in local tests.

### Architecture diagrams

Project pages show the first Mermaid diagram of the `ARCHITECTURE.md` in the
project's repository, with the text above it as the introduction.

- `src/lib/architecture.ts` reads the file at most once an hour, so a change in
  the repository reaches the site without a deploy. Without a file, or if GitHub
  is down, the page has no such section.
- Projects with private code keep their diagram in `src/data/architecture.ts`.

### Mathematical backgrounds

- `src/data/math.ts` sets the figures and formulas (LaTeX, rendered with KaTeX
  on the server) for every section and project page. A formula's `tilt` is its
  inclination in space.
- `src/lib/scenes.ts` has the animated 3D figures: surfaces `f(x, y, t)` such as
  curved space-time and a quantum wave packet, densities `f(x, y, z)` such as the
  hydrogen orbitals, and orbits. They only draw while on screen, and show a still
  frame to visitors who prefer reduced motion.
- `src/lib/graphs.ts` computes the flat figures at build time.
