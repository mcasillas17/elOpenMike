import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { routes } from "@/lib/site";

// Posts are newest-first, so `prev` is the newer neighbour and `next` the older.
export function PostNav({ prev, next }: { prev?: PostMeta; next?: PostMeta }) {
  if (!prev && !next) return null;

  return (
    <nav
      aria-label="More posts"
      className="mt-16 grid gap-4 border-t border-edge pt-8 sm:grid-cols-2"
    >
      {prev && (
        <Link
          href={routes.blogPost(prev.slug)}
          className="project-navigation-link"
        >
          <span className="text-xs font-medium text-muted">
            ← Newer post
          </span>
          <span className="mt-1.5 block font-display font-bold text-ink">
            {prev.title}
          </span>
        </Link>
      )}
      {next && (
        <Link
          href={routes.blogPost(next.slug)}
          className="project-navigation-link sm:col-start-2 sm:text-right"
        >
          <span className="text-xs font-medium text-muted">
            Older post →
          </span>
          <span className="mt-1.5 block font-display font-bold text-ink">
            {next.title}
          </span>
        </Link>
      )}
    </nav>
  );
}
