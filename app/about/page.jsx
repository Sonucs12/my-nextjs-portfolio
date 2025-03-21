"use client";
import { FaYoutube } from "react-icons/fa";
import PageHeading from "../common/AboutPageHeading";

export default function Page() {
  const PageTitle = {
    heading: "About.",
    number: "01",
  };

  return (
    <div className="bg-gray-100 dark:bg-black transition-all duration-300 p-6 pb-10">
      <PageHeading PageTitle={PageTitle} />

      <div className="max-w-3xl mx-auto mt-10">
        <p className="mt-4 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          Hi, I'm{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            Sonu Kumar
          </span>
          , a passionate{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            Frontend Developer
          </span>{" "}
          and{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            Content Creator
          </span>
          .
        </p>

        <p className="mt-4 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          I love coding, experimenting with{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            CSS animations, JavaScript logic, and UI components
          </span>
          , and sharing my knowledge through my{" "}
          <a
            href="https://youtube.com/@codingsuno-g4l"
            target="_blank"
            rel="noopener noreferrer"
            className="font-bold text-blue-600 dark:text-blue-400 underline"
          >
            YouTube channel (@codingsuno-g4l)
          </a>
          .
        </p>

        <p className="mt-4 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          Over the years, I have built multiple web projects that enhance user
          experience and make development easier. My goal is to create
          innovative solutions and share knowledge with the coding community.
        </p>

        <h2 className="mt-6 text-sm md:text-2xl font-bold text-gray-900 dark:text-white">
          What I Do:
        </h2>

        <ul className="mt-2 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed list-disc list-inside">
          {[
            "Frontend Development – React.js, Tailwind CSS, JavaScript, Bootstrap",
            "Web Projects – Code Typer, Portfolio, Resume Maker, UI Designs",
            "YouTube Tutorials – CSS Tricks, JavaScript Logic, Frontend Projects",
          ].map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>

        <p className="mt-4 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          I also enjoy collaborating with fellow developers and exploring new
          frontend technologies to enhance my skills. Learning is a never-ending
          journey, and I love sharing my experiences with the community.
        </p>

        <p className="mt-6 md:text-base text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
          I'm always excited to learn and build{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            new projects
          </span>{" "}
          that push my skills further.
        </p>

        <div className="mt-10 flex flex-col items-center">
          <FaYoutube className="text-red-600 dark:text-red-500 text-6xl md:text-7xl" />
          <a
            href="https://youtube.com/@codingsuno-g4l?sub_confirmation=1"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 bg-red-600 hover:bg-red-700 hover:scale-105 text-white font-bold py-2 md:py-3 px-4 md:px-6 text-sm md:text-lg rounded-full shadow-lg transition duration-300"
          >
            Subscribe Now
          </a>
        </div>
      </div>
    </div>
  );
}
