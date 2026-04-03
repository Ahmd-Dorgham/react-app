import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-black/40 backdrop-blur-md text-white px-4 py-5 sticky top-0 z-50 border-b border-white/10">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-white hover:text-gray-300 transition">
          🎬 Movies App
        </Link>

        <div className="flex gap-2 items-center">
          <Link to="/" className="text-white px-4 py-2 rounded-full hover:bg-white/10 transition font-medium">
            Home
          </Link>

          <a href="#about" className="text-gray-400 px-4 py-2 rounded-full hover:bg-white/10 hover:text-white transition">
            About
          </a>
          <a href="#contact" className="text-gray-400 px-4 py-2 rounded-full hover:bg-white/10 hover:text-white transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
