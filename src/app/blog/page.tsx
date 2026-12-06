import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PostCard } from "@/components/blog/PostCard";
import { FeaturedPost } from "@/components/blog/FeaturedPost";
import { BlogTopicNav } from "@/components/blog/BlogTopicNav";
import { getAllPosts } from "@/lib/blog";
import { routes, metadataFor } from "@/lib/site";

export const metadata: Metadata = metadataFor(
  routes.blog,
  "Blog",
  "Notes on AI systems, distributed systems, and observability.",
);

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <Container className="py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="mb-3 h-1 w-10 rounded-[2px] bg-gradient-to-r from-spidey to-web-strong"
      />
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        Writing
      </h1>
      <p className="mt-3 max-w-xl leading-relaxed text-muted">
        Notes on AI systems, distributed systems, observability — and the
        occasional bit about comedy.
      </p>
      <BlogTopicNav totalPosts={posts.length} />
      {posts.length === 0 ? (
        <p className="mt-10 text-muted">No posts yet.</p>
      ) : (
        <div className="mt-8">
          <FeaturedPost post={posts[0]} />
          <div className="mt-6 flex flex-col">
            {posts.slice(1).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      )}
    </Container>
  );
}
