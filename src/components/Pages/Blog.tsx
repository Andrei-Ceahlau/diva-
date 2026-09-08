import React, { useEffect, useMemo, useState } from 'react';
import { useSeo } from '../../hooks/useSeo';
import { PAGE_SEO, SITE_URL } from '../../constants/seo';
import { blogPosts } from '../../data/blogPosts';
import type { BlogPost } from '../../types';
import { ArrowLeft, BookOpen, Calendar, Clock } from 'lucide-react';

interface BlogProps {
  onNavigate?: (page: string) => void;
}

function formatDateRo(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('ro-RO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const Blog: React.FC<BlogProps> = ({ onNavigate }) => {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  const sortedPosts = useMemo(
    () => [...blogPosts].sort((a, b) => (a.date < b.date ? 1 : -1)),
    [],
  );

  useSeo(
    activePost
      ? {
          title: activePost.title,
          description: activePost.excerpt,
          keywords: PAGE_SEO.blog.keywords,
          image: activePost.image,
          type: 'article',
          path: `blog/${activePost.id}`,
          publishedTime: activePost.date,
        }
      : { ...PAGE_SEO.blog, path: PAGE_SEO.blog.path },
  );

  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '');
      if (hash.startsWith('blog/')) {
        const id = hash.slice('blog/'.length);
        const post = blogPosts.find((p) => p.id === id) ?? null;
        setActivePost(post);
      } else if (hash === 'blog') {
        setActivePost(null);
      }
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openPost = (post: BlogPost) => {
    setActivePost(post);
    window.location.hash = `blog/${post.id}`;
  };

  const closePost = () => {
    setActivePost(null);
    window.location.hash = 'blog';
  };

  useEffect(() => {
    const id = 'blog-article-jsonld';
    document.getElementById(id)?.remove();
    if (!activePost) return;

    const script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: activePost.title,
      description: activePost.excerpt,
      image: `${SITE_URL}${activePost.image}`,
      datePublished: activePost.date,
      mainEntityOfPage: `${SITE_URL}/#blog/${activePost.id}`,
      inLanguage: 'ro',
      author: { '@type': 'Organization', name: 'Florăria Diva' },
      publisher: {
        '@type': 'Organization',
        name: 'Florăria Diva',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Suceava',
          addressCountry: 'RO',
        },
      },
    });
    document.head.appendChild(script);
    return () => script.remove();
  }, [activePost]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      <section className="py-14 md:py-20">
        <div
          className={`mx-auto w-full px-4 sm:px-6 lg:px-8 ${
            activePost ? 'max-w-4xl' : 'max-w-7xl'
          }`}
        >
          {activePost ? (
            <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
              <button
                type="button"
                onClick={closePost}
                className="flex items-center gap-2 m-6 md:m-8 text-blue-800 font-medium hover:text-red-600 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Înapoi la articole
              </button>
              <div className="px-6 md:px-10 pb-10">
                <div className="flex flex-wrap items-center gap-4 text-sm text-stone-500 mb-4">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {formatDateRo(activePost.date)}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {activePost.readMinutes} min citire
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-stone-800 font-playfair leading-tight mb-6">
                  {activePost.title}
                </h1>
                <div className="rounded-xl overflow-hidden mb-8 shadow-md">
                  <img
                    src={activePost.image}
                    alt={activePost.imageAlt}
                    className="w-full max-h-[420px] object-cover"
                  />
                </div>
                <div className="max-w-none space-y-4 text-stone-600 text-lg leading-relaxed">
                  {activePost.paragraphs.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                {activePost.extraImages && activePost.extraImages.length > 0 && (
                  <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {activePost.extraImages.map((img) => (
                      <figure key={img.src} className="rounded-xl overflow-hidden bg-stone-50">
                        <img
                          src={img.src}
                          alt={img.alt}
                          className="w-full h-52 object-cover"
                          loading="lazy"
                        />
                        {img.caption && (
                          <figcaption className="p-3 text-sm text-stone-600 leading-relaxed">
                            {img.caption}
                          </figcaption>
                        )}
                      </figure>
                    ))}
                  </div>
                )}
                <div className="mt-10 pt-8 border-t border-stone-200 flex flex-col sm:flex-row gap-4">
                  <button
                    type="button"
                    className="bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
                    onClick={() => onNavigate?.('catalog')}
                  >
                    Vezi catalogul
                  </button>
                  <button
                    type="button"
                    className="border-2 border-blue-800 text-blue-800 px-6 py-3 rounded-lg font-semibold hover:bg-yellow-50 transition-colors"
                    onClick={() => onNavigate?.('contact')}
                  >
                    Comandă sau întreabă-ne
                  </button>
                </div>
              </div>
            </article>
          ) : (
            <>
              <div className="text-center mb-12 md:mb-14">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-yellow-100 text-red-600 mb-4">
                  <BookOpen className="w-7 h-7" />
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-stone-800 font-playfair mb-4">
                  Blog <span className="text-red-600">Florăria Diva</span>
                </h1>
                <p className="text-stone-600 text-lg max-w-2xl mx-auto leading-relaxed">
                  Ghiduri despre Back to School, culorile florilor, buchete personalizate, nunți,
                  premianți și cadouri — sfaturi practice de la Florăria Diva din Suceava.
                </p>
              </div>
              <div className="grid gap-6 lg:gap-8 grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 max-w-5xl mx-auto w-full">
                {sortedPosts.map((post) => (
                  <button
                    key={post.id}
                    type="button"
                    onClick={() => openPost(post)}
                    className="text-left bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden flex flex-col h-full group border border-stone-100/80"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden shrink-0">
                      <img
                        src={post.image}
                        alt={post.imageAlt}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                      />
                    </div>
                    <div className="p-5 sm:p-6 flex flex-col flex-1">
                      <div className="flex flex-wrap items-center gap-3 text-sm text-stone-500 mb-3">
                        <span className="inline-flex items-center gap-1">
                          <Calendar className="w-4 h-4 shrink-0" />
                          {formatDateRo(post.date)}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-4 h-4 shrink-0" />
                          {post.readMinutes} min
                        </span>
                      </div>
                      <h2 className="text-xl font-bold text-stone-800 font-playfair mb-3 group-hover:text-red-600 transition-colors leading-snug">
                        {post.title}
                      </h2>
                      <p className="text-stone-600 text-sm sm:text-base leading-relaxed mb-4 flex-1">
                        {post.excerpt}
                      </p>
                      <span className="text-blue-800 font-semibold text-sm">
                        Citește articolul →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </main>
  );
};

export default Blog;
