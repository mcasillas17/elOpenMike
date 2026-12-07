import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Tag } from "@/components/ui/Tag";
import {
  getPost,
  getPostSlugs,
  tagSlug,
  getAdjacentPosts,
  getRelatedPosts,
} from "@/lib/blog";
import { compileArticle } from "@/lib/article";
import { ArticleReader } from "@/components/blog/ArticleReader";
import { PostNav } from "@/components/blog/PostNav";
import { PostFooter } from "@/components/blog/PostFooter";
import { RelatedProjects } from "@/components/blog/RelatedProjects";
import { ArticleJsonLd } from "@/components/seo/ArticleJsonLd";
import { routes, metadataFor, site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const metadata = metadataFor(routes.blogPost(slug), post.meta.title, post.meta.excerpt);
  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: "article",
      publishedTime: post.meta.date,
      modifiedTime: post.meta.updated ?? post.meta.date,
      authors: [site.name],
      tags: post.meta.tags,
    },
  };
}

function dateLabel(date: string) {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const { content, headings } = await compileArticle(post.body);

  const publishedLabel = dateLabel(post.meta.date);
  const updatedLabel =
    post.meta.updated && post.meta.updated !== post.meta.date
      ? dateLabel(post.meta.updated)
      : undefined;

  return (
    <Container className="py-16">
      <div className={`mx-auto ${headings.length >= 4 ? "max-w-6xl" : "max-w-3xl"}`}>
        <ArticleJsonLd
          slug={slug}
          title={post.meta.title}
          description={post.meta.excerpt}
          date={post.meta.date}
          tags={post.meta.tags}
          updated={post.meta.updated}
        />
        <Link
          href={routes.blog}
          className="inline-flex min-h-11 items-center rounded-[4px] px-1 text-sm text-muted transition-colors hover:text-web-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
        >
          ← Back to blog
        </Link>
        <article>
          <header className="mb-12 max-w-3xl">
            <div
              aria-hidden="true"
              className="mb-4 mt-6 h-1 w-10 rounded-[2px] bg-gradient-to-r from-spidey to-web-strong"
            />
            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl">
              {post.meta.title}
            </h1>
            <p className="tabular-meta mt-4 text-sm font-medium text-web-strong">
              Published {publishedLabel}
              {updatedLabel && <> · Updated {updatedLabel}</>}
              <> · {post.meta.readingMinutes} min read</>
            </p>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">
              {post.meta.excerpt}
            </p>
            {post.meta.tags.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.meta.tags.map((t) => (
                  <Link
                    key={t}
                    href={routes.blogTag(tagSlug(t))}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verse-cyan"
                  >
                    <Tag>{t}</Tag>
                  </Link>
                ))}
              </div>
            )}
          </header>
          <ArticleReader headings={headings}>{content}</ArticleReader>
          <div className="max-w-3xl">
            <RelatedProjects projectSlugs={post.meta.projects ?? []} />
            <PostFooter related={getRelatedPosts(slug)} />
            <PostNav {...getAdjacentPosts(slug)} />
          </div>
        </article>
      </div>
    </Container>
  );
}
