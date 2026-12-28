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
};
