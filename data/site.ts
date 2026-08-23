export const SITE = {
  name: "Vikas Bhagat",
  firstName: "Vikas",
  initials: "VB",
  role: "PGDM Finance Student × Data Analytics Enthusiast × Technology Learner",
  tagline:
    "Turning Data into Insights and Insights into Better Business Decisions.",
  intro:
    "I am a PGDM Finance student with a background in Computer Applications. I am interested in combining financial knowledge, data analytics and technology to solve real-world business problems.",
  email: "vikasbhagat3011@gmail.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://vikas-bhagat.vercel.app",
};

export const SOCIALS = {
  linkedin: "https://www.linkedin.com/in/vikas-bhagat-/",
  github: "https://github.com/vikas-bhagat",
  email: `mailto:${SITE.email}`,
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
