import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const { pathname } = useLocation();

  const linkClass = (path) =>
    `px-4 py-2 rounded ${
      pathname === path
        ? "bg-blue-500 text-white"
        : "text-gray-700 hover:bg-gray-200"
    }`;

  return (
    <nav className="bg-white shadow p-4 flex gap-4">
      <Link to="/" className={linkClass("/")}>
        Dashboard
      </Link>

      <Link to="/stats" className={linkClass("/stats")}>
        Stats
      </Link>
    </nav>
  );
};

export default Navbar;