export type Project = {
  id: string;
  num: string;
  title: string;
  company: string;
  status: "Ongoing" | "Completed";
  duration: string;
  tagline: string;
  description: string[];
  tools: string[];
  preview: "valuation" | "financials";
};

export const PROJECTS: Project[] = [
  {
    id: "reliance-valuation",
    num: "01",
    title: "Independent Financial Modelling & Valuation",
    company: "Reliance Industries Limited",
    status: "Ongoing",
    duration: "Dec 2026  -  Present",
    tagline: "Integrated financial model with DCF and sum-of-the-parts valuation.",
    description: [
      "Analysing five years of historical financial statements, business segments and key financial ratios.",
      "Developing an integrated financial model with revenue forecasts, profitability projections and cash flow analysis.",
      "Working on WACC, Discounted Cash Flow (DCF), Comparable Company Analysis and Sum-of-the-Parts (SOTP) valuation.",
      "Evaluating business performance, investment risks and valuation drivers using Excel.",
    ],
    tools: [
      "Microsoft Excel",
      "Financial Modelling",
      "Ratio Analysis",
      "DCF Valuation",
    ],
    preview: "valuation",
  },
  {
    id: "eternal-financial-analysis",
    num: "02",
    title: "Financial Statement Analysis",
    company: "Eternal Limited",
    status: "Completed",
    duration: "Aug 2026  -  Sep 2026",
    tagline: "Five-year performance analysis with an interactive Power BI dashboard.",
    description: [
      "Analysed five-year financial data (FY22-FY26), including Revenue, Adjusted EBITDA, PAT, Balance Sheet and Cash Flow using MS Excel.",
      "Performed profitability, liquidity and leverage ratio analysis.",
      "Built an interactive Power BI dashboard covering Revenue, Profitability, Balance Sheet, Cash Flow, Ratio Analysis and key financial insights.",
    ],
    tools: ["MS Excel", "Power BI"],
    preview: "financials",
  },
];
