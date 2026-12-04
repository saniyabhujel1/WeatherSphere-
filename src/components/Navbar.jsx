import { Link, NavLink } from "react-router-dom";

export default function Navbar({ theme, toggleTheme }) {
  return (
    <nav className="navbar">
      <Link to="/" className="brand">
        <span className="brand-symbol">◒</span>
        <span>
          weather<span className="brand-accent">sphere</span>
        </span>
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>Overview</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>

      <button className="theme-toggle" onClick={toggleTheme}>
        <span>{theme === "light" ? "☾" : "☀"}</span>
        <span>{theme === "light" ? "Night mode" : "Day mode"}</span>
      </button>
    </nav>
  );
}