import { FaGithub, FaLinkedin, FaEnvelope, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-200 py-10 mt-16 relative z-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        
        {/* Brand */}
        <div>
          <h2 className="text-2xl font-bold text-white">Your Name</h2>
          <p className="mt-2 text-gray-400">
            Building interactive, modern, and user-friendly web applications.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-blue-400 transition">Home</a></li>
            <li><a href="#about" className="hover:text-blue-400 transition">About</a></li>
            <li><a href="#experience" className="hover:text-blue-400 transition">Experience</a></li>
            <li><a href="#projects" className="hover:text-blue-400 transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">Connect</h3>
          <div className="flex space-x-4">
            <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" 
               className="hover:text-blue-400 transition text-2xl"><FaGithub /></a>
            <a href="https://linkedin.com/in/yourusername" target="_blank" rel="noreferrer" 
               className="hover:text-blue-400 transition text-2xl"><FaLinkedin /></a>
            <a href="mailto:youremail@example.com" 
               className="hover:text-blue-400 transition text-2xl"><FaEnvelope /></a>
            <a href="https://twitter.com/yourusername" target="_blank" rel="noreferrer" 
               className="hover:text-blue-400 transition text-2xl"><FaTwitter /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-gray-700 pt-4 text-center text-gray-500 text-sm">
        © {year} Your Name. All rights reserved.
      </div>
    </footer>
  );
}
