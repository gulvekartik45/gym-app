import { NavLink } from "react-router-dom";

const linkClass = ({ isActive }) =>
  isActive
    ? "bg-green-500 text-black px-4 py-1 rounded"
    : "text-white hover:text-green-400";

const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-black border-b border-gray-800">
      <h1 className="text-green-400 font-bold text-xl">FitPlanner</h1>

      <div className="flex gap-6">
        <NavLink to="/" className={linkClass}>
          Home
        </NavLink>

        <NavLink to="/exercises" className={linkClass}>
          Exercises
        </NavLink>

        <NavLink to="/routines" className={linkClass}>
          Routines
        </NavLink>

        <NavLink to="/favorites" className={linkClass}>
          Favorites
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
