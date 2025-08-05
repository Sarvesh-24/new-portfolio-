import { motion } from "framer-motion";
import TimelineItem from "./TimelineItem";

export default function EducationSection() {
  const education = [
    {
      icon: "🎓",
      title: "M.Sc. in Computer Science",
      date: "2021 - 2023",
      description: "Specialized in web technologies, software engineering, and AI."
    },
    {
      icon: "🎓",
      title: "B.Sc. in Information Technology",
      date: "2018 - 2021",
      description: "Built a strong foundation in programming, databases, and networking."
    }
  ];

  return (
    <section id="education" className="py-16 px-6 bg-gray-100 dark:bg-gray-800 relative z-10">
      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl font-bold text-center mb-12 dark:text-white"
      >
        Education
      </motion.h2>

      <div className="relative border-l-4 border-blue-500 dark:border-blue-400 pl-8 space-y-12 max-w-3xl mx-auto">
        {education.map((edu, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            viewport={{ once: true }}
          >
            <TimelineItem {...edu} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
