import { Link } from "react-scroll";
import { FaDownload } from "react-icons/fa";

export default function Navbar() {
  const menuItems = [
    { name: "Home", to: "home" },
    { name: "Projects", to: "projects" },
    { name: "Contact", to: "contact" },
  ];

  return (
    <nav className="fixed w-full top-0 bg-black/70 backdrop-blur-lg text-white p-4 flex justify-between items-center z-50">
      {/* Logo */}
      <h1 className="text-2xl font-bold">MyPortfolio</h1>

      {/* Menu Items */}
      <ul className="flex gap-6 items-center">
        {menuItems.map((item, i) => (
          <li key={i} className="hover:text-blue-400 cursor-pointer">
            <Link
              to={item.to}
              smooth={true}
              duration={500}
              offset={-70}
            >
              {item.name}
            </Link>
          </li>
        ))}

        {/* Resume Button */}
        <li>
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg transition"
          >
            <FaDownload /> Resume
          </a>
        </li>
      </ul>
    </nav>
  );
}
