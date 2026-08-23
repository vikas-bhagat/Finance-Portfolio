export type Skill = {
  name: string;
  blurb: string;
  project: string;
  ring: 1 | 2;
  color: string;
};

export const SKILLS: Skill[] = [
  {
    name: "Excel",
    blurb: "Advanced modelling, pivot engines & financial templates.",
    project: "Sales Analytics Dashboard",
    ring: 1,
    color: "#22c55e",
  },
  {
    name: "SQL",
    blurb: "Joins, aggregations & analysis-ready data layers.",
    project: "Banking Analytics Dashboard",
    ring: 1,
    color: "#38bdf8",
  },
  {
    name: "Power BI",
    blurb: "Star schemas, DAX measures & executive dashboards.",
    project: "Sales Analytics Dashboard",
    ring: 1,
    color: "#f2c811",
  },
  {
    name: "Python",
    blurb: "Pandas, NumPy & automation for real datasets.",
    project: "AI Stock Market Analysis",
    ring: 2,
    color: "#eab308",
  },
  {
    name: "Tableau",
    blurb: "Interactive storytelling & parameter-driven views.",
    project: "Banking Analytics Dashboard",
    ring: 2,
    color: "#8b5cf6",
  },
  {
    name: "Finance",
    blurb: "Statements, valuation logic & market mechanics.",
    project: "PGDM Finance @ KMS",
    ring: 2,
    color: "#34d399",
  },
  {
    name: "Accounting",
    blurb: "Reading the numbers behind the business.",
    project: "PGDM core terms",
    ring: 1,
    color: "#60a5fa",
  },
  {
    name: "Business Analysis",
    blurb: "Framing problems into decision-ready insights.",
    project: "All three flagship projects",
    ring: 2,
    color: "#f472b6",
  },
  {
    name: "Streamlit",
    blurb: "Shipping analytics as fast web apps.",
    project: "Internal finance tools",
    ring: 1,
    color: "#fb7185",
  },
  {
    name: "Data Analytics",
    blurb: "End-to-end: raw data → insight → action.",
    project: "AI Stock Market Analysis",
    ring: 2,
    color: "#a78bfa",
  },
];
