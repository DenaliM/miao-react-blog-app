import { useState, useEffect } from "react";
import { useParams, Link } from "react-router";
import BlogPost from "../components/BlogPost.jsx";
import CommentSection from "../components/CommentSection.jsx";

export default function IndividualPostPage() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Gets the post, author, and comments while keeping it compact
  useEffect(() => {
    async function fetchPostData() {
      try {
        setLoading(true);
        setError("");

        // Gets the individual post
        const postResponse = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}`
        );

        if (!postResponse.ok) {
          throw new Error("Failed to load blog post.");
        }

        const postData = await postResponse.json();

        if (!postData.id) {
          throw new Error("Blog post not found.");
        }

        setPost(postData);

        // Grabs the author information
        const userResponse = await fetch(
          `https://jsonplaceholder.typicode.com/users/${postData.userId}`
        );

        if (!userResponse.ok) {
          throw new Error("Failed to load author information.");
        }

        const userData = await userResponse.json();
        setUser(userData);

        // Fetch comments
        const commentsResponse = await fetch(
          `https://jsonplaceholder.typicode.com/posts/${id}/comments`
        );

        if (!commentsResponse.ok) {
          throw new Error("Failed to load comments.");
        }

        const commentsData = await commentsResponse.json();
        setComments(commentsData);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchPostData();
  }, [id]);

  // Whenever you put in a new comment
  async function addComment(name, commentText) {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${id}/comments`,
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          postId: Number(id),
          name: name,
          body: commentText,
          email: "reader@example.com",
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to submit comment.");
    }

    const newComment = await response.json();

    // Puts the new comment in the list
    setComments((currentComments) => [
      ...currentComments,
      newComment,
    ]);
  }

  if (loading) {
    return (
      <main className="page-content">
        <p className="status-message">
          Loading blog post...
        </p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-content">
        <p className="error-message">{error}</p>

        <Link className="read-more" to="/">
          ← Back to all posts
        </Link>
      </main>
    );
  }

  return (
    <main className="page-content">
      <section className="posts-section">

        <Link className="read-more" to="/">
          ← Back to all posts
        </Link>

        <article className="post-card">
          {post && (
            <BlogPost
              post={post}
              authorName={user?.name}
              authorEmail={user?.email}
              liked={false}
              preview={false}
            />
          )}

          {user && (
            <div className="author-details">
              <h3>About the Author</h3>
              <p><strong>Name:</strong> {user.name}</p>
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>Company:</strong> {user.company.name}</p>
              <p><strong>Website:</strong> {user.website}</p>
            </div>
          )}

          <CommentSection
            comments={comments}
            onAddComment={addComment}
          />
        </article>
      </section>
    </main>
  );
}