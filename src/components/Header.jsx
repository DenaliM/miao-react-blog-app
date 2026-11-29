import { Link, useNavigate } from "react-router";
import { useTheme } from "../context/ThemeContext.jsx";
import { useAuth } from "../context/AuthContext.jsx"
import { use } from "react";

export default function Header() {
  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() { logout(); navigate("/");}

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="My Blog home">
        <span className="brand-icon">m.</span>
        <span>my blog<span className="brand-period">.</span></span>
      </Link>

      <nav className="main-nav" aria-label="Main navigation">
        <Link to="/">Home</Link>
        <Link to="/posts">Blog Post</Link>
        <Link to="/contact">Contact</Link>

        {user ? (
          <> 
            <span>Welcome, {user.username}</span>
            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}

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