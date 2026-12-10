import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import JourneyTimeline from "@/components/JourneyTimeline";
import Projects from "@/components/Projects";
import SkillUniverse from "@/components/SkillUniverse";
import FinanceLab from "@/components/FinanceLab";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import Education from "@/components/Education";
import Resume from "@/components/Resume";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import EasterEgg from "@/components/EasterEgg";
import { SITE, SOCIALS } from "@/data/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: SITE.name,
  jobTitle: "Finance & Financial Analysis Professional | PGDM Finance Student",
  description: SITE.intro,
  email: `mailto:${SITE.email}`,
  telephone: SITE.phone,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Mumbai",
    addressCountry: "India",
  },
  sameAs: [SOCIALS.linkedin],
  knowsAbout: [
    "Financial Statement Analysis",
    "Ratio Analysis",
    "Financial Modelling",
    "Valuation",
    "DCF Valuation",
    "Equity Research",
    "Power BI",
    "MS Excel",
    "Data Analytics",
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navbar />
      <main>
        <Hero />
        <About />
        <JourneyTimeline />
        <Projects />
        <SkillUniverse />
        <FinanceLab />
        <ExperienceTimeline />
        <Education />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <EasterEgg />
    </>
  );
}
