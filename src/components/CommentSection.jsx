import { useState } from "react";
import { Link } from "react-router";
import { MessageCircle, Send } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function CommentSection({
  comments,
  onAddComment,
}) {
  const { user } = useAuth();
  
  const [commentText, setCommentText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanedComment = commentText.trim();

    // Makes sure there is no errors when submitting
    if (!cleanedComment) {
      setError("Please enter a comment.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      await onAddComment(user.username, cleanedComment);

      setCommentText("");
      setSuccess("Your comment was submitted successfully!");

    } catch (error) {
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="comments-section">
      <div className="comments-title">
        <MessageCircle size={18} />

        <h3>Conversation</h3>

        <span className="comment-count">
          {comments.length}
        </span>
      </div>

      {user ? (
        <form className="comment-form" onSubmit={handleSubmit}>
          <p> Commemnting as <strong>{user.username}</strong></p>
          <label htmlFor="comment-input">
            Your comment
          </label>

          <textarea
            id="comment-input"
            value={commentText}
            onChange={(event) => setCommentText(event.target.value)}
            placeholder="Share your thoughts..."
            maxLength={500}
            rows={4}
            required
          />

          <button
            type="submit"
            disabled={
              submitting ||
              !commentText.trim()
            }
          >
            {submitting ? "Submitting..." : "Submit"}

            <Send size={15} />
          </button>
        </form>
      ) : (
        <div className="login-to-comment">
          <p>you must be logged in to leave a comment.</p>
          <Link to="/login">
            Login to Comment
          </Link>
        </div>
      )}

      {error && (
        <p className="error-message">{error}</p>
      )}

      {success && (
        <p className="success-message">{success}</p>
      )}

      <div className="comment-list">
        {comments.length === 0 ? (
          <p className="empty-comments">
            No comments yet. Be the first to comment!
          </p>
        ) : (
          comments.map((comment) => (
            <div className="comment" key={comment.id}>
              <div className="comment-avatar">
                {comment.name?.[0]?.toUpperCase() || "A"}
              </div>

              <div className="comment-body">
                <div className="comment-byline">
                  <strong>{comment.name}</strong>

                  {comment.email && (
                    <time>{comment.email}</time>
                  )}
                </div>

                <p>{comment.body}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}