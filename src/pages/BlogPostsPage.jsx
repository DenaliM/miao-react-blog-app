import { useState, useEffect } from "react";
import { Link } from "react-router";
import BlogPost from "../components/BlogPost.jsx";

export default function BlogPostsPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [likedPosts, setLikedPosts] = useState([]);

  useEffect(() => {
    async function fetchPosts() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
          throw new Error("Failed to load blog posts.");
        }

        const data = await response.json();
        setPosts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPosts();
  }, []);

  function toggleLike(postId) {
    setLikedPosts((currentLikes) =>
      currentLikes.includes(postId)
        ? currentLikes.filter((id) => id !== postId)
        : [...currentLikes, postId]
    );
  }

  return (
    <main className="page-content" id="home">
      <section className="welcome-section">
        <p className="eyebrow">
          NOTES, STORIES & EVERYDAY INSPIRATION
        </p>

        <h1>A little corner of the internet.</h1>

        <p className="welcome-copy">
          Thoughts on learning, creativity, and finding something
          interesting in the everyday.
        </p>
      </section>

      <section className="posts-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE LATEST</p>
            <h2>From the blog</h2>
          </div>

          <span className="post-count">
            {posts.length} stories
          </span>
        </div>

        {loading && (
          <p className="status-message">
            Loading blog posts...
          </p>
        )}

        {error && (
          <p className="error-message">
            {error} Please try refreshing the page.
          </p>
        )}

        {!loading && !error && posts.map((post) => (
          <article className="post-card" key={post.id}>
            <BlogPost
              post={post}
              authorName={`Author #${post.userId}`}
              liked={likedPosts.includes(post.id)}
              onToggleLike={() => toggleLike(post.id)}
              preview={true}
            />

            <div className="post-link-container">
              <Link
                className="read-more"
                to={`/posts/${post.id}`}
              >
                Read full post →
              </Link>
            </div>
          </article>
        ))}
      </section>

      <section className="about-section" id="about">
        <div className="about-mark" aria-hidden="true">
          ✳
        </div>

        <div>
          <p className="eyebrow">A QUICK HELLO</p>

          <h2>Thanks for stopping by.</h2>

          <p>
            This blog is a place to share ideas, document what I
            learn, and start conversations. Have a thought?
            Leave a comment on a post.
          </p>
        </div>
      </section>
    </main>
  );
}