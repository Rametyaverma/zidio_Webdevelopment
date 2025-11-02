import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useSelector((state) => state.auth);

  // Generate initials if logged in
  const initials = user?.name ? user.name.charAt(0).toUpperCase() + "E" : "";

  return (
    <nav className="bg-gray-900 text-white fixed w-full top-0 left-0 shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="text-xl font-bold text-blue-400">
            <Link to="/">Excel → Chart</Link>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="hover:text-blue-400">Home</Link>
            <Link to="/" className="hover:text-blue-400">Upload</Link>
            <Link to="/" className="hover:text-blue-400">Charts</Link>
            <Link to="/" className="hover:text-blue-400">About</Link>

            {/* Login Button / User Icon */}
            {user ? (
              <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
                {initials}
              </div>
            ) : (
              <Link to="/login">
                <button className="ml-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  Login
                </button>
              </Link>
            )}
          </div>

          {/* Mobile Hamburger */}
          <div className="md:hidden flex items-center">
            <button onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 px-4 pb-4 space-y-2 flex flex-col">
          <Link to="/" className="block hover:text-blue-400" onClick={() => setMenuOpen(false)}>Home</Link>
          <Link to="/" className="block hover:text-blue-400" onClick={() => setMenuOpen(false)}>Upload</Link>
          <Link to="/" className="block hover:text-blue-400" onClick={() => setMenuOpen(false)}>Charts</Link>
          <Link to="/" className="block hover:text-blue-400" onClick={() => setMenuOpen(false)}>About</Link>

          {user ? (
            <div className="w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              {initials}
            </div>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)}>
              <button className="mt-2 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 w-full">
                Login
              </button>
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}

export default Navbar;



