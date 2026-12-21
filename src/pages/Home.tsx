import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { getAllPosts } from "@/lib/posts";
import { PostCard } from "@/components/PostCard";
import { BookOpen, Search, Tag } from "lucide-react";

export function Home() {
  const posts = getAllPosts();

  const [query, setQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Collect all unique tags across posts
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    posts.forEach((post) => post.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort();
  }, [posts]);

  // Filter posts by search query and/or selected tag
  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesQuery =
        query === "" ||
        post.title.toLowerCase().includes(query.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(query.toLowerCase()) ||
        post.content.toLowerCase().includes(query.toLowerCase());

      const matchesTag =
        selectedTag === null || post.tags.includes(selectedTag);

      return matchesQuery && matchesTag;
    });
  }, [posts, query, selectedTag]);

  return (
    <div className="home-shell">
      <div className="container">
        <motion.div
          className="page-header"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", bounce: 0, duration: 0.4 }}
        >
          <h1>Sandesh Jangir Learning Log</h1>
          <p className="lead">
            A personal space to document everything tech-related that I learn —
            notes, thoughts, and reflections.
          </p>
        </motion.div>

        <main className="posts-main">
          <motion.div
            className="posts-grid"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: "spring", bounce: 0, duration: 0.4, delay: 0.1 }}
          >
            {filteredPosts.length === 0 ? (
              <div className="empty">
                <BookOpen size={48} style={{ marginBottom: 16, opacity: 0.5 }} />
                <h2>No posts found</h2>
                <p>
                  Try adjusting your search or selecting a different tag.
                </p>
              </div>
            ) : (
              filteredPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))
            )}
          </motion.div>
        </main>
      </div>

      <aside className="sidebar">
        <div className="panel">
          <div className="panel-section">
            <label className="panel-label">Search</label>
            <div className="search-wrap">
              <Search size={16} className="search-icon" />
              <input
                className="search-input"
                type="text"
                placeholder="Search posts…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="panel-section">
            <label className="panel-label">Tags</label>
            <div className="tag-list">
              {allTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  className={`tag-pill ${selectedTag === tag ? "active" : ""}`}
                  onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
                >
                  <Tag size={12} className="tag-pill-icon" />
                  {tag}
                </button>
              ))}
            </div>
            {selectedTag && (
              <button
                type="button"
                className="clear-tag"
                onClick={() => setSelectedTag(null)}
              >
                Clear “{selectedTag}”
              </button>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
