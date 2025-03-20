import { FiGithub, FiExternalLink } from "react-icons/fi";
import Image from "next/image"; // Next.js Image component for optimization

const ProjectContainer = ({ project }) => {
  return (
    <div className="w-80 mx-auto bg-white dark:bg-gray-900 border border-gray-300 dark:border-gray-700 rounded-3xl shadow-lg p-5 transition-transform duration-300 flex flex-col space-y-3 hover:-translate-y-1 relative h-full">
      <div className="text-center">
        <h2 className="text-purple-600 text-2xl font-extrabold mb-1">
          {project.projectName}
        </h2>
        <p className="text-gray-800 dark:text-gray-300 text-sm">
          {project.projectTitle}
        </p>
      </div>

      <div className="w-full rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-md transition duration-300 hover:shadow-lg">
        <Image
          src={project.projectImg}
          alt={project.projectName}
          layout="responsive"
          width={500} 
          height={400}
          className="w-full h-full object-fill hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex flex-col gap-2 mt-3">
        <div className="flex justify-between space-x-2">
          <a
            href={project.codeLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-1/2 flex items-center justify-center text-xs bg-gray-200 dark:bg-black border border-gray-400 dark:border-gray-700 dark:text-gray-200 text-gray-800 py-2 px-3 rounded-lg transition duration-300 hover:bg-gray-300 dark:hover:bg-gray-800"
          >
            <FiGithub className="mr-1" /> Code
          </a>
          <a
            href={project.viewLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-1/2 flex items-center justify-center text-xs bg-gray-200 dark:bg-black border border-gray-400 dark:border-gray-700 dark:text-gray-200 text-gray-800 py-2 px-3 rounded-lg transition duration-300 hover:bg-gray-300 dark:hover:bg-gray-800"
          >
            <FiExternalLink className="mr-1" /> View Project
          </a>
        </div>

        <div className="flex flex-wrap justify-center mt-auto">
          {project.technologies.map((tech, index) => (
            <span
              key={index}
              className="flex items-center bg-gray-200 dark:bg-black text-gray-800 dark:text-gray-200 py-1.5 px-3 rounded-lg text-[11px] mr-2 mb-1 shadow-sm transition duration-300 hover:shadow-lg border border-gray-400 dark:border-gray-700"
            >
              {tech.icon && (
                <tech.icon className="mr-1 text-xs" style={{ color: tech.color }} />
              )}
              {tech.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectContainer;
