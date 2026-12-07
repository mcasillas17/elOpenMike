import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PostCard } from "@/components/blog/PostCard";
import { BlogTopicNav } from "@/components/blog/BlogTopicNav";
import { getAllPosts, getAllTags, getPostsByTag } from "@/lib/blog";
import { routes, metadataFor } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllTags().map((tag) => ({ slug: tag.slug }));
}

function tagName(slug: string): string | undefined {
  return getAllTags().find((tag) => tag.slug === slug)?.name;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const name = tagName(slug);
  if (!name) return {};
  return metadataFor(routes.blogTag(slug), `${name} — Blog`, `Posts tagged ${name}.`);
}

export default async function TagPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const name = tagName(slug);
  if (!name) notFound();

  const posts = getPostsByTag(slug);

  return (
    <Container className="py-16 sm:py-20">
      <Link
        href={routes.blog}
        className="inline-flex min-h-11 items-center rounded-[4px] px-1 text-sm text-muted transition-colors hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
      >
        ← All posts
      </Link>
      <div
        aria-hidden="true"
        className="mb-3 mt-5 h-1 w-10 rounded-[2px] bg-gradient-to-r from-spidey to-web-strong"
      />
      <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
        {name}
      </h1>
      <p className="tabular-meta mt-3 text-muted">
        {posts.length} {posts.length === 1 ? "post" : "posts"}
      </p>
      <BlogTopicNav currentSlug={slug} totalPosts={getAllPosts().length} />
      <div className="mt-8 flex flex-col">
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </Container>
  );
}
