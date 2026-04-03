const Footer = () => {
  return (
    <footer id="footer" className="bg-gray-800 text-gray-400 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          <div id="about">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">🎬 About</h3>
            <p className="leading-relaxed">
              Movies App is your go-to place to discover and explore popular movies.
              Browse through our collection and find your next favorite film.
            </p>
          </div>

          <div id="contact">
            <h3 className="text-xl font-bold text-yellow-400 mb-4">📬 Contact</h3>
            <ul className="space-y-2">
              <li>📧 hello@moviesapp.com</li>
              <li>📞 +20 123 456 7890</li>
              <li>📍 Cairo, Egypt</li>
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-bold text-yellow-400 mb-4">🔗 Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="hover:text-yellow-400 transition">Home</a>
              </li>
              <li>
                <a href="#about" className="hover:text-yellow-400 transition">About</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-yellow-400 transition">Contact</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm text-gray-500">
          © 2026 Movies App. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
