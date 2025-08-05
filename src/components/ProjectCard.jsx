import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

export default function ProjectCard({ title, desc, tech, github, demo, img }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden 
                    hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Project Image */}
      {img && (
        <img
          src={img}
          alt={title}
          className="w-full h-52 object-cover hover:scale-105 transition-transform duration-500"
        />
      )}

      {/* Content */}
      <div className="p-6 flex flex-col justify-between h-full">
        {/* Title */}
        <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-700 dark:text-gray-300 text-sm mt-3 leading-relaxed">
          {desc}
        </p>

        {/* Tech Stack */}
        <p className="text-xs font-medium text-blue-500 mt-3">{tech}</p>

        {/* Buttons */}
        <div className="flex flex-wrap gap-3 mt-5">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg 
                         bg-gray-100 dark:bg-gray-700 
                         text-gray-800 dark:text-gray-200 
                         hover:bg-gray-200 dark:hover:bg-gray-600 
                         transition-colors duration-300"
            >
              <FaGithub /> Code
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 px-4 py-2 rounded-lg 
                         bg-blue-500 text-white 
                         hover:bg-blue-600 transition-colors duration-300"
            >
              <FaExternalLinkAlt /> Live
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
