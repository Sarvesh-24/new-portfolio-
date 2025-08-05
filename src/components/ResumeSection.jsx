import { motion } from "framer-motion";
import { FaDownload, FaEye } from "react-icons/fa";

export default function ResumeSection() {
  return (
    <section id="resume" className="py-16 px-6 bg-gray-50 dark:bg-gray-900 relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-8 dark:text-white"
      >
        Resume
      </motion.h2>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-lg text-center"
      >
        <p className="text-gray-700 dark:text-gray-300 mb-6">
          Download my resume to learn more about my skills, experience, and qualifications.
        </p>

        <div className="flex flex-wrap justify-center gap-4">
          {/* View Online */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-5 py-3 rounded-lg transition"
          >
            <FaEye /> View Resume
          </a>

          {/* Download */}
          <a
            href="/resume.pdf"
            download
            className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-3 rounded-lg transition"
          >
            <FaDownload /> Download PDF
          </a>
        </div>
      </motion.div>
    </section>
  );
}
