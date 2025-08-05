import { motion } from "framer-motion";
import ProjectCard from "../components/ProjectCard";
import { FaReact, FaNodeJs, FaHtml5, FaCss3Alt, FaGithub, FaAws, FaGitAlt, FaDocker } from "react-icons/fa";
import { SiTailwindcss, SiJavascript, SiMongodb, SiKubernetes } from "react-icons/si";
import ContactForm from "../components/ContactForm";
import ResumeSection from "../components/ResumeSection";
import Footer from "../components/Footer";

export default function Home() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "A modern, responsive personal portfolio site with dark/light mode, particles, and smooth scroll.",
      tech: "React, Tailwind, Framer Motion",
      github: "https://github.com/yourusername/portfolio",
      demo: "https://yourportfolio.com",
      img: "/images/portfolio.png"
    },
    {
      title: "E-Commerce Store",
      desc: "A full-featured MERN stack online store with payment integration.",
      tech: "MongoDB, Express, React, Node.js",
      github: "https://github.com/yourusername/store",
      demo: "https://store.com",
      img: "/images/store.png"
    },
    {
      title: "Chat Application",
      desc: "A real-time chat app with private and group chats, emojis, and file sharing.",
      tech: "React, Socket.io, Node.js, Express",
      github: "https://github.com/yourusername/chat-app",
      demo: "https://chatapp.com",
      img: "/images/chat.png"
    },
    {
      title: "Blog Platform",
      desc: "A content management platform where users can create, edit, and publish blogs.",
      tech: "Next.js, Tailwind CSS, MongoDB",
      github: "https://github.com/yourusername/blog-platform",
      demo: "https://blogplatform.com",
      img: "/images/blog.png"
    }
  ];

  const experience = [
    {
      icon: "💼",
      title: "Software Developer - XYZ Company",
      date: "2023 - Present",
      desc: "Working on full-stack applications using React, Node.js, and MongoDB."
    },
    {
      icon: "💼",
      title: "Frontend Developer Intern - ABC Solutions",
      date: "2022 - 2023",
      desc: "Built responsive UI components with React and Tailwind CSS."
    }
  ];

  const education = [
    {
      icon: "🎓",
      title: "M.Sc. in Computer Science",
      date: "2021 - 2023",
      desc: "Specialized in web technologies, software engineering, and AI."
    },
    {
      icon: "🎓",
      title: "B.Sc. in Information Technology",
      date: "2018 - 2021",
      desc: "Built a strong foundation in programming, databases, and networking."
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex flex-col justify-center items-center text-center relative z-10 px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="bg-white/10 dark:bg-gray-800/50 backdrop-blur-md p-8 rounded-xl shadow-lg max-w-2xl"
        >
          <h1 className="text-5xl font-bold mb-4">
            Hi, I’m <span className="text-blue-400">Your Name</span>
          </h1>
          <p className="text-lg text-gray-200 dark:text-gray-300">
            Full-Stack Developer | Problem Solver | Tech Enthusiast
          </p>
        </motion.div>
      </section>

      {/* About Me Section */}
    <section className="py-16 px-6 bg-transparent dark:bg-transparent">

  <motion.h2
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="text-3xl font-bold text-center mb-10 dark:text-white"
  >
    About Me
  </motion.h2>

  <div className="max-w-5xl mx-auto text-center text-gray-700 dark:text-gray-300">
    <p className="mb-8 leading-relaxed">
      I’m a passionate software developer with a love for creating
      interactive, modern, and user-friendly web applications. I enjoy
      problem-solving, exploring new technologies, and turning ideas into
      functional digital products.
    </p>
  </div>

  {/* Skills Grid */}
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
    className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-8 gap-6 max-w-5xl       mx-auto mt-10"
  >
    <FaReact className="text-blue-400 text-5xl mx-auto" title="React" />
    <SiTailwindcss className="text-teal-400 text-5xl mx-auto" title="Tailwind CSS" />
    <SiJavascript className="text-yellow-400 text-5xl mx-auto" title="JavaScript" />
    <FaNodeJs className="text-green-500 text-5xl mx-auto" title="Node.js" />
    <SiMongodb className="text-green-400 text-5xl mx-auto" title="MongoDB" />
    <FaHtml5 className="text-orange-500 text-5xl mx-auto" title="HTML5" />
    <FaCss3Alt className="text-blue-500 text-5xl mx-auto" title="CSS3" />
    <FaGithub className="text-gray-800 dark:text-gray-200 text-5xl mx-auto" title="GitHub" />
    <SiKubernetes className="text-blue-500 text-5xl mx-auto" title="Kubernetes" />
    <FaAws className="text-orange-400 text-5xl mx-auto" title="AWS" />
    <FaGitAlt className="text-red-500 text-5xl mx-auto" title="Git" />
    <FaDocker className="text-blue-400 text-5xl mx-auto" title="Docker" />
  </motion.div>
</section>


      {/* Experience Section */}
<section className="py-16 px-6 bg-transparent dark:bg-transparent">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12 dark:text-white"
        >
          Experience
        </motion.h2>

        <div className="relative max-w-5xl mx-auto">
          {/* Animated vertical line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            viewport={{ once: true }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-500 origin-top"
          ></motion.div>

          {experience.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
              className={`mb-12 flex flex-col md:flex-row items-center ${
                i % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              <div
                className={`w-full md:w-5/12 ${
                  i % 2 === 0 ? "md:text-right" : "md:text-left"
                }`}
              >
                <h4 className="font-semibold text-lg dark:text-white">{item.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.date}</p>
                <p className="mt-2 text-gray-700 dark:text-gray-300">{item.desc}</p>
              </div>

              {/* Dot with icon */}
              <span className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white border-4 border-white dark:border-gray-900 shadow-lg animate-pulse">
                {item.icon}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section className="py-16 px-6 bg-transparent dark:bg-transparent">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-12 dark:text-white"
        >
          Education
        </motion.h2>

        <div className="relative max-w-5xl mx-auto">
          {/* Animated vertical line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            viewport={{ once: true }}
            className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-blue-500 origin-top"
          ></motion.div>

          {education.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
              className={`mb-12 flex flex-col md:flex-row items-center ${
                i % 2 === 0 ? "md:justify-start" : "md:justify-end"
              }`}
            >
              <div
                className={`w-full md:w-5/12 ${
                  i % 2 === 0 ? "md:text-right" : "md:text-left"
                }`}
              >
                <h4 className="font-semibold text-lg dark:text-white">{item.title}</h4>
                <p className="text-sm text-gray-500 dark:text-gray-400">{item.date}</p>
                <p className="mt-2 text-gray-700 dark:text-gray-300">{item.desc}</p>
              </div>

              {/* Dot with icon */}
              <span className="absolute left-1/2 transform -translate-x-1/2 flex items-center justify-center w-10 h-10 rounded-full bg-blue-500 text-white border-4 border-white dark:border-gray-900 shadow-lg animate-pulse">
                {item.icon}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section className="py-16 px-6 bg-transparent dark:bg-transparent">

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-10 dark:text-white"
        >
          Projects
        </motion.h2>

        <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <ProjectCard {...p} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      {/* <section
        id="contact"
        className="py-16 px-6 bg-gray-200 dark:bg-gray-800 relative z-10"
      >
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-3xl font-bold text-center mb-10 dark:text-white"
        >
          Contact Me
        </motion.h2>

        <div className="max-w-lg mx-auto text-center text-gray-700 dark:text-gray-300">
          <p className="mb-4">
            I’d love to hear from you! You can reach me at:
          </p>
          <a
            href="mailto:youremail@example.com"
            className="text-blue-500 hover:underline"
          >
            youremail@example.com
          </a>
        </div>
      </section> */}
      <section className="py-16 px-6 bg-transparent dark:bg-transparent">
        <ResumeSection />
      </section>
       <section className="py-16 px-6 bg-transparent dark:bg-transparent">
        <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl font-bold text-center mb-10 dark:text-white"
        >
            Contact Me
        </motion.h2>

        <ContactForm />
    </section>
      <section>
        <Footer/>
      </section>
    </>
  );
}
