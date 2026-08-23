export type Experience = {
  role: string;
  company: string;
  duration: string;
  type: string;
  responsibilities: string[];
  tools?: string[];
  keyLearning?: string;
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Data Entry Operations",
    company: "Jyot India",
    duration: "2026 — Completed",
    type: "Work Experience",
    responsibilities: [
      "Data entry and data management",
      "Maintaining accurate records",
      "Data verification and quality checking",
      "Spreadsheet/data handling",
      "Organizing and updating information",
    ],
  },
  {
    role: "Data Operator",
    company: "Rajlaxmi Solutions Private Limited",
    duration: "2026 — Completed",
    type: "Work Experience",
    responsibilities: [
      "Data entry and data processing",
      "Data verification and quality checking",
      "Maintaining and organizing records",
      "Spreadsheet/data handling",
      "Supporting day-to-day data operations",
    ],
  },
];
