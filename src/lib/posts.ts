/**
 * All markdown posts are imported at build time via Vite's import.meta.glob.
 * The vite plugin in vite.config.ts transforms .md files into default string
 * exports, so each module's `default` is the raw file content.
 *
 * Each post lives in its own folder under src/posts/<slug>/index.md.
 *
 * To add a new post:
 *   1. Create src/posts/<slug>/index.md with frontmatter:
 *      ---
 *      title: My Post
 *      date: 2026-01-20
 *      excerpt: A short description.
 *      ---
 *   2. Write your markdown below the frontmatter.
 *   3. Push to GitHub and run `npm run deploy`.
 */
const modules = import.meta.glob("../posts/*/index.md", {
  eager: true,
}) as Record<string, { default: string }>;

export interface PostMeta {
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  slug: string;
}

export interface Post extends PostMeta {
  content: string;
}

/** Minimal frontmatter parser: splits leading --- delimited YAML from body. */
function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const data: Record<string, unknown> = {};
  let body = raw;

  const frontmatterMatch = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (frontmatterMatch) {
    const [, fm, rest] = frontmatterMatch;
    body = rest;
    for (const line of fm.split(/\r?\n/)) {
      const colon = line.indexOf(":");
      if (colon === -1) continue;
      const key = line.slice(0, colon).trim();
      const value = line.slice(colon + 1).trim();
      if (key) {
        if (key === "tags") {
          data[key] = value
            .split(",")
            .map((t) => t.trim())
            .filter((t) => t.length > 0);
        } else {
          data[key] = value.length > 0 ? value : "";
        }
      }
    }
  }

  return { data, content: body };
}

function slugFromPath(filePath: string): string | null {
  const match = filePath.match(/\/posts\/(.*)\/index\.md$/);
  return match ? match[1] : null;
}

export function getAllPosts(): Post[] {
  return Object.entries(modules)
    .map(([filePath, mod]) => {
      const slug = slugFromPath(filePath);
      if (!slug) return null;
      const { data, content: body } = parseFrontmatter(mod.default);
      return {
        slug,
        content: body,
        title: (typeof data.title === "string" ? data.title : slug) as string,
        date: (typeof data.date === "string" ? data.date : "") as string,
        excerpt: (typeof data.excerpt === "string" ? data.excerpt : "") as string,
        tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
      };
    })
    .filter((post): post is Post => post !== null)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  const key = `../posts/${slug}/index.md`;
  const mod = modules[key];
  if (!mod) return null;
  const { data, content: body } = parseFrontmatter(mod.default);
  return {
    slug,
    content: body,
    title: (typeof data.title === "string" ? data.title : slug) as string,
    date: (typeof data.date === "string" ? data.date : "") as string,
    excerpt: (typeof data.excerpt === "string" ? data.excerpt : "") as string,
    tags: Array.isArray(data.tags) ? (data.tags as string[]) : [],
  };
}

export function getAllPostSlugs(): string[] {
  return Object.keys(modules)
    .map(slugFromPath)
    .filter((slug): slug is string => slug !== null);
}

export function getPrevPost(slug: string): Post | null {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1 || index === posts.length - 1) return null;
  return posts[index + 1];
}

export function getNextPost(slug: string): Post | null {
  const posts = getAllPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index === -1 || index === 0) return null;
  return posts[index - 1];
}
