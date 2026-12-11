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
  /** Optional end, same formats as `date`; shows a range like "Oct – Nov 2026" */
  endDate?: string;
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
    relatedPost: "philippine-startup-challenge-11",
    position: ["Regional Champion", "National Qualifiers"],
    type: "Startup Competition",
    date: "2026-10",
    endDate: "2026-11",
    description: "Regional Champion and a National Qualifier",
    featured: true,
    image: "/images/achievements/psc11.jpeg",
  },
  {
    id: "hackiloilo2026",
    title: "Hack Iloilo 2026",
    relatedPost: "hack-iloilo-2026",
    position: "Champion",
    type: "Hackathon",
    date: "2026-10",
    description: "Champion in Hack Iloilo 2026",
    featured: true,
    image: "/images/achievements/hackiloilo-2026.jpeg",
  },
  {
    id: "reph-hack-2026",
    title: "RELX AI Summit 2026",
    relatedPost: "relx-ai-summit-2026",
    position: "1st Runner-Up",
    type: "Hackathon",
    date: "2026-10",
    description: "1st runner up in the RELX AI Summit 2026",
    featured: true,
    image: "/images/achievements/relx-ai-summit-2026.jpg",
  },
  {
    id: "cybersec-ctf",
    title: "Hack4Gov 5 Cybersecurity CTF",
    relatedPost: "hack4gov-5-ctf-2026",
    position: "1st Runner-Up",
    type: "CTF",
    date: "2026-10",
    description:
      "Secured 1st runner-up in a regional cybersecurity capture-the-flag competition.",
    featured: true,
    image: "/images/achievements/hack4gov-2026.jpeg",
  },
  {
    id: "quantum-computing-ctf",
    title: "Quantum Computing CTF",
    relatedPost: "quantum-computing-ctf",
    position: "Champion",
    type: "Hackathon",
    date: "2026-06",
    description:
      "Champion in the Philippines' first quantum-themed CTF competition.",
    featured: true,
    image: "/images/achievements/quantum-computing-ctf.jpg",
  },
  {
    id: "cpu-tracktech",
    title: "CPU TrackTech",
    relatedPost: "cpu-tracktech",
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
    relatedPost: "hack4gov-ctf-2025",
    position: "1st Runner-Up",
    type: "CTF",
    date: "2025-10",
    description:
      "Secured 1st runner-up in a regional cybersecurity capture-the-flag competition.",
    featured: true,
    image: "/images/achievements/hack4gov-2025.jpg",
  },
  {
    id: "noi-ph",
    title: "National Olympiad in Informatics (NOI.PH)",
    relatedPost: "noi-ph-2024",
    position: "Participant",
    type: "Olympiad",
    date: "2024",
    description:
      "Participated in the National Olympiad in Informatics Philippines.",
  },
];
