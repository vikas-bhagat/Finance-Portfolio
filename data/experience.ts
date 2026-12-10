export type Experience = {
  role: string;
  company: string;
  duration: string;
  type: string;
  mode?: string;
  responsibilities: string[];
  tools?: string[];
  keyLearning?: string;
};

export const EXPERIENCE: Experience[] = [
  {
    role: "Financial Analysis Intern",
    company: "YuvaIntern",
    duration: "Sep 2026  -  Nov 2026",
    type: "Internship",
    mode: "Remote",
    responsibilities: [
      "Analysed the financial statements of Infosys Limited, including Profit & Loss Account, Balance Sheet and Cash Flow Statement.",
      "Conducted comparative financial ratio analysis of Infosys Limited and TCS, evaluating profitability, liquidity, leverage and financial efficiency.",
      "Worked on the valuation of Infosys Limited using Discounted Cash Flow (DCF) and Relative Valuation methods.",
      "Gained basic exposure to equity research through company fundamentals, financial performance review, and preparation of a research report and presentation.",
    ],
    tools: ["MS Excel", "Financial Statement Analysis", "DCF Valuation", "Relative Valuation"],
  },
  {
    role: "Data Operator Intern",
    company: "Rajlaxmi Solution Pvt. Ltd.",
    duration: "Feb 2026  -  Apr 2026",
    type: "Internship",
    responsibilities: [
      "Processed 100,000+ records in MS Excel to support backend operations and structured data management.",
      "Managed customer records and backend operations in Bitrix24 CRM.",
      "Monitored lead and deal pipelines and updated inactive, due-today and overdue activity statuses.",
      "Coordinated with Sales and Marketing teams on deal progress and customer process updates.",
      "Maintained employee and intern personal information in backend records.",
    ],
    tools: ["MS Excel", "Bitrix24 CRM", "Data Management"],
  },
  {
    role: "Data Operations & Reporting Intern",
    company: "Jyot",
    duration: "Dec 2025  -  Jan 2026",
    type: "Internship",
    responsibilities: [
      "Cleaned, formatted and validated Excel datasets for reporting.",
      "Used VLOOKUP, MATCH, FILTER, QUERY and SORT functions to extract and analyse data.",
    ],
    tools: ["Microsoft Excel"],
  },
];
