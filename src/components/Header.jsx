import { Link } from "react-router";
import { useTheme } from "../context/ThemeContext.jsx";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="My Blog home">
        <span className="brand-icon">m.</span>
        <span>my blog<span className="brand-period">.</span></span>
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        <Link to="/">Blog Posts</Link>
        <Link to="/posts/1">Individual Post</Link>
        <Link to="/contact">Contact</Link>

        <button
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
        >
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </button>
      </nav>
    </header>
  );
}