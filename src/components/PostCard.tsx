import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import type { Post } from "@/lib/posts";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const date = new Date(post.date).toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <motion.div
      className="card"
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: "spring", bounce: 0, duration: 0.3 }}
    >
      <Link to={`/post/${post.slug}`} style={{ display: "block", height: "100%" }}>
        <motion.div className="card-body">
          <motion.h2
            className="card-title"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
          >
            {post.title}
          </motion.h2>
          <p className="card-excerpt">{post.excerpt}</p>
          <div className="card-meta">
            <span>{date}</span>
          </div>
          <div className="card-tags">
            {post.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
