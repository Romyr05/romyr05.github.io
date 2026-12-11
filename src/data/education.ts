export type EducationItem = {
  id: string;
  title: string;
  category: "Degree" | "Certification";
  /** School (degrees) */
  institution?: string;
  /** Issuer (certifications) */
  provider?: string;
  /** "YYYY" or "YYYY-MM" */
  startDate?: string;
  endDate?: string;
  /** Shown after the end date, e.g. "(expected)" */
  note?: string;
  description?: string;
  url?: string;
  /** Path under /public, e.g. "/images/certificates/aws-ccp.png" */
  image?: string;
  /** Name of an SVG in src/icons/ (without .svg) */
  logo?: string;
};

// TODO: replace with your education and certifications.
export const education: EducationItem[] = [
  {
    id: "bscs",
    title: "BS Computer Science",
    category: "Degree",
    institution: "University of the Philippines Visayas",
    startDate: "2024",
    endDate: "2028",
    note: "(expected)",
    description: "Relevant: Data Structures, Databases, Software Engineering",
  },
  {
    id: "pshs",
    title: "PSHS Graduate",
    category: "Degree",
    institution: "Philippine Science High School Western Visayas Campus",
    startDate: "2018",
    endDate: "2024",
    description: "STEM Course",
  },
  {
    id: "cs50-python",
    title: "CS50 Python",
    category: "Certification",
    provider: "Harvard",
    endDate: "2026",
    image: "/images/certificates/cs50-python.png",
  },
  {
    id: "datacamp-associate-data-engineer-sql",
    title: "Associate Data Engineer in SQL",
    category: "Certification",
    provider: "DataCamp",
    endDate: "2026",
    image: "/images/certificates/datacamp-associate-data-engineer-sql.jpg",
  },
  {
    id: "datacamp-intermediate-git",
    title: "Intermediate Git",
    category: "Certification",
    provider: "DataCamp",
    endDate: "2026",
    image: "/images/certificates/datacamp-intermediate-git.jpg",
  },
  {
    id: "datacamp-intermediate-python",
    title: "Intermediate Python",
    category: "Certification",
    provider: "DataCamp",
    endDate: "2026",
    image: "/images/certificates/datacamp-intermediate-python.jpg",
  },
  {
    id: "datacamp-intermediate-sql",
    title: "Intermediate SQL",
    category: "Certification",
    provider: "DataCamp",
    endDate: "2026",
    image: "/images/certificates/datacamp-intermediate-sql.jpg",
  },
  {
    id: "cirrolytix-prompt-engineer",
    title: "Prompt Engineer Certification",
    category: "Certification",
    provider: "Cirrolytix",
    endDate: "2024",
  },
];
