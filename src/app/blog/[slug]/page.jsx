import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { BLOG_POSTS } from '@/data/blogs';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

async function ArticleContent({ params }) {
  const { slug } = await params;
  const postIndex = BLOG_POSTS.findIndex((item) => item.slug === slug);

  if (postIndex === -1) {
    notFound();
  }

  const post = BLOG_POSTS[postIndex];
  const prevPost = postIndex > 0 ? BLOG_POSTS[postIndex - 1] : null;
  const nextPost =
    postIndex < BLOG_POSTS.length - 1 ? BLOG_POSTS[postIndex + 1] : null;

  return (
    <article className="max-w-3xl mx-auto px-5 sm:px-8">
      <div className="mb-8">
        <Link
          href="/blog"
          className="font-mono text-xs uppercase tracking-wider text-zinc-400 hover:text-white transition-colors"
        >
          &lt;- Back to all blogs
        </Link>
      </div>

      <header className="mb-10 pb-8 border-b border-white/[0.1]">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-zinc-400 mb-4">
          <span>{post.category}</span>
          <span>/</span>
          <span>{post.date}</span>
          <span>/</span>
          <span>{post.readTime}</span>
        </div>

        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.12] mb-5">
          {post.title}
        </h1>

        <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
          {post.excerpt}
        </p>
      </header>

      <section className="rounded-2xl border border-white/[0.12] bg-[#0e0e14] p-6 mb-10">
        <h2 className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-4">
          Key Takeaways
        </h2>
        <ul className="space-y-2.5 text-sm text-zinc-200">
          {post.keyTakeaways.map((point) => (
            <li key={point} className="flex items-start gap-2.5">
              <span className="text-zinc-500 font-mono">-</span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <div className="space-y-10">
        {post.sections.map((section) => (
          <section key={section.heading}>
            <h2 className="font-display text-2xl font-bold text-white mb-3">
              {section.heading}
            </h2>
            <div className="space-y-4 text-zinc-300 text-base leading-relaxed">
              {section.paragraphs.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>
          </section>
        ))}
      </div>

      <nav className="mt-16 pt-8 border-t border-white/[0.1] grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prevPost ? (
          <Link
            href={`/blog/${prevPost.slug}`}
            className="rounded-xl border border-white/[0.12] bg-[#0e0e14] hover:border-white/30 p-4 transition-colors"
          >
            <div className="font-mono text-[11px] text-zinc-500 mb-1">
              &lt;- PREVIOUS
            </div>
            <div className="text-sm font-semibold text-white line-clamp-1">
              {prevPost.title}
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextPost ? (
          <Link
            href={`/blog/${nextPost.slug}`}
            className="rounded-xl border border-white/[0.12] bg-[#0e0e14] hover:border-white/30 p-4 text-right transition-colors"
          >
            <div className="font-mono text-[11px] text-zinc-500 mb-1">
              NEXT -&gt;
            </div>
            <div className="text-sm font-semibold text-white line-clamp-1">
              {nextPost.title}
            </div>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </article>
  );
}

export default function BlogArticlePage({ params }) {
  return (
    <main className="min-h-screen bg-[#07070a] text-white pt-28 pb-24">
      <Suspense
        fallback={
          <div className="max-w-3xl mx-auto px-5 sm:px-8 font-mono text-xs text-zinc-400">
            Loading article...
          </div>
        }
      >
        <ArticleContent params={params} />
      </Suspense>
    </main>
  );
}