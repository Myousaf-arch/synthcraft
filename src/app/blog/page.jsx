'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { BLOG_POSTS } from '@/data/blogs';

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [query, setQuery] = useState('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(BLOG_POSTS.map((post) => post.category)));
    return ['ALL', ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'ALL' || post.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  return (
    <main className="min-h-screen bg-[#07070a] text-white">
      {/* Left-Aligned Top Header & Filter Bar */}
      <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-10 border-b border-white/[0.08]">
        <div className="max-w-2xl text-left">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-zinc-400 mb-3">
            ARTICLES // SYNTHCRAFT
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white mb-4">
            Engineering Notes &amp; Technical Articles.
          </h1>
          <p className="text-zinc-300 text-base sm:text-lg leading-relaxed">
            SynthCraft shares practical notes on AI guardrails, retrieval
            pipelines, async queues, and reliable full-stack systems built for
            real production workloads.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 pt-6 mt-8 border-t border-white/[0.06]">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-md font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    active
                      ? 'bg-white text-black font-semibold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="w-full lg:w-64">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search..."
              aria-label="Search articles"
              className="w-full px-3 py-1.5 bg-transparent border-b border-white/20 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-white"
            />
          </div>
        </div>
      </div>

      {/* Left-Aligned Box-Less Blog Hero Sections */}
      {filteredPosts.length === 0 ? (
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 text-left">
          <p className="text-zinc-400 mb-4">
            No articles matched your filter or search term.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('ALL');
              setQuery('');
            }}
            className="font-mono text-xs uppercase tracking-wider text-white underline underline-offset-4 cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-white/[0.08]">
          {filteredPosts.map((post, index) => (
            <section
              key={post.slug}
              className="py-16 sm:py-24 text-left"
            >
              <div className="max-w-6xl mx-auto px-5 sm:px-8">
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400 mb-4">
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <span className="text-zinc-600">/</span>
                    <span>{post.category}</span>
                    <span className="text-zinc-600">/</span>
                    <span>{post.date}</span>
                    <span className="text-zinc-600">/</span>
                    <span>{post.readTime}</span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.08] text-white mb-4">
                    {post.title}
                  </h2>

                  <p className="text-zinc-300 text-base sm:text-lg leading-relaxed mb-7">
                    {post.excerpt}
                  </p>

                  <Link
                    href={`/blog/${post.slug}`}
                    className="group inline-flex items-center gap-2.5 font-mono text-xs sm:text-sm uppercase tracking-[0.16em] text-white hover:text-zinc-300 transition-colors"
                  >
                    <span>Read more</span>
                    <span className="transition-transform duration-200 group-hover:translate-x-1">
                      -&gt;
                    </span>
                  </Link>
                </div>
              </div>
            </section>
          ))}
        </div>
      )}
    </main>
  );
}