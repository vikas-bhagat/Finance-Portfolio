export type JourneyStage = {
  title: string;
  period: string;
  summary: string;
  details: string[];
  icon: string;
};

export const JOURNEY: JourneyStage[] = [
  {
    title: "BCA",
    period: "Where it started",
    summary: "Computer Applications — code, databases and computational thinking.",
    details: [
      "Learned programming fundamentals with Python and web technologies",
      "Built a strong base in DBMS, networking and mathematics for computing",
      "Discovered a fascination for how data drives decisions",
    ],
    icon: "{ }",
  },
  {
    title: "Data & Analytics",
    period: "The unlock",
    summary: "Excel → SQL → Power BI → Tableau → Python. The analyst toolkit.",
    details: [
      "Advanced Excel modelling, then SQL for real datasets",
      "Power BI and Tableau for executive-grade storytelling",
      "Python with Pandas/NumPy for serious analysis",
    ],
    icon: "📊",
  },
  {
    title: "Projects & Data Operations",
    period: "Learning by shipping",
    summary: "Stock-analysis AI, sales & banking dashboards, real data operations.",
    details: [
      "AI Stock Market Analysis — Python, Flask, Scikit-learn",
      "Sales & Banking dashboards in Power BI and Tableau",
      "Data entry & operations roles building accuracy and discipline",
    ],
    icon: "🚀",
  },
  {
    title: "BCA Completed",
    period: "2026 ✓",
    summary: "Degree in hand. Foundation set for the finance leap.",
    details: [
      "Completed Bachelor of Computer Applications — 2026",
      "Capstone work blended data tooling with business use-cases",
      "Next stop: formal finance depth",
    ],
    icon: "🎓",
  },
  {
    title: "PGDM Finance",
    period: "2026 — 2028",
    summary: "Kohinoor Management School — corporate finance, markets, strategy.",
    details: [
      "Core terms in finance, accounting and economics",
      "Analytics electives to keep the data edge sharp",
      "Industry projects, case competitions and live business exposure",
    ],
    icon: "📈",
  },
  {
    title: "Finance + Analytics",
    period: "The intersection",
    summary: "Where the BCA toolkit meets PGDM financial rigor.",
    details: [
      "Financial modelling powered by Python automation",
      "Dashboards that answer valuation & risk questions",
      "Speaking both languages: business and engineering",
    ],
    icon: "⚡",
  },
  {
    title: "Future Career",
    period: "The mission",
    summary: "Building a career at Finance × Data × Technology.",
    details: [
      "Target roles: Financial Analyst, Data Analyst, Business Analyst",
      "Long-term: leading data-driven finance transformation",
      "Always learning — currently deepening ML for finance",
    ],
    icon: "🎯",
  },
];
