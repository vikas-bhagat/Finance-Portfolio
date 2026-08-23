export type EducationItem = {
  degree: string;
  field: string;
  school: string;
  period: string;
  status: string;
  highlights: string[];
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "PGDM",
    field: "Finance",
    school: "Kohinoor Management School",
    period: "2026 — 2028",
    status: "Pursuing",
    highlights: [
      "Core finance: corporate finance, markets, accounting",
      "Analytics-forward electives",
      "Live projects & case competitions",
    ],
  },
  {
    degree: "BCA",
    field: "Computer Applications",
    school: "Yashwantrao Chavan Maharashtra Open University",
    period: "Completed 2026",
    status: "Completed ✓",
    highlights: [
      "Programming, DBMS & computational foundations",
      "Data analytics self-learning track alongside",
      "Graduated with a builder's mindset",
    ],
  },
];
