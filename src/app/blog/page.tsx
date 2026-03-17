import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedPosts, getSlug, getExcerpt } from "@/lib/blog";

export const revalidate = 3600;

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights on salon training, team development, and building structured assistant programs.",
};

export default async function BlogPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      {/* Hero */}
      <section className="bg-black pb-20 pt-24">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <p className="mb-4 text-[12px] font-semibold uppercase tracking-[0.3em] text-gold">
            Blog
          </p>
          <h1 className="text-4xl font-semibold tracking-tight text-cream sm:text-5xl">
            Insights for salon leaders
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary">
            Ideas, guides, and perspectives on building training programs that
            actually develop confident, floor-ready stylists.
          </p>
        </div>
      </section>

      {/* Posts grid */}
      <section className="border-t border-dark-border bg-dark py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {posts.length === 0 ? (
            <div className="mx-auto max-w-md rounded-sm border border-dark-border bg-dark-card p-16 text-center">
              <div className="mx-auto mb-6 inline-flex border border-gold/30 bg-gold-muted px-5 py-2 text-[12px] font-semibold uppercase tracking-[0.15em] text-gold">
                Coming Soon
              </div>
              <h2 className="text-2xl font-semibold text-cream">
                We&apos;re working on new content
              </h2>
              <p className="mt-4 text-sm text-text-muted">
                Fresh articles on salon training, team building, and the
                FLOWEREADY approach are on the way. Check back soon.
              </p>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const slug = getSlug(post);
                const excerpt = getExcerpt(post.body);
                const date = post.published_at
                  ? new Date(post.published_at).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : null;

                return (
                  <Link
                    key={post.id}
                    href={`/blog/${slug}`}
                    className="group flex flex-col rounded-sm border border-dark-border bg-dark-card p-8 transition-all duration-300 hover:border-gold/20 hover:bg-dark-hover"
                  >
                    {date && (
                      <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-gold">
                        {date}
                      </p>
                    )}
                    <h2 className="text-lg font-semibold text-cream transition-colors group-hover:text-gold">
                      {post.title}
                    </h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
                      {excerpt}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1 text-[13px] font-medium uppercase tracking-[0.05em] text-gold">
                      Read more
                      <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                      </svg>
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
