# Architecture

The pages are rendered ahead of time from local data. Only two things come from outside, each with its own cache: the architecture diagrams, read from GitHub, and the recent activity feed.

```mermaid
flowchart LR
  subgraph browser["Visitor's browser"]
    pages["Home and<br/>project pages"]
    motion["GSAP and three.js<br/>animated figures"]
  end

  subgraph next["Next.js on Vercel"]
    prerender["Pre-rendered pages"]
    loader["Architecture loader<br/>first Mermaid diagram"]
    proxy["Activity route"]
  end

  data[("Local data<br/>projects, stack, commits")]
  github["GitHub<br/>public repositories"]
  feed["Activity service"]

  pages --> motion
  pages --> prerender
  pages -->|while the tab is visible| proxy
  prerender -->|checked at build time| data
  prerender --> loader
  loader -->|cached for an hour| github
  proxy -->|short cache| feed
```
