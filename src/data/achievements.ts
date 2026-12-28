export type Photo = {
  src: string;
  width: number;
  height: number;
  /** What the photo shows, for screen readers. */
  alt: string;
};

export type GalleryPhoto = Photo & { caption: string };

export type Achievement = {
  title: string;
  place: string;
  venue: string;
  description: string;
  tech: string[];
  photo?: Photo;
};

export const achievements: Achievement[] = [
  {
    title: "Programming Club",
    place: "President",
    venue: "TecNM Campus Saltillo",
    description:
      "Lead the campus programming club and teach sessions on problem solving, introductory ICPC, frontend, backend, servers, Linux and DevOps.",
    tech: ["Leadership", "ICPC", "Linux", "DevOps"],
    photo: {
      src: "/hackatons/hackaton8.jpeg",
      width: 1600,
      height: 900,
      alt: "Fernando explaining Git branches on a whiteboard",
    },
  },
  {
    title: "HackMTY 2026",
    place: "Participant",
    venue: "Infosys challenge",
    description:
      "Built a tax-fraud detection solution for the Infosys challenge at LATAM's largest hackathon.",
    tech: ["Fraud Detection", "Data"],
    photo: {
      src: "/hackatons/hackaton16.jpeg",
      width: 1600,
      height: 1200,
      alt: "Fernando and his team presenting their fraud detection app to two judges at HackMTY",
    },
  },
  {
    title: "HackMTY",
    place: "Participant",
    venue: "Biggest hackathon in LATAM",
    description:
      "Built a mobile app for tax tracking with my team: scan tickets, calculate taxes, generate invoices and file tax returns.",
    tech: ["React Native", "Go", "Python", "Supabase"],
    photo: {
      src: "/hackatons/hackaton20.jpeg",
      width: 1600,
      height: 1200,
      alt: "Fernando and his team posing in front of the illuminated HackMTY sign",
    },
  },
  {
    title: "Hackatec",
    place: "Participant",
    venue: "TecNM Campus Saltillo",
    description:
      "Gov-tech recycling app: citizens scan a machine, deposit recyclables, and an ESP32 weighs them and pays out a special crypto usable for taxes, fines and license plates.",
    tech: ["Flutter", "Go", "ESP32"],
  },
  {
    title: "Programming Challenge — Advanced",
    place: "4th Place",
    venue: "TecNM Campus Saltillo",
    description:
      "Finished 4th place in the advanced category of the programming challenge, solving algorithmic problems in Python.",
    tech: ["Python", "Algorithms"],
  },
  {
    title: "Programming Challenge — Beginner",
    place: "Top 10",
    venue: "TecNM Campus Saltillo",
    description:
      "Top 10 finish in my first semester of college, solving algorithmic problems in Go.",
    tech: ["Go", "Algorithms"],
  },
  {
    title: "Networking Challenge — Beginner",
    place: "Top 10",
    venue: "TecNM Campus Saltillo",
    description:
      "Top 10 finish simulating industrial networks with Cisco Packet Tracer.",
    tech: ["Cisco Packet Tracer", "Networking"],
  },
];

/** Photos under the cards, in display order. */
export const gallery: GalleryPhoto[] = [
  {
    src: "/hackatons/hackaton2.jpeg",
    width: 1600,
    height: 1200,
    caption: "HackMTY 2026",
    alt: "The team holding their HackMTY stickers next to their screens",
  },
  {
    src: "/hackatons/hackaton5.jpeg",
    width: 1600,
    height: 1200,
    caption: "NASA Space Apps Challenge, Saltillo",
    alt: "Group photo in the arena, many wearing NASA Space Apps Challenge shirts",
  },
  {
    src: "/hackatons/hackaton12.jpeg",
    width: 1600,
    height: 1200,
    caption: "AWS Summit Mexico City",
    alt: "Group photo behind the AWS Summit sign in Mexico City",
  },
  {
    src: "/hackatons/hackaton9.jpeg",
    width: 1080,
    height: 491,
    caption: "Hackathon with the team",
    alt: "Five teammates around a table with laptops and an astronaut plush",
  },
  {
    src: "/hackatons/hackaton11.jpeg",
    width: 960,
    height: 1280,
    caption: "Project demo",
    alt: "A team showing its project on a monitor to the evaluators in a gym",
  },
  {
    src: "/hackatons/hackaton6.jpeg",
    width: 1600,
    height: 900,
    caption: "Premio a la Innovación, UTC",
    alt: "Group photo at the Premio a la Innovación event",
  },
  {
    src: "/hackatons/hackaton15.jpeg",
    width: 1600,
    height: 1200,
    caption: "AWS Summit Mexico City",
    alt: "Large group of attendees behind the AWS Summit sign in Mexico City",
  },
  {
    src: "/hackatons/hackaton19.jpeg",
    width: 1280,
    height: 591,
    caption: "With the team",
    alt: "Five people in a campus hall, one of them holding a plaque",
  },
  {
    src: "/hackatons/hackaton13.jpeg",
    width: 900,
    height: 1600,
    caption: "Working through a problem",
    alt: "Three people focused on a laptop",
  },
  {
    src: "/hackatons/hackaton18.jpeg",
    width: 1600,
    height: 1200,
    caption: "TecNM",
    alt: "Fernando with two teammates in front of a Tecnológico Nacional de México banner",
  },
  {
    src: "/hackatons/hackaton17.jpeg",
    width: 1600,
    height: 1200,
    caption: "In the server room",
    alt: "Fernando with two teammates next to a network rack",
  },
  {
    src: "/hackatons/hackaton3.jpeg",
    width: 738,
    height: 1600,
    caption: "Network rack",
    alt: "A person taking notes in front of a network rack",
  },
  {
    src: "/hackatons/hackaton14.jpeg",
    width: 1600,
    height: 1200,
    caption: "A break with the team",
    alt: "Fernando with two teammates resting next to a desk",
  },
  {
    src: "/hackatons/hackaton10.jpeg",
    width: 900,
    height: 1600,
    caption: "Working session",
    alt: "Fernando and a teammate working on laptops in a classroom",
  },
  {
    src: "/hackatons/hackaton4.jpeg",
    width: 738,
    height: 1600,
    caption: "In the terminal",
    alt: "A person seen from behind working in a terminal",
  },
  {
    src: "/hackatons/hackaton1.jpeg",
    width: 1200,
    height: 1600,
    caption: "Late work with the team",
    alt: "Fernando with two teammates working in the server room",
  },
];
