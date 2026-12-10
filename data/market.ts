export type Kpi = {
  label: string;
  value: string;
  change: number;
  spark: number[];
};

export type Company = {
  ticker: string;
  name: string;
  price: number;
  change: number;
  pe: number;
  mcap: string;
  roe: number;
  roce: number;
  de: number;
  epsGrowth: number;
  sector: string;
  spark: number[];
};

export const KPIS: Kpi[] = [
  {
    label: "NIFTY 50",
    value: "24,810.45",
    change: 0.62,
    spark: [80, 82, 81, 84, 86, 85, 88, 87, 90, 92, 91, 94],
  },
  {
    label: "SENSEX",
    value: "81,455.40",
    change: 0.58,
    spark: [70, 72, 71, 74, 73, 76, 75, 78, 80, 79, 82, 84],
  },
  {
    label: "USD / INR",
    value: "84.12",
    change: -0.15,
    spark: [88, 87, 87.5, 86, 86.5, 85, 85.5, 84.5, 85, 84.2, 84.6, 84.1],
  },
  {
    label: "MARKET TREND",
    value: "BULLISH ",
    change: 0.42,
    spark: [40, 48, 44, 56, 52, 62, 58, 68, 64, 74, 78, 84],
  },
];

export const COMPANIES: Company[] = [
  {
    ticker: "RELIANCE",
    name: "Reliance Industries",
    price: 2931.4,
    change: 1.24,
    pe: 24.8,
    mcap: "19.8L Cr",
    roe: 9.1,
    roce: 10.4,
    de: 0.44,
    epsGrowth: 12.5,
    sector: "Energy",
    spark: [30, 34, 33, 38, 41, 39, 44, 46, 45, 49, 52, 55],
  },
  {
    ticker: "TCS",
    name: "Tata Consultancy Svcs",
    price: 4102.75,
    change: -0.32,
    pe: 30.1,
    mcap: "14.9L Cr",
    roe: 51.2,
    roce: 64.7,
    de: 0.07,
    epsGrowth: 9.8,
    sector: "IT",
    spark: [50, 52, 55, 54, 57, 56, 58, 57, 60, 59, 61, 60],
  },
  {
    ticker: "HDFCBANK",
    name: "HDFC Bank",
    price: 1684.2,
    change: 0.87,
    pe: 18.6,
    mcap: "12.8L Cr",
    roe: 16.8,
    roce: 13.9,
    de: 0.82,
    epsGrowth: 14.2,
    sector: "Banking",
    spark: [40, 42, 41, 45, 47, 46, 49, 51, 50, 53, 55, 57],
  },
  {
    ticker: "INFY",
    name: "Infosys",
    price: 1878.9,
    change: 0.45,
    pe: 27.4,
    mcap: "7.8L Cr",
    roe: 31.6,
    roce: 39.8,
    de: 0.09,
    epsGrowth: 8.7,
    sector: "IT",
    spark: [35, 37, 36, 39, 41, 43, 42, 45, 47, 46, 49, 51],
  },
  {
    ticker: "SBIN",
    name: "State Bank of India",
    price: 826.55,
    change: -0.58,
    pe: 10.2,
    mcap: "7.4L Cr",
    roe: 20.1,
    roce: 11.6,
    de: 1.31,
    epsGrowth: 22.4,
    sector: "Banking",
    spark: [25, 28, 27, 31, 34, 33, 37, 40, 42, 41, 45, 47],
  },
];

export const SECTOR_PERF = [
  { name: "IT", change: 1.21 },
  { name: "BANK", change: 0.84 },
  { name: "AUTO", change: -0.42 },
  { name: "PHARMA", change: 0.67 },
  { name: "FMCG", change: 0.23 },
  { name: "METAL", change: -1.05 },
  { name: "ENERGY", change: 0.95 },
  { name: "REALTY", change: -0.71 },
  { name: "FIN SERVICE", change: 0.58 },
];

export const RATIOS = [
  { label: "ROE", desc: "Return on Equity", good: "high" as const },
  { label: "ROCE", desc: "Return on Capital Employed", good: "high" as const },
  { label: "D/E", desc: "Debt to Equity", good: "low" as const },
  { label: "EPS GR.", desc: "Earnings Growth YoY", good: "high" as const },
];

export const INSIGHTS = [
  {
    title: "Breadth improving",
    body: "Advance-decline ratio at 1.8 with mid-caps participating  -  momentum is broadening beyond index heavyweights.",
    tone: "up" as const,
  },
  {
    title: "Banking leads quality",
    body: "PSU banks show EPS growth >20% with re-rating headroom; HDFC Bank offers large-cap stability at 18 earnings.",
    tone: "up" as const,
  },
  {
    title: "Watch metals & realty",
    body: "Rate-sensitive pockets are lagging; a hawkish global tilt could extend underperformance here.",
    tone: "down" as const,
  },
  {
    title: "INR range-bound",
    body: "USD/INR holds an 83.5-84.5 band; RBI intervention keeps volatility contained for now.",
    tone: "flat" as const,
  },
];

export const DISCLAIMER =
  "ILLUSTRATIVE DEMO DATA  -  static values for demonstration only. Not live market information or investment advice.";
