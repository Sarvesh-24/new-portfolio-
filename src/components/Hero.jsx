import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Hero() {
  const words = ["Full-Stack Developer", "Problem Solver", "Tech Enthusiast"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen flex flex-col md:flex-row justify-center items-center gap-10 bg-gradient-to-br from-gray-900 to-black text-white text-center px-4"
    >
      {/* Bitmoji Image */}
      <motion.img
        src="/bitmoji.png"
        alt="My Bitmoji"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8 }}
        className="w-48 h-48 md:w-64 md:h-64 rounded-full shadow-lg border-4 border-white object-cover bg-white"
      />

      {/* Text */}
      <div className="p-8 rounded-xl bg-white/10 backdrop-blur-md shadow-xl">
        <h1 className="text-5xl font-bold mb-4">
          Hi, I’m <span className="text-blue-400">Your Name</span>
        </h1>
        <p className="text-xl">{words[index]}</p>
      </div>
    </motion.section>
  );
}
