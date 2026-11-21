export type Achievement = {
  id: string;
  title: string;
  organizer?: string;
  /** e.g. "Champion", or a list like ["Regional Champion", "National Qualifiers"] for one bubble each */
  position: string | string[];
  type:
    | "Hackathon"
    | "CTF"
    | "Competition"
    | "Olympiad"
    | "Academic"
    | "Award"
    | "Startup Competition"
    | "Other";
  /** "YYYY-MM-DD" or "YYYY-MM" or "YYYY" */
  date: string;
  /** One sentence on what you did or how you placed */
  description?: string;
  /** Path under /public, e.g. "/images/achievements/my-photo.jpg" */
  image?: string;
  url?: string;
  /** Blog post id with the write-up */
  relatedPost?: string;
  /** Project id built for this */
  relatedProject?: string;
  /** Show as a big card in the Highlights row on /achievements */
  featured?: boolean;
};

export const achievements: Achievement[] = [
  {
    id: "psc11",
    title: "Philippine Startup Challenge 11",
    position: ["Regional Champion", "National Qualifiers"],
    type: "Startup Competition",
    date: "2026-10",
    description: "Regional Champion and a National Qualifier",
    featured: true,
    image: "TODO",
  },
  {
    id: "hackiloilo2026",
    title: "Hack Iloilo 2026",
    position: "Champion",
    type: "Hackathon",
    date: "2026-10",
    description: "Champion in Hack Iloilo 2026",
    featured: true,
    image: "TODO",
  },
  {
    id: "reph-hack-2026",
    title: "RELX AI Summit 2026",
    position: "1st Runner-Up",
    type: "Hackathon",
    date: "2026-10",
    description: "1st runner up in the RELX AI Summit 2026",
    featured: true,
    image: "TODO",
  },
  {
    id: "cybersec-ctf",
    title: "Hack4Gov 5 Cybersecurity CTF",
    position: "1st Runner-Up",
    type: "CTF",
    date: "2026-10",
    description:
      "Secured 1st runner-up in a regional cybersecurity capture-the-flag competition.",
    featured: true,
    image: "/images/achievements/cybersec-ctf.jpg",
  },
  {
    id: "quantum-computing-ctf",
    title: "Quantum Computing CTF",
    position: "Champion",
    type: "Hackathon",
    date: "2026-07",
    description:
      "Champion in the Philippines' first quantum-themed CTF competition.",
    featured: true,
    image: "/images/achievements/quantum-computing-ctf.jpg",
  },
  {
    id: "cpu-tracktech",
    title: "CPU TrackTech",
    position: "Champion",
    type: "Hackathon",
    date: "2026-01",
    description:
      "Champion in a regional hackathon with an AI-powered monitoring application.",
    featured: true,
    image: "/images/achievements/cpu-tracktech.jpg",
  },
  {
    id: "cybersec-ctf",
    title: "Hack4Gov Cybersecurity CTF",
    position: "1st Runner-Up",
    type: "CTF",
    date: "2025-10",
    description:
      "Secured 1st runner-up in a regional cybersecurity capture-the-flag competition.",
    featured: true,
    image: "/images/achievements/cybersec-ctf.jpg",
  },
  {
    id: "noi-ph",
    title: "National Olympiad in Informatics (NOI.PH)",
    position: "Participant",
    type: "Olympiad",
    date: "2024",
    description:
      "Participated in the National Olympiad in Informatics Philippines.",
  },
];
