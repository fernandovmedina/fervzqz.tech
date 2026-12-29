// Architecture of the projects whose code is private, so the site cannot read it
// from GitHub. Keep them general: no names of tables, buckets or addresses.
// Public projects use the ARCHITECTURE.md of their repository (lib/architecture.ts).
export const privateArchitecture: Record<string, { intro: string; diagram: string }> = {
  "alra-plastic": {
    intro: "An installable web app that talks directly to Supabase. There is no server of our own: the rules live in the database.",
    diagram: `flowchart LR
  subgraph device["Phone or desktop"]
    ui["Next.js PWA<br/>React 19"]
    qr["QR scanner and<br/>label generator"]
    pdf["PDF reports<br/>jsPDF"]
    sw["Service worker<br/>cached app shell"]
  end

  subgraph supabase["Supabase"]
    auth["Auth"]
    rpc["SQL functions<br/>stock and lot changes"]
    db[("PostgreSQL<br/>Row Level Security")]
    storage[("Storage<br/>lot photos")]
    edge["Edge Function<br/>send-report"]
  end

  mail["Resend"]

  qr --> ui
  sw -.-> ui
  ui -->|sign in| auth
  ui -->|reads and catalog edits| db
  ui -->|lots, processes, shipments| rpc
  rpc -->|one transaction| db
  ui -->|photos| storage
  ui --> pdf
  pdf -->|PDF to send| edge
  edge -->|check user and contacts| db
  edge --> mail`,
  },
  "ccecin-erp": {
    intro: "The system has two parts: an online dashboard and a field app that works without signal and syncs later.",
    diagram: `flowchart LR
  subgraph phone["Technician's phone"]
    field["Field app<br/>start, fill in, sign"]
    gps["GPS position"]
    idb[("IndexedDB<br/>reports and photos")]
    sw["Service worker<br/>offline app shell"]
  end

  office["Dashboard<br/>office and admins"]

  subgraph next["Next.js server"]
    sync["Sync API<br/>validates again"]
    actions["Server Actions"]
    pdf["PDF generation"]
  end

  subgraph supabase["Supabase"]
    auth["Auth"]
    db[("PostgreSQL<br/>RLS and triggers")]
    storage[("Private storage<br/>photos and signatures")]
  end

  mail["Resend"]
  osm["OpenStreetMap<br/>maps and geocoding"]

  gps -->|inside the plant area?| field
  sw -.-> field
  field <--> idb
  idb -->|when online| sync
  sync --> db
  sync --> storage
  office --> actions
  office -->|geofence editor| osm
  actions --> db
  actions --> pdf
  pdf --> mail
  next -->|session| auth`,
  },
  storix: {
    intro: "The storefront and the admin panel share one Supabase project. Database rules decide what each user can read or change, while checkout, payment confirmation and shipping quotes run on the server.",
    diagram: `flowchart LR
  subgraph browser["Visitor's browser"]
    shop["Shop and<br/>product page"]
    designer["Logo designer<br/>color, size, position"]
    cart[("Cart")]
  end

  subgraph next["Next.js server"]
    host["Storefront<br/>and admin"]
    checkout["Checkout"]
    webhook["Payment webhook<br/>checks signature"]
    quote["Shipping quotes"]
  end

  subgraph supabase["Supabase"]
    db[("PostgreSQL<br/>Row Level Security")]
    auth["Auth"]
    storage[("Storage<br/>logos")]
  end

  photos["Garment photos<br/>processed at build"]
  pay["Mercado Pago"]
  ship["Skydropx"]

  photos --> designer
  shop --> designer
  designer --> cart
  shop --> host
  shop -->|sign in| auth
  shop --> quote
  cart -->|pay| checkout
  host -->|public catalog| db
  host --> storage
  checkout --> db
  checkout --> pay
  pay -->|notifies| webhook
  webhook -->|confirms payment| db
  quote --> ship`,
  },
  "tax-fraud-detection": {
    intro: "A FastAPI backend runs the rule-based fraud engine, and a Next.js dashboard uploads the data, shows the progress and presents the case file. The chatbot is a separate service.",
    diagram: `flowchart LR
  gen["Data generator<br/>synthetic CSV files"]

  subgraph browser["Auditor's browser"]
    web["Dashboard<br/>Next.js"]
    trail["Case file and<br/>money-trail graph"]
    chat["Chatbot"]
  end

  subgraph backend["Backend"]
    api["REST API<br/>FastAPI"]
    engine["Fraud engine<br/>24 SQL detectors"]
    report["HTML report"]
  end

  db[("PostgreSQL<br/>records and results")]

  subgraph assistant["Chatbot service"]
    rag["Document search<br/>ChromaDB"]
    llm["Local LLM<br/>Ollama"]
  end

  gen -->|test data| web
  web -->|upload and start| api
  api -.->|live progress| web
  web --> trail
  api --> engine
  engine <--> db
  engine --> report
  chat --> rag
  rag --> llm`,
  },
  klientra: {
    intro: "The whole app is a set of static files. The interface reads and writes one database on the phone, and a service worker generated at build time keeps it working without a network.",
    diagram: `flowchart LR
  subgraph build["Build time"]
    files["Static export<br/>HTML, JS and CSS"]
    swgen["Service worker<br/>generator"]
  end

  host["Static host"]

  subgraph phone["Phone browser"]
    sw["Service worker<br/>cached app shell"]
    ui["Client list and forms<br/>React"]
    idb[("IndexedDB<br/>clients and payments")]
  end

  files -->|lists and hashes files| swgen
  files --> host
  swgen --> host
  host -->|first visit and updates| sw
  sw -.->|works offline| ui
  ui <-->|one transaction per change| idb`,
  },
};
