'use client';

import { motion } from 'framer-motion';
import PageHeading from '../common/AboutPageHeading';
import { FaCalendarAlt } from 'react-icons/fa';

function ExperiencePage() {
  const PageTitle = {
    heading: 'Experience.',
    number: '02',
  };

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const fadeInVariant = {
    hidden: { opacity: 0, x: -10, y: 50 },
    visible: { opacity: 1, x: 0, y: 0, transition: { duration: 1 } },
  };

  const CalendarIcon = () => <FaCalendarAlt className="text-purple-600 mr-2" />;

  return (
    <div className="bg-gray-100 dark:bg-black transition-all duration-300 p-6">
      <PageHeading PageTitle={PageTitle} />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false }}
        className="max-w-3xl mx-auto mt-10"
      >
        <motion.p
          variants={fadeInVariant}
          className="mt-4 text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed"
        >
          With <strong>3 years</strong> of hands-on development experience through self-projects and virtual internships,
          I've honed my skills in modern web technologies. My journey includes <strong>5 years</strong> working with
          HTML/CSS, <strong>2 years</strong> with JavaScript, and <strong>6 months</strong> mastering React & Tailwind CSS
          through practical implementations.
        </motion.p>

        <motion.div variants={containerVariants} className="mt-6 space-y-6">
          {/** Experience Items **/}
          {[
            {
              title: 'Frontend Developer (Self-Taught)',
              date: '2021 - Present',
              description: `Developed 15+ production-level projects including interactive calculators, task management
                            systems, and responsive landing pages. Implemented complex UI animations and cross-browser
                            compatible layouts using modern CSS techniques.`,
            },
            {
              title: 'Grappltech Virtual Internship',
              date: 'July 2024 (1 Month Intensive Program)',
              tasks: [
                'Led development of a marketing landing page with 60% performance improvement using optimized assets.',
                'Implemented responsive design patterns supporting 25+ device breakpoints.',
                'Integrated analytics tracking and SEO optimization best practices.',
              ],
            },
            {
              title: 'OctaNet Services Virtual Training',
              date: 'August 2024 (Project-Based Learning)',
              tasks: [
                'Built a full-stack service booking system with React frontend and Firebase backend.',
                'Developed CRUD operations for task management application.',
                'Implemented user authentication flow and form validation systems.',
              ],
            },
            {
              title: 'Core Technology Expertise',
              date: 'Continuous Development Since 2021',
              tasks: [
                'HTML5/CSS3: Semantic markup, CSS Grid/Flexbox, responsive design principles.',
                'JavaScript (ES6+): Async programming, DOM manipulation, API integrations.',
                'React Ecosystem: Component architecture, hooks, state management patterns.',
                'UI/UX Fundamentals: Prototyping, accessibility standards, performance optimization.',
              ],
            },
          ].map((exp, index) => (
            <motion.div key={index} variants={fadeInVariant} className="fade-in-up">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">{exp.title}</h3>
              <p className="text-sm md:text-base text-gray-600 dark:text-gray-400 italic flex items-center">
                <CalendarIcon /> {exp.date}
              </p>
              {exp.description ? (
                <p className="text-sm md:text-base text-gray-700 dark:text-gray-300 leading-relaxed">{exp.description}</p>
              ) : (
                <ul className="list-disc text-blue-500 text-sm md:text-base">
                  {exp.tasks?.map((task, idx) => (
                    <li key={idx} className="ml-4 text-gray-700 dark:text-gray-300">{task}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </div>
  );
}

export default ExperiencePage;
