import type { Metadata } from "next";
import Link from "next/link";
import { getPostBySlug, getAllSlugs } from "@/lib/blog";
import { notFound } from "next/navigation";

export const revalidate = 3600;

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return { title: "Post Not Found" };
  }

  return {
    title: post.title,
    description: post.metadata?.meta_description || undefined,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const date = post.published_at
    ? new Date(post.published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : null;

  return (
    <>
      <article className="bg-black py-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          {/* Back link */}
          <Link
            href="/blog"
            className="mb-12 inline-flex items-center gap-2 text-[13px] font-medium uppercase tracking-[0.05em] text-gold transition-colors hover:text-gold-light"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-12">
            {date && (
              <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                {date}
              </p>
            )}
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-cream sm:text-4xl md:text-5xl">
              {post.title}
            </h1>
            {post.metadata?.meta_description && (
              <p className="mt-6 text-lg leading-relaxed text-text-secondary">
                {post.metadata.meta_description}
              </p>
            )}
            <div className="mt-10 h-px bg-dark-border" />
          </header>

          {/* Content */}
          <div
            className="prose"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />
        </div>
      </article>
    </>
  );
}
