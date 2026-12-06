import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { routes, site } from "@/lib/site";

export function PostFooter({ related }: { related: PostMeta[] }) {
  const email = site.socials.find((social) => social.label === "Email")?.href;

  return (
    <footer className="mt-16 border-t border-edge pt-10">
      {related.length > 0 && (
        <section aria-labelledby="related-posts-title">
          <h2
            id="related-posts-title"
            className="font-display text-2xl font-extrabold tracking-tight text-ink"
          >
            Keep reading
          </h2>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2">
            {related.map((post) => (
              <li key={post.slug}>
                <Link
                  href={routes.blogPost(post.slug)}
                  className="pressable block rounded-[4px] border-2 border-panel-border bg-surface/70 p-4 font-display font-bold text-ink transition-colors hover:border-web-strong hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
                  style={{ boxShadow: "var(--shadow-panel-sm)" }}
                >
                  {post.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <aside className={`${related.length > 0 ? "mt-10" : ""} rounded-[4px] border-2 border-panel-border bg-surface/70 p-6`}>
        <p className="font-display text-lg font-bold text-ink">
          Written by {site.name}
        </p>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          {site.headline}
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <a
            href={routes.feed}
            className="pressable inline-flex min-h-11 items-center rounded-[4px] border border-panel-border bg-canvas/80 px-4 text-sm font-medium text-ink transition-colors hover:border-web-strong hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
          >
            Follow via RSS
          </a>
          {email && (
            <a
              href={email}
              className="inline-flex min-h-11 items-center rounded-[4px] px-4 text-sm font-medium text-muted transition-colors hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
            >
              Send an email
            </a>
          )}
        </div>
      </aside>
    </footer>
  );
}
