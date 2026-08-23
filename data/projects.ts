export type Project = {
  id: string;
  num: string;
  title: string;
  tagline: string;
  tech: string[];
  problem: string;
  solution: string;
  features: string[];
  results: string[];
  caseStudy: string[];
  metrics?: { label: string; value: string }[];
  preview: "stock" | "sales" | "banking";
  links: { demo?: string; github?: string; dashboard?: string; label?: string };
};

export const PROJECTS: Project[] = [
  {
    id: "ai-stock",
    num: "01",
    title: "AI Stock Market Analysis",
    tagline: "ML-powered equity research & prediction platform",
    tech: ["Python", "Flask", "yFinance", "Pandas", "NumPy", "Scikit-learn"],
    problem:
      "Retail investors rely on scattered sources and gut feeling. Historical price behaviour, volatility and fundamentals are hard to interpret without expensive terminals.",
    solution:
      "A Python web platform that pulls live market data via yFinance, engineers technical features and applies Scikit-learn models to surface trends, risk metrics and price-direction signals through a clean Flask dashboard.",
    features: [
      "Live + historical OHLCV data pipeline",
      "Moving averages, RSI & volatility indicators",
      "ML price-direction classification",
      "Interactive company comparison",
      "Risk & return analytics per ticker",
    ],
    results: [
      "Backtested direction signals across NIFTY 50 constituents",
      "Cut manual research time from hours to minutes",
      "Modular ML pipeline ready for new models",
    ],
    caseStudy: [
      "Engineered 20+ features from raw price series — lagged returns, rolling volatility and momentum windows.",
      "Benchmarked Logistic Regression, Random Forest and Gradient Boosting; selected the best on time-series cross-validation rather than random splits to avoid look-ahead bias.",
      "Wrapped the whole pipeline in a Flask app with caching so repeated ticker queries return instantly.",
    ],
    metrics: [
      { label: "Tickers Covered", value: "50+" },
      { label: "Features / Model", value: "20+" },
      { label: "Stack Depth", value: "6 libs" },
    ],
    preview: "stock",
    links: {},
  },
  {
    id: "sales-dashboard",
    num: "02",
    title: "Sales Analytics Dashboard",
    tagline: "End-to-end Power BI commercial review",
    tech: ["Power BI", "DAX", "Power Query"],
    problem:
      "Sales teams reviewed revenue in static spreadsheets — no single view of revenue, profit, product mix or regional performance, and month-end reporting took days.",
    solution:
      "A fully modelled Power BI dashboard with a star-schema data model, DAX measures and drill-downs across product, region and time — turning raw transactions into an interactive decision cockpit.",
    features: [
      "Revenue · Sales · Profit KPI strip",
      "Product performance matrix",
      "Regional performance map & rankings",
      "Month-over-month trend decomposition",
      "Dynamic slicers & drill-through pages",
    ],
    results: [
      "Month-end reporting cycle reduced from days to minutes",
      "Identified top-decile products driving profit concentration",
      "Flagged underperforming regions for corrective action",
    ],
    caseStudy: [
      "Cleaned and shaped raw exports with Power Query into a fact + dimension star schema.",
      "Built 15+ reusable DAX measures (YoY growth, margin %, running totals) instead of hardcoded columns.",
      "Designed a report theme and bookmark navigation so leadership can self-serve every question.",
    ],
    metrics: [
      { label: "Revenue Tracked", value: "₹12.4M" },
      { label: "Profit Margin", value: "18.6%" },
      { label: "Regions", value: "8" },
    ],
    preview: "sales",
    links: {},
  },
  {
    id: "banking-dashboard",
    num: "03",
    title: "Banking Analytics Dashboard",
    tagline: "Tableau retail-banking portfolio intelligence",
    tech: ["Tableau", "SQL", "Excel"],
    problem:
      "A retail banking portfolio lacked a consolidated lens on deposits, loans, customer segments and branch health — risk exposure was invisible until quarterly reviews.",
    solution:
      "An interactive Tableau dashboard consolidating account-level data into executive views of deposit growth, loan book quality, segment profitability and branch scorecards, backed by SQL preparation layers.",
    features: [
      "Deposit vs loan portfolio overview",
      "Customer segmentation analytics",
      "Branch-level performance scorecards",
      "Asset-quality & delinquency flags",
      "Guided story for stakeholder reviews",
    ],
    results: [
      "Single source of truth replacing 5 fragmented reports",
      "Faster identification of high-value segments",
      "Adopted as the default review pack for mock board meetings",
    ],
    caseStudy: [
      "Wrote SQL joins and aggregations to build an analysis-ready table from normalized banking tables.",
      "Used Tableau parameters for scenario toggles (segment, period, product) inside one worksheet set.",
      "Applied financial-domain logic — NIM-style ratios and bucketed delinquency — to make charts board-ready.",
    ],
    metrics: [
      { label: "Accounts Modeled", value: "10K+" },
      { label: "Reports Replaced", value: "5" },
      { label: "Refresh Time", value: "< 1 min" },
    ],
    preview: "banking",
    links: {},
  },
];
