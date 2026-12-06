import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { tagSlug } from "@/lib/blog";
import { routes } from "@/lib/site";
import { Tag } from "@/components/ui/Tag";

export function FeaturedPost({ post }: { post: PostMeta }) {
  const dateLabel = new Date(post.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

  return (
    <article
      className="comic-panel relative rounded-[4px] border-2 border-panel-border bg-surface/80 p-6 ring-1 ring-inset ring-white/10 sm:p-8"
      style={{ boxShadow: "var(--shadow-panel-md)" }}
    >
      <p className="relative text-sm font-semibold text-web-strong">
        Latest
      </p>
      <h2 className="mt-2.5 max-w-3xl font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-3xl">
        <Link
          href={routes.blogPost(post.slug)}
          className="rounded-[4px] after:absolute after:inset-0 after:content-[''] hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-verse-cyan"
        >
          {post.title}
        </Link>
      </h2>
      <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted">
        {post.excerpt}
      </p>
      <p className="tabular-meta mt-5 text-sm text-muted">
        {dateLabel} · {post.readingMinutes} min read
      </p>
      {post.tags.length > 0 && (
        <div className="relative z-10 mt-3 flex flex-wrap gap-1.5">
          {post.tags.map((tag) => (
            <Link
              key={tag}
              href={routes.blogTag(tagSlug(tag))}
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
            >
              <Tag>{tag}</Tag>
            </Link>
          ))}
        </div>
      )}
    </article>
  );
}
