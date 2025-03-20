import Head from "next/head";
import Header from "./sections/Navbar";

import HeroSection from "./sections/HeroSection";
import Projects from "./sections/ProjectsSection";
import SkillSection from "./sections/SkillsSection";
import ContactSection from "./sections/ContactSection";
import AboutMe from "./sections/AboutSection";
import ServiceSection from "./sections/ServiceSection";
import Footer from "./sections/Footer";
import ResumePopup from "./common/ResumeButton";


const heading = {
  about: { title: "About", subtitle: "Know more about me" },
  projects: { title: "Projects", subtitle: "What I have done so far" },
  contact: {
    title: "Contact Us",
    subtitle: "What I have done so far",
    subTitleColor: "text-white/80",
    barColor: "bg-white dark:bg-purple-600",
  },
  skill: { title: "My Skills", subtitle: "What I have learned so far" },
};

const menuItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Skills", to: "/skills" },
  { label: "Projects", to: "/projects" },
  { label: "Service", to: "/service" },
  { label: "Contact", to: "/contact" },
];

const logoDetails = {
  logoName: "Sonu",
  logoIcon: "/android-chrome-512x512.png",
  to: "/",
};

export default function HomePage() {
  return (
    <>
      <Head>
        <title>Portfolio</title>
        <meta name="description" content="My personal portfolio website" />
      </Head>

      <main className="transition-all duration-500 bg-white dark:bg-gray-900">
        <Header menuItems={menuItems} logoDetails={logoDetails} />
        <HeroSection />
        <AboutMe heading={heading.about} />
        <SkillSection heading={heading.skill} />
        <Projects heading={heading.projects} />
        <ServiceSection />
         <ContactSection />
       <Footer />
        {/* <ResumePopup /> */}
      
      </main>
    </>
  );
}
