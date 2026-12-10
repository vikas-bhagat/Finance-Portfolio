export type EducationItem = {
  degree: string;
  field: string;
  school: string;
  period: string;
  status: string;
  score?: string;
  highlights: string[];
};

export const EDUCATION: EducationItem[] = [
  {
    degree: "PGDM",
    field: "Finance",
    school: "Kohinoor Management School, Mumbai",
    period: "2026  -  2028",
    status: "Pursuing",
    highlights: [
      "Post Graduate Diploma in Management",
      "Finance specialisation",
      "Mumbai, Maharashtra",
    ],
  },
  {
    degree: "BCA",
    field: "Computer Applications",
    school:
      "Yashwantrao Chavan Maharashtra Open University, Nashik",
    period: "2023  -  2026",
    status: "Completed",
    score: "67.63%",
    highlights: [
      "Bachelor of Computer Applications",
      "Nashik, Maharashtra",
      "Completed in 2026",
    ],
  },
];
