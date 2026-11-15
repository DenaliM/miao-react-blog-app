import { Heart, Clock3 } from "lucide-react";

export default function BlogPost({
  post,
  authorName,
  authorEmail,
  liked,
  onToggleLike,
  preview = false,
}) {
  const content = preview
    ? post.body.slice(0, 120) + "..."
    : post.body;

  const readTime = Math.max(
    1,
    Math.ceil(post.body.split(" ").length / 200)
  );

  return (
    <div className="post-main">
      <div className="post-meta-top">
        <span className="category-label">
          BLOG POST
        </span>

        <span className="read-time">
          <Clock3 size={14} />
          {readTime} min read
        </span>
      </div>

      <h2 className="post-title">
        {post.title}
      </h2>

      <div className="post-byline">
        <span className="avatar">
          {authorName
            ? authorName.split(" ").map((part) => part[0]).join("")
            : "A"}
        </span>

        <span>
          By <strong>{authorName || "Unknown Author"}</strong>
        </span>

        {authorEmail && (
          <>
            <span className="meta-dot">·</span>
            <span>{authorEmail}</span>
          </>
        )}
      </div>

      <p className="post-content">
        {content}
      </p>

      {onToggleLike && (
        <div className="post-actions">
          <button
            className={`like-button ${liked ? "liked" : ""}`}
            onClick={onToggleLike}
            aria-pressed={liked}
            type="button"
          >
            <Heart
              size={17}
              fill={liked ? "currentColor" : "none"}
            />

            {liked ? "Liked" : "Like this post"}
          </button>
        </div>
      )}
    </div>
  );
}