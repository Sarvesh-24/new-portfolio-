import ThemeToggle from "./components/ThemeToggle";
import ParticlesBackground from "./components/ParticlesBackground";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

export default function App() {
  return (
    <div className="relative dark:bg-gray-900 dark:text-white min-h-screen">
      <ParticlesBackground />
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <Navbar />
      <Home />
    </div>
  );
}
