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
  jobTitle: "PGDM Finance Student · Data Analytics Enthusiast",
  description: SITE.intro,
  email: `mailto:${SITE.email}`,
  sameAs: [SOCIALS.linkedin, SOCIALS.github],
  knowsAbout: [
    "Finance",
    "Data Analytics",
    "Business Analysis",
    "Power BI",
    "Tableau",
    "SQL",
    "Python",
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
