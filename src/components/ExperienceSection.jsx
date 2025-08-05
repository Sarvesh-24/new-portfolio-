import { motion } from "framer-motion";
import TimelineItem from "./TimelineItem";

export default function ExperienceSection() {
  const experiences = [
    {
      icon: "💼",
      title: "Software Developer - XYZ Company",
      date: "2023 - Present",
      description: "Working on full-stack applications using React, Node.js, and MongoDB."
    },
    {
      icon: "💼",
      title: "Frontend Developer Intern - ABC Solutions",
      date: "2022 - 2023",
      description: "Built responsive UI components with React and Tailwind CSS."
    }
  ];

  return (
    <section id="experience" className="py-16 px-6 bg-gray-50 dark:bg-gray-900 relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12 dark:text-white"
      >
        Experience
      </motion.h2>

      <div className="relative border-l-4 border-blue-500 dark:border-blue-400 pl-8 space-y-12 max-w-3xl mx-auto">
        {experiences.map((exp, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <TimelineItem {...exp} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
