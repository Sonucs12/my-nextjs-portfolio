"use client";
import { motion } from "framer-motion";
import PageHeading from "../common/AboutPageHeading";
import { FaCalendarAlt } from "react-icons/fa";

function EducationPage() {
  const PageTitle = {
    heading: "Education.",
    number: "04",
  };

  const CalendarIcon = () => <FaCalendarAlt className="mr-2 text-purple-600" />;

  return (
    <div className="bg-gray-100 dark:bg-black transition-all duration-300 p-6 pb-10 min-h-screen">
      <PageHeading PageTitle={PageTitle} />

      <div className="max-w-3xl mx-auto mt-10">
        <div className="mt-6 space-y-8">
          <div className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              Government Polytechnic Darbhanga
            </h3>
            <div className="flex items-center text-sm md:text-base text-gray-600 dark:text-gray-400">
              <CalendarIcon /> 2021 – 2024
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed mt-2">
              Completed my Diploma in Computer Science and Engineering with 9.08
              CGPA, and received annual awards for outstanding academic
              achievement.
            </p>
          </div>

          <div className="fade-in-up">
            <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
              RDS College, Muzaffarpur
            </h3>
            <div className="flex items-center text-sm md:text-base text-gray-600 dark:text-gray-400">
              <CalendarIcon /> 2019 – 2021
            </div>
            <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed mt-2">
              Completed Higher Secondary (12th) education in Science with
              Mathematics, laying foundation for technical education.
            </p>
          </div>
        </div>

        <p className="mt-8 text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">
          My academic background in computer science provided strong foundation
          in algorithms, data structures, and software engineering principles.
        </p>
      </div>
    </div>
  );
}

export default EducationPage;
