"use client";

import Link from "next/link";
import AboutSectionCard from "../common/AboutSectionContainer";
import SectionHeader from "../common/SectionHeader";
import MotionWrapper from "../animations/MotionWrapper";

function AboutMe({ heading }) {
  const sections = {
    about: {
      number: "01",
      title: "About",
      path: "/about",
    },
    education: {
      number: "01",
      title: "Education",
      path: "/education",
    },
    experience: {
      number: "02",
      title: "Experience",
      path: "/experience",
    },
    internship: {
      number: "03",
      title: "Internship",
      path: "/internship",
    },
  };

  return (
    <section
      id="about"
      className="py-4 transition-all duration-500 bg-gray-200 dark:bg-black"
    >
      <div className="md:px-8 px-3">
        <SectionHeader heading={heading} />
      </div>
      <MotionWrapper>
        <div className="container-scroll overflow-x-auto overflow-y-hidden pb-10 px-8">
          <div className="flex gap-8 md:h-[85vh] h-[55vh]">
            {/* About Section */}
            <div className="flex flex-col min-w-[16rem]">
              <Link href={sections.about.path} className="cursor-pointer">
                <AboutSectionCard data={sections.about} />
              </Link>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                I am a passionate web developer with a strong foundation in
                frontend technologies. My goal is to build high-quality,
                efficient, and user-friendly web applications.
              </p>
            </div>

            {/* Experience Section */}
            <div className="flex flex-col justify-end min-w-[18rem]">
              <Link href={sections.experience.path} className="cursor-pointer">
                <AboutSectionCard data={sections.experience} />
              </Link>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                2 years of Frontend Development Experience
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                Built many projects, where I developed responsive web
                applications using React.js, Tailwind CSS, and Bootstrap.
                Contributed to optimizing performance and user experience.
              </p>
            </div>

            {/* Internship Section */}
            <div className="flex flex-col min-w-[17rem]">
              <Link href={sections.internship.path} className="cursor-pointer">
                <AboutSectionCard data={sections.internship} />
              </Link>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                Web Development Intern <br />- GrapplTech
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                Responsible for creating the Hero Section of a website using
                HTML and CSS.
              </p>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                - OctaNet
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                Responsible for creating a landing page and a digital
                calculator.
              </p>
            </div>

            {/* Education Section */}
            <div className="flex flex-col justify-end min-w-[17rem]">
              <Link href={sections.education.path} className="cursor-pointer">
                <AboutSectionCard data={sections.education} />
              </Link>
              <p className="font-bold text-gray-900 dark:text-gray-300">
                Diploma in Computer Science and Engineering
              </p>
              <p className="text-gray-800 dark:text-gray-300 text-sm">
                I have completed my diploma course in 2024 with{" "}
                <b className="text-gray-900 dark:text-gray-200">9.08</b> CGPA.
              </p>
            </div>
          </div>
        </div>
      </MotionWrapper>
    </section>
  );
}

export default AboutMe;
