import { useState } from "react";
import { MessageCircle, Send } from "lucide-react";

export default function CommentSection({
  comments,
  onAddComment,
}) {
  const [name, setName] = useState("");
  const [commentText, setCommentText] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const cleanedName = name.trim();
    const cleanedComment = commentText.trim();

    // Makes sure there is no errors when submitting
    if (!cleanedName || !cleanedComment) {
      setError("Please enter your name and a comment.");
      return;
    }

    try {
      setSubmitting(true);
      setError("");
      setSuccess("");

      await onAddComment(cleanedName, cleanedComment);

      setName("");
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

      <form
        className="comment-form"
        onSubmit={handleSubmit}
      >
        <label htmlFor="comment-name">
          Your name
        </label>

        <input
          id="comment-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Enter your name"
          required
        />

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
            !name.trim() ||
            !commentText.trim()
          }
        >
          {submitting ? "Submitting..." : "Submit"}

          <Send size={15} />
        </button>
      </form>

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