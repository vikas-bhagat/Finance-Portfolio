export type SkillGroup = {
  title: string;
  icon: string;
  color: string;
  skills: string[];
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: "Domain Knowledge",
    icon: "",
    color: "#34d399",
    skills: [
      "Financial Statement Analysis",
      "Ratio Analysis",
      "Cash Flow Analysis",
      "Peer Benchmarking",
      "Equity Research",
      "Financial Reporting",
      "EBITDA",
      "PAT",
      "ROA",
      "ROE",
      "Margin Analysis",
    ],
  },
  {
    title: "Valuation & Modelling",
    icon: "",
    color: "#38bdf8",
    skills: [
      "DCF Valuation",
      "WACC",
      "Terminal Growth",
      "Relative Valuation (P/E)",
      "Basic Financial Modelling",
      "Forecasting Financial Statements",
    ],
  },
  {
    title: "Technical Skills",
    icon: "",
    color: "#a78bfa",
    skills: [
      "MS Excel (VLOOKUP, XLOOKUP, MATCH, FILTER, QUERY, Pivot Tables)",
      "Google Sheets",
      "Power BI",
      "Basic SQL",
      "Python",
    ],
  },
  {
    title: "Data & Corporate Skills",
    icon: "",
    color: "#f472b6",
    skills: [
      "Data Cleaning",
      "Data Validation",
      "KPI Tracking",
      "Dashboard Development",
      "Analytical Thinking",
      "Communication",
      "Time Management",
      "Teamwork",
    ],
  },
  {
    title: "Investment Knowledge",
    icon: "",
    color: "#facc15",
    skills: [
      "Basic Stock Market Fundamentals",
      "Investing",
      "Portfolio Management Concepts",
      "Financial Planning Basics",
    ],
  },
  {
    title: "CRM & Data Operations",
    icon: "",
    color: "#7dd3fc",
    skills: [
      "Bitrix24 CRM",
      "Lead & Deal Pipeline Tracking",
      "Data Management",
      "Data Cleaning",
      "Data Validation",
      "KPI Tracking",
    ],
  },
];
