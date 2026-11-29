import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

export default function LoginPage() {
  const { login, user } = useAuth();

  const navigate = useNavigate();
  const location = useLocation();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (user) {
    return (
      <main className="login-page">
        <div className="login-card">
          <h1>You're already logged in!</h1>
          <Link to="/posts" className="home-button primary-button">
            Explore Blog
          </Link>
        </div>
      </main>
    )
  }

  function handleSubmit(event) {
    event.preventDefault();

    const result = login(username, password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    const destination = location.state?.from?.pathname || "/posts";

    navigate(destination, { replace: true });
  }

  return (
    <main className="login-page">
      <div className="login-card">
        <p className="eyebrow">WELCOME BACK</p>
        <h1>Login to My Blog</h1>
        <p className="login-description">Enter your username and password to continue.</p>
        
        <form onSubmit={handleSubmit}>
          <label htmlFor="username">Username</label>
          <input id="username" type="text" value={username} onChange={(event) => setUsername(event.target.value)} placeholder="Enter your username" required />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" required />

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button type="submit" className="login-submit">
            Login
          </button>
        </form>

        <p className="login-footer">Don't have an account? This demo allows you to log in using any username and password.</p>
        
        <Link to="/" className="back-home">
          Back to Homepage
        </Link>
      </div>
    </main>
  )
}
