import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { getPostBySlug, getPrevPost, getNextPost } from "@/lib/posts";
import { MarkdownPost } from "@/components/MarkdownPost";
import { ArrowLeft, ArrowRight } from "lucide-react";

export function Post() {
  const { slug } = useParams();
  const post = slug ? getPostBySlug(slug) : null;

  if (!post) {
    return (
      <motion.div
        className="not-found"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ type: "spring", bounce: 0, duration: 0.3 }}
      >
        <Link to="/" className="back-link">
          <ArrowLeft size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
          Back to home
        </Link>
        <h1>Post not found</h1>
        <p>The post you're looking for doesn't exist.</p>
      </motion.div>
    );
  }

  const prevPost = getPrevPost(slug!);
  const nextPost = getNextPost(slug!);

  return (
    <div className="post-container">
      <Link to="/" className="back-link">
        <ArrowLeft size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
        Back to home
      </Link>
      <motion.article
        className="post-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: "spring", bounce: 0, duration: 0.5 }}
      >
        <MarkdownPost post={post} />
      </motion.article>

      <nav className="post-nav">
        {prevPost && (
          <Link to={`/post/${prevPost.slug}`} className="post-nav-link post-nav-prev">
            <ArrowLeft size={16} style={{ marginRight: 6, verticalAlign: "middle" }} />
            <span>Previous post</span>
            <span className="post-nav-title">{prevPost.title}</span>
          </Link>
        )}
        {nextPost && (
          <Link to={`/post/${nextPost.slug}`} className="post-nav-link post-nav-next">
            <span>Next post</span>
            <span className="post-nav-title">{nextPost.title}</span>
            <ArrowRight size={16} style={{ marginLeft: 6, verticalAlign: "middle" }} />
          </Link>
        )}
      </nav>
    </div>
  );
}
