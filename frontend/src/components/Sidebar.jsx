import { Link, useLocation } from "react-router-dom";
import Icon from "./Icon";

const Sidebar = () => {
  const location = useLocation();

  const links = [
    { name: "Dashboard", path: "/" },
    { name: "My Charts", path: "/mycharts" },
    { name: "Contact Us", path: "/contact" },
    { name: "Generate Chart", path: "/generate" },
  ];

  return (
    <nav className="w-56 p-4 space-y-4 bg-gray-900 border-r border-gray-800">
      {/* Logo / App name */}
      <div className="flex items-center space-x-2">
        <div className="p-2 bg-purple-600 rounded-lg">
          <Icon name="barChart" className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white">DataViz</h2>
      </div>

      {/* Sidebar links */}
      <div className="flex-grow">
        {links.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`flex items-center px-4 py-2 mt-2 rounded-lg transition-colors duration-200 ${
              location.pathname === link.path
                ? "bg-purple-600/30 text-white"
                : "hover:bg-gray-800"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
};







export default Sidebar;