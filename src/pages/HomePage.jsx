import { Link } from "react-router";
import { useAuth } from "../context/AuthContext.jsx";

export default function HomePage() {
  const { user } = useAuth();

  return (
    <main className="home-page">
      <section className="home-hero">
        <p className="eyebrow">WELCOME TO MY BLOG</p>
        <h1> A place for thoughts, stories, and Inspiration.</h1>
        <p className="home-description">
          Welcome to my blog! This is a space to explore
          ideas, share experiences, and discover interesting
          stories. Take a look around and find something
          worth reading.
        </p>
        <div className="home-button"><Link to="/posts" className="home-button primary-button">
          Explore Blog
        </Link>
        
        {!user && (
          <Link to="/login" className="home-button secondary-button">
            Login
          </Link>
        )}
        </div>

        {user && (
          <p className="home-greeting">
            Welcome back, {user.username}!
          </p>
        )}
      </section>

        <section className="home-features">
          <div className="feature-card">
            <span className="feature-icon">✍️</span>
            <h2>Stories</h2>
            <p>
              Read posts covering different topics and experiences.
            </p>
          </div>

          <div className="feature-card">
            <span className="feature-icon">💬</span>
            <h2>Community</h2>
            <p>
              Share your thoughts and join the conversation
              through comments.
            </p>
          </div>"

          <div className="feature-card">
            <span className="feature-icon">🌱</span>
            <h2>Inspiration</h2>
            <p>
              Discover new ideas and perspectives through reading.
            </p>
          </div>
        </section>

    </main>
  )
}
