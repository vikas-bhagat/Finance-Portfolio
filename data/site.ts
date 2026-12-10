export const SITE = {
  name: "Vikas Bhagat",
  firstName: "Vikas",
  initials: "VB",
  role: "Finance & Financial Analysis Professional",
  headline: "Finance  Financial Analysis  Data Analytics",
  tagline: "Turning financial data into clear, decision-ready insights.",
  intro:
    "I am currently pursuing PGDM in Finance at Kohinoor Management School, Mumbai, and have completed my Bachelor of Computer Applications (BCA). I have experience in financial analysis and data operations through three internships. My interests include financial statement analysis, financial modelling, company valuation, equity research and data analytics. I enjoy understanding business performance through financial data and analytical tools. I am continuously developing my finance and analytical skills.",
  location: "Mumbai, India",
  email: "vikasbhagat3011@gmail.com",
  phone: "+91 9960143420",
  phoneHref: "tel:+919960143420",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://finance-portfolio-hazel.vercel.app",
};

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/vikas-bhagat-/",
  email: `mailto:${SITE.email}`,
  phone: SITE.phoneHref,
} as const;

export const NAV_LINKS = [
  { id: "home", label: "HOME" },
  { id: "about", label: "ABOUT" },
  { id: "journey", label: "JOURNEY" },
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "lab", label: "FINANCE LAB" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "education", label: "EDUCATION" },
  { id: "contact", label: "CONTACT" },
] as const;
